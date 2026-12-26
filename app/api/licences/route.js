
// import { NextResponse } from "next/server";
// import connectDB from "../../lib/mongodb";
// import Licence from "../models/Licence";

// export async function POST(req) {



//     console.log('lics post apicalled')
//     try {
//         await connectDB();

//         const body = await req.json();

//         const {
//             storeId,
//             type,
//             number,
//             issuedBy,
//             issueDate,
//             validTill,
//             status,
//             image,
//         } = body;

//         if (!storeId || !type || !number) {
//             return NextResponse.json(
//                 {
//                     success: false,
//                     message: "Store ID, Licence Type and Number are required",
//                 },
//                 { status: 400 }
//             );
//         }

//         const licence = await Licence.create({
//             storeId,
//             type,
//             number,
//             issuedBy,
//             issueDate: issueDate || null,
//             validTill: validTill || null,
//             status: status || "Active",
//             image: image || "",
//         });

//         return NextResponse.json(
//             {
//                 success: true,
//                 message: "Licence saved successfully",
//                 data: licence,
//             },
//             { status: 201 }
//         );
//     } catch (error) {
//         console.error("CREATE LICENCE ERROR:", error);

//         if (error.code === 11000) {
//             return NextResponse.json(
//                 {
//                     success: false,
//                     message: "This licence number already exists for this store",
//                 },
//                 { status: 409 }
//             );
//         }

//         return NextResponse.json(
//             {
//                 success: false,
//                 message: "Failed to save licence",
//             },
//             { status: 500 }
//         );
//     }
// }








// export async function GET(req) {
//     try {
//         await connectDB();

//         const { searchParams } = new URL(req.url);
//         const storeId = searchParams.get("storeId");

//         if (!storeId) {
//             return NextResponse.json(
//                 { success: false, message: "Store ID is required" },
//                 { status: 400 }
//             );
//         }

//         const licences = await Licence.find({ storeId })
//             .sort({ createdAt: -1 })
//             .lean();

//         return NextResponse.json({
//             success: true,
//             count: licences.length,
//             data: licences,
//         });
//     } catch (error) {
//         console.error("GET LICENCES ERROR:", error);

//         return NextResponse.json(
//             { success: false, message: "Failed to fetch licences" },
//             { status: 500 }
//         );
//     }
// }









import { NextResponse } from "next/server";
import connectDB from "../../lib/mongodb";
import Licence from "../models/Licence";
import mongoose from "mongoose";

const errorResponse = (message, status = 400) => {
    return NextResponse.json(
        { success: false, message },
        { status }
    );
};

const validateStoreId = (storeId) => {
    return storeId && mongoose.Types.ObjectId.isValid(storeId);
};

// Normalize licence array
const normalizeLicences = (licences) => {
    if (!Array.isArray(licences)) return [];

    return licences.map((item) => ({
        type: String(item.type || "").trim(),
        number: String(item.number || "").trim(),
        image: String(item.image || "").trim(),
    }));
};

// ==========================================
// POST - CREATE LICENCE
// ==========================================

export async function POST(req) {
    try {
        await connectDB();

        const body = await req.json();

        console.log("CREATE LICENCE BODY:", body);

        const {
            storeId,
            governmentVerification,
            ...rest
        } = body;

        if (!validateStoreId(storeId)) {
            return errorResponse("Valid Store ID is required");
        }

        const licences = normalizeLicences(rest.licences);

        if (!licences.length) {
            return errorResponse("At least one licence is required");
        }

        for (const item of licences) {
            if (!item.type || !item.number) {
                return errorResponse(
                    "Every licence requires type and number"
                );
            }
        }

        const existingLicence = await Licence.findOne({ storeId });

        if (existingLicence) {
            return errorResponse(
                "Licence profile already exists. Use PUT to update.",
                409
            );
        }

        const licenceData = {
            ...rest,
            storeId,
            licences,

            issueDate: rest.issueDate || null,
            validFrom: rest.validFrom || null,
            validTill: rest.validTill || null,

            status: rest.status || "Active",
            isVerified: rest.isVerified ?? false,

            governmentVerification: {
                portal: governmentVerification?.portal || "UP FSDA",

                verificationUrl:
                    governmentVerification?.verificationUrl ||
                    "https://fsdaup.gov.in/OnlineLicensing/FrmThirdPartyVarification.aspx",

                verificationStatus:
                    governmentVerification?.verificationStatus ||
                    "Not Checked",

                verifiedAt:
                    governmentVerification?.verifiedAt || null,

                officialFirmName:
                    governmentVerification?.officialFirmName || "",

                officialAddress:
                    governmentVerification?.officialAddress || "",

                verificationReference:
                    governmentVerification?.verificationReference || "",

                remarks:
                    governmentVerification?.remarks || "",
            },
        };

        const licence = await Licence.create(licenceData);

        return NextResponse.json(
            {
                success: true,
                message: "Licence profile saved successfully",
                data: licence,
            },
            { status: 201 }
        );

    } catch (error) {
        console.error("CREATE LICENCE ERROR:", error);

        if (error.code === 11000) {
            return errorResponse(
                "Licence profile already exists for this store",
                409
            );
        }

        if (error.name === "ValidationError") {
            return errorResponse(error.message, 400);
        }

        return errorResponse(
            "Failed to save licence profile",
            500
        );
    }
}

