
// "use client";

// import { useEffect, useState } from "react";
// import QRCode from "qrcode";

// // =====================================
// // DUMMY QR DATA
// // =====================================

// const publicQr = [
//     {
//         id: 1,
//         title: "Official Website",
//         type: "WEBSITE",
//         note: "Visit our official pharmacy website and explore our services.",
//         value: "https://example.com",
//         icon: "🌐"
//     },
//     {
//         id: 2,
//         title: "Medicine Stock",
//         type: "MEDICINE STOCK",
//         note: "Check available medicines and live stock information.",
//         value: "https://example.com/medicine-stock",
//         icon: "💊"
//     },
//     {
//         id: 3,
//         title: "Contact Pharmacy",
//         type: "CONTACT",
//         note: "Connect with our pharmacy directly on WhatsApp.",
//         value: "https://wa.me/919876543210",
//         icon: "📞"
//     }
// ];

// // =====================================
// // QR CODE IMAGE COMPONENT
// // =====================================

// function QRCodeImage({ value, title }) {
//     const [qrImage, setQrImage] = useState("");

//     useEffect(() => {
//         let active = true;

//         QRCode.toDataURL(value, {
//             width: 500,
//             margin: 2,
//             errorCorrectionLevel: "H",
//             color: {
//                 dark: "#111827",
//                 light: "#FFFFFF"
//             }
//         })
//             .then((url) => {
//                 if (active) setQrImage(url);
//             })
//             .catch((error) => {
//                 console.error("QR generation failed:", error);
//             });

//         return () => {
//             active = false;
//         };
//     }, [value]);

//     if (!qrImage) {
//         return (
//             <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
//                 Generating QR...
//             </div>
//         );
//     }

//     return (
//         <img
//             src={qrImage}
//             alt={`QR Code ${title}`}
//             className="w-full h-full object-contain"
//         />
//     );
// }

// // =====================================
// // PUBLIC QR SECTION
// // =====================================

// export default function PublicQRCodeSection({ pharmacy }) {
//     return (
//         <section className="relative overflow-hidden bg-[#07130f] py-20 sm:py-24">

//             {/* Background Effects */}
//             <div className="absolute top-0 left-0 w-80 h-80 bg-green-500/10 blur-[120px] rounded-full" />
//             <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/10 blur-[120px] rounded-full" />

//             <div className="relative max-w-7xl mx-auto px-4">

//                 {/* Heading */}
//                 <div className="text-center max-w-2xl mx-auto">

//                     <span className="inline-flex items-center gap-2 bg-green-500/10 border border-green-400/20 text-green-400 px-4 py-2 rounded-full text-xs font-bold tracking-wider">
//                         <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
//                         DIGITAL PHARMACY SERVICES
//                     </span>

//                     <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-6">
//                         Scan &{" "}
//                         <span className="text-green-400">
//                             Get Started
//                         </span>
//                     </h2>

//                     <p className="text-gray-400 mt-4 text-sm sm:text-base leading-7">
//                         Access pharmacy information, check medicine availability
//                         and connect with us instantly using these QR codes.
//                     </p>

//                     <div className="inline-flex items-center gap-2 mt-6 text-green-300 text-sm font-semibold">
//                         <span className="text-lg">▦</span>
//                         {publicQr.length} Active Public QR Codes
//                     </div>
//                 </div>

//                 {/* QR Cards */}
//                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

//                     {publicQr.map((q, index) => (
//                         <div
//                             key={q.id}
//                             className="group bg-white rounded-3xl p-5 sm:p-6 shadow-2xl hover:-translate-y-2 transition-all duration-300"
//                         >

//                             {/* Card Header */}
//                             <div className="flex items-center justify-between">

//                                 <span className="bg-green-50 text-green-700 px-3 py-2 rounded-full text-[10px] font-extrabold tracking-wider">
//                                     {q.type}
//                                 </span>

//                                 <span className="flex items-center gap-1.5 text-green-700 text-xs font-bold">
//                                     <span className="w-2 h-2 bg-green-500 rounded-full" />
//                                     ACTIVE
//                                 </span>

//                             </div>

//                             {/* Icon and Title */}
//                             <div className="mt-6 flex items-center gap-3">

//                                 <div className="w-12 h-12 flex items-center justify-center bg-green-50 rounded-2xl text-2xl">
//                                     {q.icon}
//                                 </div>

