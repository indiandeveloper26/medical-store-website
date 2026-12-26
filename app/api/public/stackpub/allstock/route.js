
// import { NextResponse } from "next/server";

// import Medicine from "../../../models/Medicine";
// import connectDB from "../../../../lib/mongodb";
// import StoreSettings from "../../../models/StoreSettings";

// const DEFAULT_LIMIT = 10;
// const MAX_LIMIT = 10;

// const normalizeDomain = (value) => {
//     try {
//         if (!value) return "";

//         const url = new URL(
//             value.startsWith("http") ? value : `https://${value}`
//         );

//         return url.hostname.toLowerCase().replace(/^www\./, "");
//     } catch {
//         return "";
//     }
// };

// export async function GET(req) {
//     try {
//         await connectDB();

//         const { searchParams } = new URL(req.url);

//         const page = Math.max(
//             1,
//             Number(searchParams.get("page")) || 1
//         );

//         const limit = Math.min(
//             MAX_LIMIT,
//             Math.max(
//                 1,
//                 Number(searchParams.get("limit")) || DEFAULT_LIMIT
//             )
//         );

//         const search = searchParams.get("search")?.trim() || "";
//         const category = searchParams.get("category")?.trim() || "";
//         const inStock = searchParams.get("inStock") === "true";

//         // Domain
//         const host =
//             req.headers.get("x-forwarded-host") ||
//             req.headers.get("host");

//         const domain = normalizeDomain(host);

//         if (!domain) {
//             return NextResponse.json({
//                 success: false,
//                 message: "Website domain not found",
//             }, { status: 400 });
//         }

//         let storeId = null;

//         // DEVELOPMENT MODE
//         if (
//             process.env.NODE_ENV === "development" &&
//             ["localhost", "127.0.0.1"].includes(domain)
//         ) {
//             // Automatically get a pharmacy storeId
//             const firstMedicine = await Medicine.findOne({
//                 status: "Active"
//             })
//                 .select("storeId")
//                 .sort({ createdAt: -1 })
//                 .lean();

//             if (!firstMedicine) {
//                 return NextResponse.json({
//                     success: true,
//                     pharmacy: {
//                         storeId: null,
//                         domain,
//                         development: true
//                     },
//                     stats: {
//                         totalMedicines: 0,
//                         inStock: 0,
//                         outOfStock: 0
//                     },
//                     pagination: {
//                         page,
//                         limit,
//                         total: 0,
//                         totalPages: 0,
//                         hasNextPage: false,
//                         hasPrevPage: false
//                     },
//                     medicines: []
//                 });
//             }

//             storeId = firstMedicine.storeId;

//         } else {
//             // PRODUCTION DOMAIN LOOKUP
//             const settings = await StoreSettings.findOne({
//                 domain: {
//                     $in: [
//                         domain,
//                         `https://${domain}`,
//                         `http://${domain}`,
//                         `www.${domain}`,
//                         `https://www.${domain}`
//                     ]
//                 }
//             }).lean();

//             if (!settings?.storeId) {
//                 return NextResponse.json({
//                     success: false,
//                     message: `Pharmacy not found for domain: ${domain}`,
//                 }, { status: 404 });
//             }

//             storeId = settings.storeId;
//         }

//         // Base Query
//         const query = {
//             storeId,
//             status: "Active"
//         };

//         // Category Filter
//         if (category && category.toLowerCase() !== "all") {
//             const escaped = category.replace(
//                 /[.*+?^${}()|[\]\\]/g,
//                 "\\$&"
//             );

//             query.category = {
//                 $regex: `^${escaped}$`,
//                 $options: "i"
//             };
//         }

//         // Search Filter
//         if (search) {
//             const escaped = search.replace(
//                 /[.*+?^${}()|[\]\\]/g,
//                 "\\$&"
//             );

//             const regex = new RegExp(escaped, "i");

//             query.$or = [
//                 { name: regex },
//                 { brand: regex },
//                 { company: regex },
//                 { category: regex },
//                 { strength: regex }
//             ];
//         }

//         // In Stock Filter
//         if (inStock) {
//             query.quantity = { $gt: 0 };
//         }

//         // Database Queries
//         const [
//             totalMedicines,
//             inStockCount,
//             outOfStockCount,
//             filteredTotal,
//             medicines
//         ] = await Promise.all([

//             Medicine.countDocuments({
//                 storeId,
//                 status: "Active"
//             }),

//             Medicine.countDocuments({
//                 storeId,
//                 status: "Active",
//                 quantity: { $gt: 0 }
//             }),

//             Medicine.countDocuments({
//                 storeId,
//                 status: "Active",
//                 quantity: { $lte: 0 }
//             }),

//             Medicine.countDocuments(query),

//             Medicine.find(query)
//                 .select(
//                     "name brand company category strength description quantity image createdAt updatedAt"
//                 )
//                 .sort({ createdAt: -1, _id: -1 })
//                 .skip((page - 1) * limit)
//                 .limit(limit)
//                 .lean()
//         ]);

//         // Format Medicines
//         const data = medicines.map((medicine) => ({
//             _id: medicine._id,
//             name: medicine.name,
//             brand: medicine.brand,
//             company: medicine.company,
//             category: medicine.category,
//             strength: medicine.strength,
//             description: medicine.description,
//             image: medicine.image,
//             quantity: medicine.quantity,
//             inStock: medicine.quantity > 0,
//             stockStatus: medicine.quantity > 0
//                 ? "In Stock"
//                 : "Out of Stock",
//             updatedAt: medicine.updatedAt
//         }));