// ==========================================
// GET - FETCH LICENCE
// ==========================================

export async function GET(req) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);
        const storeId = searchParams.get("storeId");

        if (!validateStoreId(storeId)) {
            return errorResponse("Valid Store ID is required");
        }

        const licence = await Licence.findOne({ storeId }).lean();

        if (!licence) {
            return errorResponse("Licence profile not found", 404);
        }

        return NextResponse.json({
            success: true,
            data: licence,
        });

    } catch (error) {
        console.error("GET LICENCE ERROR:", error);

        return errorResponse("Failed to fetch licence profile", 500);
    }
}

// ==========================================
// PUT - UPDATE LICENCE
// ==========================================

export async function PUT(req) {
    try {
        await connectDB();

        const body = await req.json();

        console.log("UPDATE LICENCE BODY:", body);

        const { storeId, ...updateData } = body;

        if (!validateStoreId(storeId)) {
            return errorResponse("Valid Store ID is required");
        }

        const existingLicence = await Licence.findOne({ storeId });

        if (!existingLicence) {
            return errorResponse("Licence profile not found", 404);
        }

        const allowedFields = [
            "storeName",
            "city",
            "licenceHolder",
            "fatherHusbandName",
            "licenceType",
            "issueDate",
            "validFrom",
            "validTill",
            "status",
            "issuedBy",
            "licensingAuthority",
            "licensedPremises",
            "shopArea",
            "gstin",
            "pan",
            "fssaiNumber",
            "mobile",
            "email",
            "timing",
            "openDays",
            "isVerified",
            "licenceQrUrl",
            "note",
        ];

        const filteredData = {};

        for (const field of allowedFields) {
            if (updateData[field] !== undefined) {
                filteredData[field] = updateData[field];
            }
        }

        // Nested licence array
        if (updateData.licences !== undefined) {
            const licences = normalizeLicences(updateData.licences);

            if (!licences.length) {
                return errorResponse("At least one licence is required");
            }

            for (const item of licences) {
                if (!item.type || !item.number) {
                    return errorResponse(
                        "Every licence requires type and number"
                    );
                }
            }

            filteredData.licences = licences;
        }

        // Government verification
        if (updateData.governmentVerification !== undefined) {
            const verification = updateData.governmentVerification;

            if (
                !verification ||
                typeof verification !== "object" ||
                Array.isArray(verification)
            ) {
                return errorResponse("Invalid government verification data");
            }

            const verificationFields = [
                "portal",
                "verificationUrl",
                "verificationStatus",
                "verifiedAt",
                "officialFirmName",
                "officialAddress",
                "verificationReference",
                "remarks",
            ];

            for (const field of verificationFields) {
                if (verification[field] !== undefined) {
                    filteredData[`governmentVerification.${field}`] =
                        verification[field];
                }
            }
        }

        const licence = await Licence.findOneAndUpdate(
            { storeId },
            { $set: filteredData },
            {
                new: true,
                runValidators: true,
            }
        );

        return NextResponse.json({
            success: true,
            message: "Licence profile updated successfully",
            data: licence,
        });

    } catch (error) {
        console.error("UPDATE LICENCE ERROR:", error);

        if (error.name === "ValidationError") {
            return errorResponse(error.message, 400);
        }

        return errorResponse("Failed to update licence profile", 500);
    }
}
