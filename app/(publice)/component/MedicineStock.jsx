
// "use client";

// import { useMemo, useState } from "react";

// const dummyMedicines = [
//     {
//         _id: "1",
//         name: "Paracetamol 500mg",
//         brand: "Dolo 500",
//         generic: "Paracetamol",
//         manufacturer: "Micro Labs",
//         quantity: 120,
//         updatedAt: "2026-12-26T10:30:00.000Z",
//     },
//     {
//         _id: "2",
//         name: "Azithromycin 500mg",
//         brand: "Azithral 500",
//         generic: "Azithromycin",
//         manufacturer: "Alembic Pharmaceuticals",
//         quantity: 0,
//         updatedAt: "2026-12-26T09:30:00.000Z",
//     },
//     {
//         _id: "3",
//         name: "Pantoprazole 40mg",
//         brand: "Pan 40",
//         generic: "Pantoprazole",
//         manufacturer: "Alkem Laboratories",
//         quantity: 45,
//         updatedAt: "2026-12-25T11:00:00.000Z",
//     },
//     {
//         _id: "4",
//         name: "Cetirizine 10mg",
//         brand: "Cetzine",
//         generic: "Cetirizine",
//         manufacturer: "Dr. Reddy's",
//         quantity: 80,
//         updatedAt: "2026-12-24T12:00:00.000Z",
//     },
//     {
//         _id: "5",
//         name: "Amoxicillin 500mg",
//         brand: "Novamox 500",
//         generic: "Amoxicillin",
//         manufacturer: "Cipla",
//         quantity: 0,
//         updatedAt: "2026-12-23T10:00:00.000Z",
//     },
//     {
//         _id: "6",
//         name: "Vitamin C 500mg",
//         brand: "Limcee",
//         generic: "Ascorbic Acid",
//         manufacturer: "Abbott",
//         quantity: 65,
//         updatedAt: "2026-12-26T08:00:00.000Z",
//     },
// ];

// export default function MedicineStock({ whatsapp = "" }) {
//     const [medicines] = useState(dummyMedicines);
//     const [search, setSearch] = useState("");

//     const isAvailable = (medicine) => {
//         return typeof medicine.stock === "boolean"
//             ? medicine.stock
//             : Number(medicine.quantity || 0) > 0;
//     };

//     const availableStock = medicines.filter(isAvailable).length;
//     const unavailableStock = medicines.length - availableStock;

//     const lastUpdated = medicines.reduce((latest, medicine) => {
//         const date = new Date(medicine.updatedAt || 0);
//         return date > latest ? date : latest;
//     }, new Date(0));

//     const formattedDate = lastUpdated.getTime()
//         ? lastUpdated.toLocaleDateString("en-IN", {
//               day: "2-digit",
//               month: "long",
//               year: "numeric",
//           })
//         : "Not available";

//     const filtered = useMemo(() => {
//         return medicines.filter((m) =>
//             `${m.name || ""} ${m.generic || m.salt || ""} ${m.brand || ""} ${m.manufacturer || ""}`
//                 .toLowerCase()
//                 .includes(search.toLowerCase())
//         );
//     }, [medicines, search]);

//     return (
//         <section id="stock" className="max-w-7xl mx-auto px-4 py-12">
//             <div className="flex flex-col lg:flex-row justify-between gap-5">
//                 <div>
//                     <span className="text-green-700 font-bold text-sm">
//                         PUBLIC MEDICINE INFORMATION
//                     </span>

//                     <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
//                         Medicine Stock
//                     </h2>

//                     <p className="text-gray-500 mt-2">
//                         Medicines ki availability aur details check karein.
//                     </p>
//                 </div>

//                 <div className="bg-white p-4 rounded-2xl shadow-sm">
//                     <p className="text-xs text-gray-500">
//                         Last Stock Update
//                     </p>
//                     <p className="font-bold text-green-700 mt-1">
//                         {formattedDate}
//                     </p>
//                 </div>
//             </div>

//             <div className="grid grid-cols-2 gap-4 mt-7">
//                 <div className="bg-green-50 border border-green-100 rounded-2xl p-4">
//                     <p className="text-sm text-gray-600">
//                         Available Medicines
//                     </p>
//                     <h3 className="text-3xl font-extrabold text-green-700 mt-1">
//                         {availableStock}
//                     </h3>
//                 </div>