//         return NextResponse.json({
//             success: true,

//             pharmacy: {
//                 storeId,
//                 domain,
//                 development: process.env.NODE_ENV === "development"
//             },

//             stats: {
//                 totalMedicines,
//                 inStock: inStockCount,
//                 outOfStock: outOfStockCount
//             },

//             filters: {
//                 search,
//                 category: category || "All",
//                 inStock
//             },

//             pagination: {
//                 page,
//                 limit,
//                 total: filteredTotal,
//                 totalPages: Math.ceil(filteredTotal / limit),
//                 hasNextPage: page * limit < filteredTotal,
//                 hasPrevPage: page > 1
//             },

//             medicines: data

//         }, { status: 200 });

//     } catch (error) {
//         console.error("PUBLIC MEDICINE API ERROR:", error);

//         return NextResponse.json({
//             success: false,
//             message: "Failed to fetch medicine stock",
//             error: error.message
//         }, { status: 500 });
//     }
// }











import { NextResponse } from "next/server";

import Medicine from "../../../models/Medicine";
import connectDB from "../../../../lib/mongodb";
import StoreSettings from "../../../models/StoreSettings";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 10;

const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "*",
    "Cache-Control": "no-store, no-cache, must-revalidate",
};

export async function GET(req) {
    try {
        await connectDB();

        const { searchParams } = new URL(req.url);

        // Pagination
        const page = Math.max(
            1,
            Number(searchParams.get("page")) || 1
        );

        const limit = Math.min(
            MAX_LIMIT,
            Math.max(
                1,
                Number(searchParams.get("limit")) || DEFAULT_LIMIT
            )
        );

        // Filters
        const search = searchParams.get("search")?.trim() || "";
        const category = searchParams.get("category")?.trim() || "";
        const inStock = searchParams.get("inStock") === "true";

        // Get all enabled pharmacies
        const storeSettings = await StoreSettings.find({
            websiteEnabled: true,
        })
            .select("storeId websiteUrl")
            .lean();

        if (!storeSettings.length) {
            return NextResponse.json(
                {
                    success: false,
                    message: "No enabled pharmacy found",
                },
                {
                    status: 404,
                    headers: corsHeaders,
                }
            );
        }

        // Get all enabled pharmacy IDs
        const storeIds = storeSettings.map(
            (store) => store.storeId
        );

        // Base Query - All Enabled Pharmacies
        const query = {
            storeId: { $in: storeIds },
            status: "Active",
        };

        // Category Filter
        if (category && category.toLowerCase() !== "all") {
            const escaped = category.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            query.category = {
                $regex: `^${escaped}$`,
                $options: "i",
            };
        }

        // Search Filter
        if (search) {
            const escaped = search.replace(
                /[.*+?^${}()|[\]\\]/g,
                "\\$&"
            );

            const regex = new RegExp(escaped, "i");

            query.$or = [
                { name: regex },
                { brand: regex },
                { company: regex },
                { category: regex },
                { strength: regex },
            ];
        }

        // In Stock Filter
        if (inStock) {
            query.quantity = { $gt: 0 };
        }

        // Database Queries
        const [
            totalMedicines,
            inStockCount,
            outOfStockCount,
            filteredTotal,
            medicines,
        ] = await Promise.all([

            Medicine.countDocuments({
                storeId: { $in: storeIds },
                status: "Active",
            }),

            Medicine.countDocuments({
                storeId: { $in: storeIds },
                status: "Active",
                quantity: { $gt: 0 },
            }),

            Medicine.countDocuments({
                storeId: { $in: storeIds },
                status: "Active",
                quantity: { $lte: 0 },
            }),

            Medicine.countDocuments(query),

            Medicine.find(query)
                .select(
                    "storeId name brand company category strength description quantity image createdAt updatedAt"
                )
                .sort({ createdAt: -1, _id: -1 })
                .skip((page - 1) * limit)
                .limit(limit)
                .lean(),
        ]);

        // Format Medicines
        const data = medicines.map((medicine) => ({
            _id: medicine._id,
            storeId: medicine.storeId,
            name: medicine.name,
            brand: medicine.brand,
            company: medicine.company,
            category: medicine.category,
            strength: medicine.strength,
            description: medicine.description,
            image: medicine.image,
            quantity: medicine.quantity,

            inStock: medicine.quantity > 0,

            stockStatus:
                medicine.quantity > 0
                    ? "In Stock"
                    : "Out of Stock",

            updatedAt: medicine.updatedAt,
        }));

        const totalPages = Math.ceil(
            filteredTotal / limit
        );

        return NextResponse.json(
            {
                success: true,
                message: "Public medicines fetched successfully",

                pharmacy: {
                    totalPharmacies: storeSettings.length,
                    storeIds,
                },

                stats: {
                    totalMedicines,
                    inStock: inStockCount,
                    outOfStock: outOfStockCount,
                },

                filters: {
                    search,
                    category: category || "All",
                    inStock,
                },

                pagination: {
                    page,
                    limit,
                    total: filteredTotal,
                    totalPages,
                    hasNextPage: page < totalPages,
                    hasPrevPage: page > 1,
                },

                medicines: data,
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

// Public OPTIONS Access
export async function OPTIONS() {
    return new NextResponse(null, {
        status: 204,
        headers: corsHeaders,
    });
}

