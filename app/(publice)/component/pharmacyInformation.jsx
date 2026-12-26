
// "use client";

// // ========================================
// // DUMMY PHARMACY DATA
// // API connect karte waqt yahan data replace hoga
// // ========================================

// const pharmacy = {
//     name: "Sharma Medical Store",
//     licenceHolder: "Rahul Sharma",

//     licences: [
//         {
//             _id: "1",
//             form: "Form 20",
//             number: "UP-2024-001234",
//         },
//         {
//             _id: "2",
//             form: "Form 21",
//             number: "UP-2024-005678",
//         },
//     ],

//     address:
//         "Main Market, Gandhi Nagar, Basti, Uttar Pradesh, India",
// };

// export default function PharmacyInformation() {
//     return (
//         <section
//             id="licence"
//             className="max-w-7xl mx-auto px-4 py-10"
//         >
//             <div className="text-center mb-8">
//                 <span className="text-green-700 font-bold text-sm">
//                     PHARMACY TRANSPARENCY
//                 </span>

//                 <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
//                     Pharmacy Information
//                 </h2>

//                 <p className="text-gray-500 mt-2">
//                     Medical store ki important registration details.
//                 </p>
//             </div>

//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

//                 {/* STORE NAME */}
//                 <div className="bg-white p-6 rounded-3xl shadow-sm">
//                     <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
//                         🏥
//                     </div>

//                     <h3 className="font-bold text-lg mt-4">
//                         Pharmacy / Store Name
//                     </h3>

//                     <p className="text-green-700 font-bold mt-2">
//                         {pharmacy.name || "Not Available"}
//                     </p>

//                     <p className="text-sm text-gray-500 mt-1">
//                         Licence Holder: {pharmacy.licenceHolder || "Not Available"}
//                     </p>
//                 </div>

//                 {/* DRUG LICENCE DETAILS */}
//                 <div className="bg-white p-6 rounded-3xl shadow-sm">
//                     <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
//                         📋
//                     </div>

//                     <h3 className="font-bold text-lg mt-4">
//                         Drug Licence Details
//                     </h3>

//                     {pharmacy.licences?.length > 0 ? (
//                         pharmacy.licences.map((licence, index) => (
//                             <div
//                                 key={licence._id || licence.form || licence.type || index}
//                                 className="flex justify-between gap-2 mt-3 text-sm"
//                             >
//                                 <span className="text-gray-500">
//                                     {licence.form || licence.type}
//                                 </span>

//                                 <b className="text-gray-800 break-all text-right">
//                                     {licence.number || "Not Available"}
//                                 </b>
//                             </div>
//                         ))
//                     ) : (
//                         <p className="text-gray-500 text-sm mt-3">
//                             No licence details available.
//                         </p>
//                     )}
//                 </div>

//                 {/* LICENSED ADDRESS */}
//                 <div className="bg-white p-6 rounded-3xl shadow-sm">
//                     <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
//                         📍
//                     </div>

//                     <h3 className="font-bold text-lg mt-4">
//                         Licensed Premises Address
//                     </h3>

//                     <p className="text-gray-600 text-sm mt-2 leading-relaxed">
//                         {pharmacy.address || "Address Not Available"}
//                     </p>
//                 </div>

//             </div>
//         </section>
//     );
// }















"use client";

import { useEffect, useState } from "react";

export default function PharmacyInformation() {
    const [pharmacy, setPharmacy] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPharmacy = async () => {
            try {
                const response = await fetch("/api/public/pharmacy", {
                    cache: "no-store",
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Failed to fetch pharmacy details");
                }

                setPharmacy(result.data || result.pharmacy || null);
            } catch (error) {
                console.error("Pharmacy API Error:", error);
                setPharmacy(null);
            } finally {
                setLoading(false);
            }
        };

        fetchPharmacy();
    }, []);

    if (loading) {
        return (
            <section id="licence" className="max-w-7xl mx-auto px-4 py-10">
                <div className="text-center text-gray-500">
                    Loading pharmacy information...
                </div>
            </section>
        );
    }

    if (!pharmacy) {
        return (
            <section id="licence" className="max-w-7xl mx-auto px-4 py-10">
                <div className="text-center text-gray-500">
                    Pharmacy information is currently unavailable.
                </div>
            </section>
        );
    }

    const licences = pharmacy.licences || [];

    const pharmacyName =
        pharmacy.storeName || pharmacy.name || "Not Available";

    const address =
        pharmacy.licensedPremises ||
        pharmacy.address ||
        [pharmacy.city].filter(Boolean).join(", ") ||
        "Address Not Available";

    return (
        <section
            id="licence"
            className="max-w-7xl mx-auto px-4 py-10"
        >
            <div className="text-center mb-8">
                <span className="text-green-700 font-bold text-sm">
                    PHARMACY TRANSPARENCY
                </span>

                <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
                    Pharmacy Information
                </h2>

                <p className="text-gray-500 mt-2">
                    Medical store ki important registration details.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

                {/* STORE NAME */}
                <div className="bg-white p-6 rounded-3xl shadow-sm">
                    <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
                        🏥
                    </div>

                    <h3 className="font-bold text-lg mt-4">
                        Pharmacy / Store Name
                    </h3>

                    <p className="text-green-700 font-bold mt-2">
                        {pharmacyName}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                        Licence Holder:{" "}
                        {pharmacy.licenceHolder || "Not Available"}
                    </p>
                </div>

                {/* DRUG LICENCE DETAILS */}
                <div className="bg-white p-6 rounded-3xl shadow-sm">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
                        📋
                    </div>

                    <h3 className="font-bold text-lg mt-4">
                        Drug Licence Details
                    </h3>

                    {licences.length > 0 ? (
                        licences.map((licence, index) => (
                            <div
                                key={
                                    licence._id ||
                                    licence.number ||
                                    index
                                }
                                className="flex justify-between gap-3 mt-3 text-sm"
                            >
                                <span className="text-gray-500 shrink-0">
                                    {licence.form || licence.type || "Licence"}
                                </span>

                                <b className="text-gray-800 break-all text-right">
                                    {licence.number || "Not Available"}
                                </b>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 text-sm mt-3">
                            No licence details available.
                        </p>
                    )}
                </div>

                {/* LICENSED ADDRESS */}
                <div className="bg-white p-6 rounded-3xl shadow-sm">
                    <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
                        📍
                    </div>

                    <h3 className="font-bold text-lg mt-4">
                        Licensed Premises Address
                    </h3>

                    <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                        {address}
                    </p>
                </div>

            </div>
        </section>
    );
}