//                 <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
//                     <p className="text-sm text-gray-600">
//                         Currently Unavailable
//                     </p>
//                     <h3 className="text-3xl font-extrabold text-red-600 mt-1">
//                         {unavailableStock}
//                     </h3>
//                 </div>
//             </div>

//             <div className="mt-6">
//                 <input
//                     value={search}
//                     onChange={(e) => setSearch(e.target.value)}
//                     placeholder="Search by medicine, generic or brand name..."
//                     className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
//                 />
//             </div>

//             <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-7">
//                 {filtered.map((m) => (
//                     <div
//                         key={m._id}
//                         className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
//                     >
//                         <div className="flex justify-between items-start gap-3">
//                             <div>
//                                 <h3 className="font-extrabold">{m.name}</h3>
//                                 <p className="text-sm text-green-700 mt-1">
//                                     Brand: {m.brand || "N/A"}
//                                 </p>
//                             </div>

//                             <span
//                                 className={
//                                     isAvailable(m)
//                                         ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold shrink-0"
//                                         : "bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold shrink-0"
//                                 }
//                             >
//                                 {isAvailable(m) ? "In Stock" : "Out of Stock"}
//                             </span>
//                         </div>

//                         <div className="border-t mt-4 pt-4 space-y-2 text-sm">
//                             <p className="text-gray-600">
//                                 Generic / Salt:{" "}
//                                 <b className="text-gray-900">
//                                     {m.generic || m.salt || "N/A"}
//                                 </b>
//                             </p>

//                             <p className="text-gray-600">
//                                 Manufacturer:{" "}
//                                 <b className="text-gray-900">
//                                     {m.manufacturer || "N/A"}
//                                 </b>
//                             </p>
//                         </div>

//                         {whatsapp && (
//                             <a
//                                 href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
//                                     `Hello, I want to enquire about ${m.name} (${m.brand || ""}). Please confirm current availability.`
//                                 )}`}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="block text-center bg-green-50 hover:bg-green-100 text-green-800 font-bold rounded-xl py-3 mt-4 text-sm"
//                             >
//                                 Enquire on WhatsApp
//                             </a>
//                         )}
//                     </div>
//                 ))}
//             </div>

//             {filtered.length === 0 && (
//                 <div className="text-center bg-white rounded-2xl p-10 mt-6">
//                     <p className="text-gray-500">
//                         No medicine found. Kripya store se contact karein.
//                     </p>
//                 </div>
//             )}

//             <p className="text-xs text-gray-500 mt-5">
//                 Note: This is sample medicine stock information. Please
//                 confirm actual availability with the pharmacy before visiting.
//             </p>
//         </section>
//     );
// }


















"use client";

import { useEffect, useMemo, useState } from "react";

const API = "/api/public/stackpub";