//                                 <div>
//                                     <h3 className="text-lg font-extrabold text-gray-900">
//                                         {q.title}
//                                     </h3>

//                                     <p className="text-xs text-gray-400">
//                                         Public QR Code #{index + 1}
//                                     </p>
//                                 </div>

//                             </div>

//                             {/* QR Image */}
//                             <div className="mt-6 bg-gray-50 border border-gray-100 rounded-2xl p-5">

//                                 <div className="max-w-[230px] aspect-square mx-auto bg-white rounded-xl p-2">
//                                     <QRCodeImage
//                                         value={q.value}
//                                         title={q.title}
//                                     />
//                                 </div>

//                                 <p className="text-center text-xs text-gray-400 mt-4">
//                                     Scan using your mobile camera
//                                 </p>

//                             </div>

//                             {/* Description */}
//                             <p className="text-sm text-gray-500 leading-6 mt-5 min-h-[48px]">
//                                 {q.note}
//                             </p>

//                             {/* Open Button */}
//                             <a
//                                 href={q.value}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-xl font-bold text-sm mt-5 transition-all"
//                             >
//                                 Open Service
//                                 <span>↗</span>
//                             </a>

//                         </div>
//                     ))}

//                 </div>

//                 {/* Official Website */}
//                 <div className="max-w-3xl mx-auto mt-12 bg-white/[0.04] border border-white/10 rounded-3xl p-6 sm:p-8 text-center">

//                     <div className="w-12 h-12 bg-green-500/10 border border-green-400/20 rounded-2xl flex items-center justify-center mx-auto text-2xl">
//                         🏥
//                     </div>

//                     <p className="text-green-300 text-xs font-extrabold tracking-widest mt-4">
//                         OFFICIAL PHARMACY WEBSITE
//                     </p>

//                     <h3 className="text-white text-xl font-bold mt-3">
//                         {pharmacy?.storeName || "Sharma Medical Store"}
//                     </h3>

//                     <p className="text-gray-300 text-sm mt-3 break-all">
//                         {pharmacy?.website || "https://example.com"}
//                     </p>

//                     <p className="text-gray-500 text-xs leading-6 mt-4 max-w-xl mx-auto">
//                         Scan the official pharmacy QR code displayed at the
//                         pharmacy counter to access digital pharmacy services.
//                     </p>

//                 </div>

//             </div>
//         </section>
//     );
// }



















"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

const API = "/api/public/qrcode";

const qrIcons = {
    Website: "🌐",
    WhatsApp: "💬",
    Call: "📞",
    "UPI Payment": "💳",
    Location: "📍",
    Licence: "📜",
    Stock: "💊",
    Custom: "▦",
};

function QRCodeImage({ value, title }) {
    const [qrImage, setQrImage] = useState("");

    useEffect(() => {
        let active = true;

        QRCode.toDataURL(value, {
            width: 500,
            margin: 2,
            errorCorrectionLevel: "H",
            color: {
                dark: "#111827",
                light: "#FFFFFF",
            },
        })
            .then((url) => {
                if (active) setQrImage(url);
            })
            .catch(console.error);

        return () => {
            active = false;
        };
    }, [value]);

    if (!qrImage) {
        return (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
                Generating QR...
            </div>
        );
    }

    return (
        <img
            src={qrImage}
            alt={`QR Code ${title}`}
            className="w-full h-full object-contain"
        />
    );
}

