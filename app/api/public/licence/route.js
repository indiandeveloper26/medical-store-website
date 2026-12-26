import { NextResponse } from "next/server";
import connectDB from "../../../lib/mongodb";
import Licence from "../../models/Licence";


export async function GET() {
    try {
        await connectDB();

        // Fetch latest licence profile
        const licence = await Licence.findOne({})
            .sort({ createdAt: -1 })
            .lean();

        if (!licence) {
            return NextResponse.json({
                success: false,
                message: "Licence details not found",
                data: null,
            }, { status: 404 });
        }

        return NextResponse.json({
            success: true,
            message: "Licence details fetched successfully",

            data: {
                _id: licence._id,
                storeId: licence.storeId,

                storeName: licence.storeName,
                city: licence.city,

                licenceHolder: licence.licenceHolder,
                fatherHusbandName: licence.fatherHusbandName,
                licenceType: licence.licenceType,

                licences: (licence.licences || []).map((item) => ({
                    _id: item._id,
                    type: item.type,
                    number: item.number,
                    image: item.image || "",
                })),

                issueDate: licence.issueDate,
                validFrom: licence.validFrom,
                validTill: licence.validTill,

                status: licence.status,

                issuedBy: licence.issuedBy,
                licensingAuthority: licence.licensingAuthority,

                licensedPremises: licence.licensedPremises,
                shopArea: licence.shopArea,

                gstin: licence.gstin,
                pan: licence.pan,
                fssaiNumber: licence.fssaiNumber,

                mobile: licence.mobile,
                email: licence.email,

                timing: licence.timing,
                openDays: licence.openDays || [],

                isVerified: licence.isVerified,

                governmentVerification: {
                    portal: licence.governmentVerification?.portal,
                    verificationUrl: licence.governmentVerification?.verificationUrl,
                    verificationStatus: licence.governmentVerification?.verificationStatus,
                    verifiedAt: licence.governmentVerification?.verifiedAt,
                    officialFirmName: licence.governmentVerification?.officialFirmName,
                    officialAddress: licence.governmentVerification?.officialAddress,
                    verificationReference: licence.governmentVerification?.verificationReference,
                    remarks: licence.governmentVerification?.remarks,
                },

                licenceQrUrl: licence.licenceQrUrl,
                note: licence.note,

                createdAt: licence.createdAt,
                updatedAt: licence.updatedAt,
            },
        });

    } catch (error) {
        console.error("PUBLIC LICENCE API ERROR:", error);

        return NextResponse.json({
            success: false,
            message: "Failed to fetch licence details",
            error: error.message,
            data: null,
        }, { status: 500 });
    }
}