export default function MedicineStock({ whatsapp = "" }) {
    const [medicines, setMedicines] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const getMedicines = async () => {
            try {
                setLoading(true);
                setError("");

                const res = await fetch(API, {
                    method: "GET",
                    cache: "no-store",
                });

                const result = await res.json();

                if (!res.ok || !result.success) {
                    throw new Error(
                        result.message || "Medicine fetch failed"
                    );
                }

                setMedicines(result.data?.medicines || []);
            } catch (err) {
                console.error("Medicine API Error:", err);
                setError(err.message || "Something went wrong");
            } finally {
                setLoading(false);
            }
        };

        getMedicines();
    }, []);

    const isAvailable = (medicine) => {
        return Number(medicine.quantity || 0) > 0;
    };

    const availableStock = medicines.filter(isAvailable).length;
    const unavailableStock = medicines.length - availableStock;

    const lastUpdated = medicines.reduce((latest, medicine) => {
        const date = new Date(medicine.updatedAt || 0);
        return date > latest ? date : latest;
    }, new Date(0));

    const formattedDate = lastUpdated.getTime()
        ? lastUpdated.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        })
        : "Not available";

    const filtered = useMemo(() => {
        return medicines.filter((m) =>
            `${m.name || ""} ${m.category || ""} ${m.strength || ""} ${m.brand || ""} ${m.company || ""}`
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [medicines, search]);

    return (
        <section id="stock" className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col lg:flex-row justify-between gap-5">
                <div>
                    <span className="text-green-700 font-bold text-sm">
                        PUBLIC MEDICINE INFORMATION
                    </span>

                    <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
                        Medicine Stock
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Medicines ki availability aur details check karein.
                    </p>
                </div>

                <div className="bg-white p-4 rounded-2xl shadow-sm">
                    <p className="text-xs text-gray-500">
                        Last Stock Update
                    </p>

                    <p className="font-bold text-green-700 mt-1">
                        {formattedDate}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-7">
                <div className="bg-green-50 border border-green-100 rounded-2xl p-4">
                    <p className="text-sm text-gray-600">
                        Available Medicines
                    </p>

                    <h3 className="text-3xl font-extrabold text-green-700 mt-1">
                        {availableStock}
                    </h3>
                </div>

                <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
                    <p className="text-sm text-gray-600">
                        Currently Unavailable
                    </p>

                    <h3 className="text-3xl font-extrabold text-red-600 mt-1">
                        {unavailableStock}
                    </h3>
                </div>
            </div>

            <div className="mt-6">
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by medicine, category, brand or company..."
                    className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
                />
            </div>

            {loading ? (
                <div className="text-center bg-white rounded-2xl p-10 mt-7">
                    <p className="text-green-700 font-semibold">
                        Loading medicine stock...
                    </p>
                </div>
            ) : error ? (
                <div className="text-center bg-red-50 rounded-2xl p-10 mt-7">
                    <p className="text-red-600 font-semibold">{error}</p>

                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 bg-green-700 text-white px-5 py-2 rounded-xl"
                    >
                        Try Again
                    </button>
                </div>
            ) : (
                <>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-7">
                        {filtered.map((m) => (
                            <div
                                key={m._id}
                                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
                            >
                                {m.image && (
                                    <div className="mb-4">
                                        <img
                                            src={m.image}
                                            alt={m.name}
                                            className="w-full h-44 object-contain rounded-xl bg-gray-50"
                                        />
                                    </div>
                                )}

                                <div className="flex justify-between items-start gap-3">
                                    <div>
                                        <h3 className="font-extrabold">
                                            {m.name}
                                        </h3>

                                        <p className="text-sm text-green-700 mt-1">
                                            Brand: {m.brand || "N/A"}
                                        </p>
                                    </div>

                                    <span
                                        className={
                                            isAvailable(m)
                                                ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold shrink-0"
                                                : "bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold shrink-0"
                                        }
                                    >
                                        {isAvailable(m)
                                            ? "In Stock"
                                            : "Out of Stock"}
                                    </span>
                                </div>

                                <div className="border-t mt-4 pt-4 space-y-2 text-sm">
                                    <p className="text-gray-600">
                                        Category:{" "}
                                        <b className="text-gray-900">
                                            {m.category || "N/A"}
                                        </b>
                                    </p>

                                    <p className="text-gray-600">
                                        Strength:{" "}
                                        <b className="text-gray-900">
                                            {m.strength || "N/A"}
                                        </b>
                                    </p>

                                    <p className="text-gray-600">
                                        Company:{" "}
                                        <b className="text-gray-900">
                                            {m.company || "N/A"}
                                        </b>
                                    </p>

                                    {m.price > 0 && (
                                        <p className="text-gray-600">
                                            Price:{" "}
                                            <b className="text-gray-900">
                                                ₹{m.price}
                                            </b>
                                        </p>
                                    )}
                                </div>

                                {whatsapp && (
                                    <a
                                        href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
                                            `Hello, I want to enquire about ${m.name} (${m.brand || ""}). Please confirm current availability.`
                                        )}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block text-center bg-green-50 hover:bg-green-100 text-green-800 font-bold rounded-xl py-3 mt-4 text-sm"
                                    >
                                        Enquire on WhatsApp
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className="text-center bg-white rounded-2xl p-10 mt-6">
                            <p className="text-gray-500">
                                {medicines.length === 0
                                    ? "No medicines available currently."
                                    : "No medicine found. Kripya store se contact karein."}
                            </p>
                        </div>
                    )}
                </>
            )}

            <p className="text-xs text-gray-500 mt-5">
                Note: Stock information is updated periodically.
                Please confirm availability with the pharmacy before visiting.
            </p>
        </section>
    );
}