export default function PublicQRCodeSection({ pharmacy }) {
    const [publicQr, setPublicQr] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchQR = async () => {
            try {
                const response = await fetch(API);
                const result = await response.json();

                if (!response.ok || !result.success) {
                    throw new Error(result.message || "Failed to load QR codes");
                }

                setPublicQr(result.data || []);
            } catch (err) {
                console.error("QR FETCH ERROR:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchQR();
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#07130f] py-20 sm:py-24">

            <div className="absolute top-0 left-0 w-80 h-80 bg-green-500/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/10 blur-[120px] rounded-full" />

            <div className="relative max-w-7xl mx-auto px-4">

                {/* Heading */}
                <div className="text-center max-w-2xl mx-auto">

                    <span className="inline-flex items-center gap-2 bg-green-500/10 border border-green-400/20 text-green-400 px-4 py-2 rounded-full text-xs font-bold tracking-wider">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                        DIGITAL PHARMACY SERVICES
                    </span>

                    <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-6">
                        Scan &{" "}
                        <span className="text-green-400">
                            Get Started
                        </span>
                    </h2>

                    <p className="text-gray-400 mt-4 text-sm sm:text-base leading-7">
                        Access pharmacy information, check medicine availability
                        and connect with us instantly using these QR codes.
                    </p>

                    <div className="inline-flex items-center gap-2 mt-6 text-green-300 text-sm font-semibold">
                        <span className="text-lg">▦</span>
                        {publicQr.length} Active Public QR Codes
                    </div>

                </div>

                {/* Loading */}
                {loading && (
                    <div className="text-center py-20 text-green-400">
                        Loading public QR codes...
                    </div>
                )}

                {/* Error */}
                {!loading && error && (
                    <div className="text-center py-16 text-red-400">
                        {error}
                    </div>
                )}

                {/* Empty */}
                {!loading && !error && publicQr.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-5xl mb-4">▦</div>
                        <h3 className="text-white text-xl font-bold">
                            No Public QR Codes Available
                        </h3>
                        <p className="text-gray-400 mt-2 text-sm">
                            Public QR codes will appear here when activated.
                        </p>
                    </div>
                )}

                {/* QR Cards */}
                {!loading && !error && publicQr.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

                        {publicQr.map((q, index) => (
                            <div
                                key={q._id}
                                className="group bg-white rounded-3xl p-5 sm:p-6 shadow-2xl hover:-translate-y-2 transition-all duration-300"
                            >

                                {/* Header */}
                                <div className="flex items-center justify-between">

                                    <span className="bg-green-50 text-green-700 px-3 py-2 rounded-full text-[10px] font-extrabold tracking-wider">
                                        {q.type}
                                    </span>

                                    <span className="flex items-center gap-1.5 text-green-700 text-xs font-bold">
                                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                                        ACTIVE
                                    </span>

                                </div>

                                {/* Title */}
                                <div className="mt-6 flex items-center gap-3">

                                    <div className="w-12 h-12 flex items-center justify-center bg-green-50 rounded-2xl text-2xl">
                                        {qrIcons[q.type] || "▦"}
                                    </div>

                                    <div>
                                        <h3 className="text-lg font-extrabold text-gray-900">
                                            {q.title}
                                        </h3>

                                        <p className="text-xs text-gray-400">
                                            Public QR Code #{index + 1}
                                        </p>
                                    </div>

                                </div>

                                {/* QR Image */}
                                <div className="mt-6 bg-gray-50 border border-gray-100 rounded-2xl p-5">

                                    <div className="max-w-[230px] aspect-square mx-auto bg-white rounded-xl p-2">
                                        <QRCodeImage
                                            value={q.value}
                                            title={q.title}
                                        />
                                    </div>

                                    <p className="text-center text-xs text-gray-400 mt-4">
                                        Scan using your mobile camera
                                    </p>

                                </div>

                                {/* Description */}
                                <p className="text-sm text-gray-500 leading-6 mt-5 min-h-[48px]">
                                    {q.description || "Scan this QR code to access our pharmacy service."}
                                </p>

                                {/* Open Button */}
                                <a
                                    href={q.value}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white py-3.5 rounded-xl font-bold text-sm mt-5 transition-all"
                                >
                                    Open Service
                                    <span>↗</span>
                                </a>

                            </div>
                        ))}

                    </div>
                )}

                {/* Official Website */}
                <div className="max-w-3xl mx-auto mt-12 bg-white/[0.04] border border-white/10 rounded-3xl p-6 sm:p-8 text-center">

                    <div className="w-12 h-12 bg-green-500/10 border border-green-400/20 rounded-2xl flex items-center justify-center mx-auto text-2xl">
                        🏥
                    </div>

                    <p className="text-green-300 text-xs font-extrabold tracking-widest mt-4">
                        OFFICIAL PHARMACY WEBSITE
                    </p>

                    <h3 className="text-white text-xl font-bold mt-3">
                        {pharmacy?.storeName || "Pharmacy"}
                    </h3>

                    <p className="text-gray-300 text-sm mt-3 break-all">
                        {pharmacy?.website || ""}
                    </p>

                    <p className="text-gray-500 text-xs leading-6 mt-4 max-w-xl mx-auto">
                        Scan the official pharmacy QR code displayed at the
                        pharmacy counter to access digital pharmacy services.
                    </p>

                </div>

            </div>
        </section>
    );
}
