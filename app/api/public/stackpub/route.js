// import { NextResponse } from "next/server";
// import connectDB from "../../../lib/mongodb";
// import StoreSettings from "../../models/StoreSettings";
// import Medicine from "../../models/Medicine";




// // Normalize website domain
// const normalizeDomain = (value) => {
//     try {
//         if (!value) return "";

//         const url = new URL(
//             value.startsWith("http") ? value : `https://${value}`
//         );

//         return url.hostname
//             .toLowerCase()
//             .replace(/^www\./, "")
//             .replace(/\.$/, "");
//     } catch {
//         return "";
//     }
// };

// export async function GET(req) {
//     try {
//         await connectDB();

//         // Detect development mode
//         const isDevelopment =
//             process.env.NODE_ENV === "development";

//         // Get requested website domain
//         const origin = req.headers.get("origin");
//         const referer = req.headers.get("referer");

//         const host =
//             req.headers.get("x-forwarded-host") ||
//             req.headers.get("host");

//         const currentDomain = normalizeDomain(
//             origin || referer || host
//         );

//         console.log("PUBLIC MEDICINE API");
//         console.log("Environment:", process.env.NODE_ENV);
//         console.log("Requested Domain:", currentDomain);

//         // Get enabled pharmacy websites
//         const storeSettings = await StoreSettings.find({
//             websiteEnabled: true,
//         })
//             .select("storeId websiteUrl")
//             .lean();

//         if (!storeSettings.length) {
//             return NextResponse.json(
//                 {
//                     success: false,
//                     message: "No enabled pharmacy website found",
//                 },
//                 { status: 404 }
//             );
//         }

//         let matchedStore = null;

//         // Development mode: allow localhost without domain matching
//         if (
//             isDevelopment &&
//             (
//                 currentDomain === "localhost" ||
//                 currentDomain === "127.0.0.1"
//             )
//         ) {
//             matchedStore = storeSettings[0];

//             console.log(
//                 "DEVELOPMENT MODE: Using first enabled pharmacy"
//             );
//         } else {
//             // Production / custom domain matching
//             matchedStore = storeSettings.find(
//                 (store) =>
//                     normalizeDomain(store.websiteUrl) ===
//                     currentDomain
//             );
//         }

//         // Pharmacy not found
//         if (!matchedStore) {
//             return NextResponse.json(
//                 {
//                     success: false,
//                     message: `Pharmacy not found for domain: ${currentDomain || "unknown"}`,
//                 },
//                 { status: 404 }
//             );
//         }

//         // Fetch only matched pharmacy medicines
//         const medicines = await Medicine.find({
//             storeId: matchedStore.storeId,
//             status: "Active",
//         })
//             .select(
//                 "name brand company category strength description price mrp quantity minStock image expiryDate createdAt updatedAt"
//             )
//             .sort({ createdAt: -1 })
//             .limit(10)
//             .lean();

//         // Stock calculation
//         const availableStock = medicines.filter(
//             (medicine) => medicine.quantity > 0
//         ).length;

//         const unavailableStock =
//             medicines.length - availableStock;

//         // Latest updated medicine
//         const lastUpdated = medicines.length
//             ? medicines.reduce((latest, medicine) => {
//                 const date = new Date(
//                     medicine.updatedAt || medicine.createdAt || 0
//                 );

//                 return date > latest ? date : latest;
//             }, new Date(0))
//             : null;

//         return NextResponse.json(
//             {
//                 success: true,
//                 message: "Public medicine stock fetched successfully",

//                 data: {
//                     domain: currentDomain,
//                     storeId: matchedStore.storeId,
//                     websiteUrl: matchedStore.websiteUrl,

//                     totalMedicines: medicines.length,
//                     availableStock,
//                     unavailableStock,

//                     lastUpdated,

//                     medicines,
//                 },
//             },
//             {
//                 status: 200,
//                 headers: {
//                     "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
//                     Pragma: "no-cache",
//                     Expires: "0",
//                     "Access-Control-Allow-Origin": "*",
//                     "Access-Control-Allow-Methods": "GET, OPTIONS",
//                     "Access-Control-Allow-Headers": "*",
//                 },
//             }
//         );

//     } catch (error) {
//         console.error("PUBLIC MEDICINE API ERROR:", error);

//         return NextResponse.json(
//             {
//                 success: false,
//                 message: "Failed to fetch medicine stock",
//                 error:
//                     process.env.NODE_ENV === "development"
//                         ? error.message
//                         : undefined,
//             },
//             { status: 500 }
//         );
//     }
// }

// // Public OPTIONS access
// export async function OPTIONS() {
//     return new NextResponse(null, {
//         status: 204,
//         headers: {
//             "Access-Control-Allow-Origin": "*",
//             "Access-Control-Allow-Methods": "GET, OPTIONS",
//             "Access-Control-Allow-Headers": "*",
//         },
//     });
// }















import { NextResponse } from "next/server";
import connectDB from "../../../lib/mongodb";
import StoreSettings from "../../models/StoreSettings";
import Medicine from "../../models/Medicine";

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "*",
    "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function GET(req) {
    try {
        await connectDB();

        console.log("PUBLIC MEDICINE API");
        console.log("Environment:", process.env.NODE_ENV);

        // Get all enabled pharmacy websites
        const storeSettings = await StoreSettings.find({
            websiteEnabled: true,
        })
            .select("storeId websiteUrl")
            .lean();

        if (!storeSettings.length) {
            return NextResponse.json(
                {
                    success: false,
                    message: "No enabled pharmacy website found",
                },
                {
                    status: 404,
                    headers: corsHeaders,
                }
            );
        }

        // Fetch medicines from all enabled pharmacies
        const storeIds = storeSettings.map(
            (store) => store.storeId
        );

        const medicines = await Medicine.find({
            storeId: { $in: storeIds },
            status: "Active",
        })
            .select(
                "storeId name brand company category strength description price mrp quantity minStock image expiryDate createdAt updatedAt"
            )
            .sort({ createdAt: -1 })
            .limit(10)
            .lean();

        // Stock calculation
        const availableStock = medicines.filter(
            (medicine) => medicine.quantity > 0
        ).length;

        const unavailableStock =
            medicines.length - availableStock;

        // Latest updated medicine
        const lastUpdated = medicines.length
            ? medicines.reduce((latest, medicine) => {
                const date = new Date(
                    medicine.updatedAt ||
                    medicine.createdAt ||
                    0
                );

                return date > latest ? date : latest;
            }, new Date(0))
            : null;

        return NextResponse.json(
            {
                success: true,
                message: "Public medicine stock fetched successfully",

                data: {
                    totalPharmacies: storeSettings.length,

                    totalMedicines: medicines.length,
                    availableStock,
                    unavailableStock,

                    lastUpdated,

                    medicines,
                },
            },
            {
                status: 200,
                headers: corsHeaders,
            }
        );

    } catch (error) {
        console.error(
            "PUBLIC MEDICINE API ERROR:",
            error
        );

        return NextResponse.json(
            {
                success: false,
                message: "Failed to fetch medicine stock",
                error:
                    process.env.NODE_ENV === "development"
                        ? error.message
                        : undefined,
            },
            {
                status: 500,
                headers: corsHeaders,
            }
        );
    }
}

// Allow all OPTIONS requests
export async function OPTIONS() {
    return new NextResponse(null, {
        status: 204,
        headers: corsHeaders,
    });
}
