






// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { storeData, enquiries } from "../../../lib/data";

// export default function AdminSidebar({ open, setOpen }) {
//   const pathname = usePathname();
//   const s = storeData;
//   const [publicOpen, setPublicOpen] = useState(true);

//   const newEnquiry = enquiries.filter((e) => e.status === "New").length;

//   const menu = [
//     { name: "Dashboard", href: "/admin/dashboard", icon: "📊" },
//     { name: "Enquiries", href: "/admin/enquiries", icon: "📩", badge: newEnquiry },
//     { name: "Medicines", href: "/admin/medicines", icon: "💊" },
//     { name: "Stock History", href: "/admin/stock-history", icon: "📋" },
//     { name: "Licence", href: "/admin/licence", icon: "📄" },
//     { name: "Pharmacist", href: "/admin/pharmacist", icon: "👨‍⚕️" },
//     { name: "QR Code", href: "/admin/qr-code", icon: "🔳" },
//   ];

//   const accountMenu = [
//     { name: "Meri Profile", href: "/admin/profile", icon: "👤" },
//     { name: "Settings", href: "/admin/settings", icon: "⚙️" },
//   ];

//   const websiteMenu = [
//     { name: "Website Home", href: "/", icon: "🏠" },
//     { name: "Stock Page", href: "/stock", icon: "📦" },
//     { name: "Licence Page", href: "/licence", icon: "📄" },
//     { name: "Pharmacist Page", href: "/pharmacist", icon: "👨‍⚕️" },
//     { name: "Contact Page", href: "/contact", icon: "📞" },
//   ];

//   // Jo page khula hai wahi highlight hoga
//   const isActive = (href) => {
//     if (href === "/admin" || href === "/") return pathname === href;
//     return pathname === href || pathname.startsWith(href + "/");
//   };

//   const linkClass = (href) =>
//     isActive(href)
//       ? "flex items-center gap-3 bg-green-600 text-white px-4 py-3 rounded-xl font-extrabold shadow-lg shadow-green-600/20"
//       : "flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-300 hover:bg-white/10 hover:text-white";

//   const MenuList = ({ items }) => (
//     <nav className="space-y-1.5">
//       {items.map((item) => (
//         <Link
//           key={item.href}
//           href={item.href}
//           onClick={() => setOpen(false)}
//           className={linkClass(item.href)}
//         >
//           <span className="text-lg shrink-0">{item.icon}</span>
//           <span className="flex-1 truncate">{item.name}</span>
//           {item.badge > 0 && (
//             <span className="bg-red-600 text-white text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0">
//               {item.badge}
//             </span>
//           )}
//           {isActive(item.href) && <span className="shrink-0">›</span>}
//         </Link>
//       ))}
//     </nav>
//   );

//   return (
//     <>
//       {/* Mobile par peeche kaala parda */}
//       {open && (
//         <div onClick={() => setOpen(false)} className="fixed inset-0 bg-black/60 z-40 lg:hidden" />
//       )}

//       <aside
//         className={
//           "fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-gray-950 text-white shrink-0 overflow-y-auto transition-transform duration-300 " +
//           (open ? "translate-x-0" : "-translate-x-full lg:translate-x-0")
//         }
//       >
//         <div className="p-5">
//           {/* Logo */}
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3 min-w-0">
//               <div className="w-11 h-11 rounded-xl bg-green-600 grid place-items-center text-2xl font-bold shrink-0">
//                 +
//               </div>
//               <div className="min-w-0">
//                 <p className="font-extrabold leading-5 truncate">{s.storeName}</p>
//                 <p className="text-xs text-green-400">Admin Panel</p>
//               </div>
//             </div>
//             <button onClick={() => setOpen(false)} className="lg:hidden text-2xl px-2">
//               ✕
//             </button>
//           </div>

//           {/* Owner */}
//           <Link
//             href="/admin/profile"
//             onClick={() => setOpen(false)}
//             className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-2xl p-3 mt-6"
//           >
//             <img src={s.pharmacist.photo} alt={s.owner.name} className="w-11 h-11 rounded-full object-cover shrink-0" />
//             <div className="min-w-0 flex-1">
//               <p className="font-bold truncate">{s.owner.name}</p>
//               <p className="text-xs text-green-400">● Online | Owner</p>
//             </div>
//             <span className="text-gray-400 shrink-0">›</span>
//           </Link>

//           {/* Admin Menu */}
//           <p className="text-xs font-bold text-gray-500 tracking-wider mt-7 mb-2">ADMIN MENU</p>
//           <MenuList items={menu} />

//           {/* Account Menu */}
//           <p className="text-xs font-bold text-gray-500 tracking-wider mt-7 mb-2">MERA ACCOUNT</p>
//           <MenuList items={accountMenu} />

//           {/* Public Page Dropdown */}
//           <button
//             onClick={() => setPublicOpen(!publicOpen)}
//             className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-200 hover:bg-white/10 mt-7"
//           >
//             <span className="text-lg shrink-0">🌐</span>
//             <span className="flex-1 text-left truncate">Public Page</span>
//             <span className="bg-white/10 text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0">
//               {websiteMenu.length}
//             </span>
//             <span className={"shrink-0 transition-transform duration-300 " + (publicOpen ? "rotate-180" : "")}>
//               ▾
//             </span>
//           </button>

//           {publicOpen && (
//             <div className="ml-4 pl-3 border-l border-white/15 mt-1.5">
//               <MenuList items={websiteMenu} />
//             </div>
//           )}

//           {/* Licence Box */}
//           <div className="bg-white/10 rounded-2xl p-4 mt-7 text-sm">
//             <p className="text-gray-300">Drug Licence No.</p>
//             <p className="font-bold mt-1">Form 20: {s.licence.form20}</p>
//             <p className="font-bold">Form 21: {s.licence.form21}</p>
//             <span className="inline-block bg-green-600 text-xs font-bold px-3 py-1 rounded-full mt-3">
//               ✓ Valid Till {s.licence.validTill}
//             </span>
//           </div>

//           <button className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl font-extrabold mt-5">
//             Logout
//           </button>
//           <p className="text-center text-xs text-gray-500 mt-3">{s.timing}</p>
//         </div>
//       </aside>
//     </>
//   );
// }











// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import Swal from "sweetalert2";
// import { storeData, enquiries } from "../../../lib/data";

// export default function AdminSidebar({ open, setOpen }) {
//     const pathname = usePathname();
//     const s = storeData;

//     const [publicOpen, setPublicOpen] = useState(true);
//     const [loggingOut, setLoggingOut] = useState(false);

//     const newEnquiry = enquiries.filter((e) => e.status === "New").length;

//     const handleLogout = async () => {
//         const result = await Swal.fire({
//             title: "Are you sure?",
//             text: "Kya aap admin panel se logout karna chahte hain?",
//             icon: "warning",
//             showCancelButton: true,
//             confirmButtonColor: "#dc2626",
//             cancelButtonColor: "#6b7280",
//             confirmButtonText: "Yes, Logout",
//             cancelButtonText: "Cancel",
//             reverseButtons: true,
//             allowOutsideClick: !loggingOut,
//         });

//         if (!result.isConfirmed) return;

//         try {
//             setLoggingOut(true);

//             const response = await fetch("/api/auth/logout", {
//                 method: "POST",
//                 credentials: "include",
//             });

//             const data = await response.json();

//             if (!response.ok || !data.success) {
//                 throw new Error(data.message || "Logout failed");
//             }

//             await Swal.fire({
//                 title: "Logged Out!",
//                 text: "Aap successfully logout ho gaye hain.",
//                 icon: "success",
//                 timer: 1200,
//                 showConfirmButton: false,
//             });

//             window.location.replace("/login");

//         } catch (error) {
//             console.error("LOGOUT ERROR:", error);

//             setLoggingOut(false);

//             Swal.fire({
//                 title: "Logout Failed",
//                 text: error.message || "Please try again.",
//                 icon: "error",
//                 confirmButtonColor: "#16a34a",
//             });
//         }
//     };

//     const menu = [
//         { name: "Dashboard", href: "/admin/dashboard", icon: "📊" },
//         { name: "Enquiries", href: "/admin/enquiries", icon: "📩", badge: newEnquiry },
//         { name: "Medicines", href: "/admin/medicines", icon: "💊" },
//         { name: "Stock History", href: "/admin/stock-history", icon: "📋" },
//         { name: "Licence", href: "/admin/licence", icon: "📄" },
//         { name: "Pharmacist", href: "/admin/pharmacist", icon: "👨‍⚕️" },
//         { name: "QR Code", href: "/admin/qr-code", icon: "🔳" },
//     ];

//     const accountMenu = [
//         { name: "Meri Profile", href: "/admin/profile", icon: "👤" },
//         { name: "Settings", href: "/admin/settings", icon: "⚙️" },
//     ];

//     const websiteMenu = [
//         { name: "Website Home", href: "/", icon: "🏠" },
//         { name: "Stock Page", href: "/stock", icon: "📦" },
//         { name: "Licence Page", href: "/licence", icon: "📄" },
//         { name: "Pharmacist Page", href: "/pharmacist", icon: "👨‍⚕️" },
//         { name: "Contact Page", href: "/contact", icon: "📞" },
//     ];

//     const isActive = (href) => {
//         if (href === "/admin" || href === "/") return pathname === href;
//         return pathname === href || pathname.startsWith(href + "/");
//     };

//     const linkClass = (href) =>
//         isActive(href)
//             ? "flex items-center gap-3 bg-green-600 text-white px-4 py-3 rounded-xl font-extrabold shadow-lg shadow-green-600/20"
//             : "flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-300 hover:bg-white/10 hover:text-white";

//     const MenuList = ({ items }) => (
//         <nav className="space-y-1.5">
//             {items.map((item) => (
//                 <Link
//                     key={item.href}
//                     href={item.href}
//                     onClick={() => setOpen(false)}
//                     className={linkClass(item.href)}
//                 >
//                     <span className="text-lg shrink-0">{item.icon}</span>

//                     <span className="flex-1 truncate">{item.name}</span>

//                     {item.badge > 0 && (
//                         <span className="bg-red-600 text-white text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0">
//                             {item.badge}
//                         </span>
//                     )}

//                     {isActive(item.href) && (
//                         <span className="shrink-0">›</span>
//                     )}
//                 </Link>
//             ))}
//         </nav>
//     );

//     return (
//         <>
//             {/* Mobile overlay */}
//             {open && (
//                 <div
//                     onClick={() => setOpen(false)}
//                     className="fixed inset-0 bg-black/60 z-40 lg:hidden"
//                 />
//             )}

//             <aside
//                 className={
//                     "fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-gray-950 text-white shrink-0 overflow-y-auto transition-transform duration-300 " +
//                     (open
//                         ? "translate-x-0"
//                         : "-translate-x-full lg:translate-x-0")
//                 }
//             >
//                 <div className="p-5">

//                     {/* Logo */}
//                     <div className="flex items-center justify-between">
//                         <div className="flex items-center gap-3 min-w-0">
//                             <div className="w-11 h-11 rounded-xl bg-green-600 grid place-items-center text-2xl font-bold shrink-0">
//                                 +
//                             </div>

//                             <div className="min-w-0">
//                                 <p className="font-extrabold leading-5 truncate">
//                                     {s.storeName}
//                                 </p>
//                                 <p className="text-xs text-green-400">Admin Panel</p>
//                             </div>
//                         </div>

//                         <button
//                             onClick={() => setOpen(false)}
//                             className="lg:hidden text-2xl px-2"
//                         >
//                             ✕
//                         </button>
//                     </div>

//                     {/* Owner */}
//                     <Link
//                         href="/admin/profile"
//                         onClick={() => setOpen(false)}
//                         className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-2xl p-3 mt-6"
//                     >
//                         <img
//                             src={s.pharmacist.photo}
//                             alt={s.owner.name}
//                             className="w-11 h-11 rounded-full object-cover shrink-0"
//                         />

//                         <div className="min-w-0 flex-1">
//                             <p className="font-bold truncate">{s.owner.name}</p>
//                             <p className="text-xs text-green-400">● Online | Owner</p>
//                         </div>

//                         <span className="text-gray-400 shrink-0">›</span>
//                     </Link>

//                     {/* Admin Menu */}
//                     <p className="text-xs font-bold text-gray-500 tracking-wider mt-7 mb-2">
//                         ADMIN MENU
//                     </p>

//                     <MenuList items={menu} />

//                     {/* Account Menu */}
//                     <p className="text-xs font-bold text-gray-500 tracking-wider mt-7 mb-2">
//                         MERA ACCOUNT
//                     </p>

//                     <MenuList items={accountMenu} />

//                     {/* Public Page */}
//                     <button
//                         onClick={() => setPublicOpen(!publicOpen)}
//                         className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-200 hover:bg-white/10 mt-7"
//                     >
//                         <span className="text-lg shrink-0">🌐</span>

//                         <span className="flex-1 text-left truncate">
//                             Public Page
//                         </span>

//                         <span className="bg-white/10 text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0">
//                             {websiteMenu.length}
//                         </span>

//                         <span
//                             className={
//                                 "shrink-0 transition-transform duration-300 " +
//                                 (publicOpen ? "rotate-180" : "")
//                             }
//                         >
//                             ▾
//                         </span>
//                     </button>

//                     {publicOpen && (
//                         <div className="ml-4 pl-3 border-l border-white/15 mt-1.5">
//                             <MenuList items={websiteMenu} />
//                         </div>
//                     )}

//                     {/* Licence Box */}
//                     <div className="bg-white/10 rounded-2xl p-4 mt-7 text-sm">
//                         <p className="text-gray-300">Drug Licence No.</p>

//                         <p className="font-bold mt-1">
//                             Form 20: {s.licence.form20}
//                         </p>

//                         <p className="font-bold">
//                             Form 21: {s.licence.form21}
//                         </p>

//                         <span className="inline-block bg-green-600 text-xs font-bold px-3 py-1 rounded-full mt-3">
//                             ✓ Valid Till {s.licence.validTill}
//                         </span>
//                     </div>

//                     {/* Logout Button */}
//                     <button
//                         type="button"
//                         onClick={handleLogout}
//                         disabled={loggingOut}
//                         className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed py-3 rounded-xl font-extrabold mt-5 transition-colors"
//                     >
//                         {loggingOut ? "Logging out..." : "Logout"}
//                     </button>

//                     <p className="text-center text-xs text-gray-500 mt-3">
//                         {s.timing}
//                     </p>

//                 </div>
//             </aside>
//         </>
//     );
// }















"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Swal from "sweetalert2";

import {
    storeData,
    enquiries,
} from "../../../lib/data";
import VER from "../../../lib/ver";



export default function AdminSidebar({ open, setOpen }) {
    const pathname = usePathname();
    const s = storeData;

    const [publicOpen, setPublicOpen] = useState(
        pathname === "/" ||
        ["/stock", "/licence", "/pharmacist", "/contact"].some(
            (path) => pathname === path || pathname.startsWith(path + "/")
        )
    );

    const [loggingOut, setLoggingOut] = useState(false);

    const newEnquiry = enquiries.filter(
        (e) => e.status === "New"
    ).length;

    // LOGOUT FUNCTION - EXISTING API PRESERVED

    const handleLogout = async () => {
        const result = await Swal.fire({
            title: "Are you sure?",
            text: "Kya aap admin panel se logout karna chahte hain?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, Logout",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            allowOutsideClick: !loggingOut,
        });

        if (!result.isConfirmed) return;

        try {
            setLoggingOut(true);

            const response = await fetch("/api/auth/logout", {
                method: "POST",
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Logout failed");
            }

            await Swal.fire({
                title: "Logged Out!",
                text: "Aap successfully logout ho gaye hain.",
                icon: "success",
                timer: 1200,
                showConfirmButton: false,
            });

            window.location.replace("/login");
        } catch (error) {
            console.error("LOGOUT ERROR:", error);

            setLoggingOut(false);

            Swal.fire({
                title: "Logout Failed",
                text: error.message || "Please try again.",
                icon: "error",
                confirmButtonColor: "#16a34a",
            });
        }
    };

    // MENU DATA - ROUTES PRESERVED

    const menu = [
        {
            name: "Dashboard",
            href: "/admin/dashboard",
            icon: "▦",
            description: "Overview & analytics",
        },
        {
            name: "Enquiries",
            href: "/admin/enquiries",
            icon: "✉",
            description: "Customer requests",
            badge: newEnquiry,
        },
        {
            name: "Medicines",
            href: "/admin/medicines",
            icon: "✚",
            description: "Medicine management",
        },
        {
            name: "Stock History",
            href: "/admin/stock-history",
            icon: "◷",
            description: "Stock transactions",
        },
        {
            name: "Licence",
            href: "/admin/licence",
            icon: "▤",
            description: "Drug licence details",
        },
        {
            name: "Pharmacist",
            href: "/admin/pharmacist",
            icon: "♙",
            description: "Pharmacist profile",
        },
        {
            name: "QR Code",
            href: "/admin/qr-code",
            icon: "▦",
            description: "Manage QR codes",
        },
    ];

    const accountMenu = [
        {
            name: "Meri Profile",
            href: "/admin/profile",
            icon: "♙",
        },
        {
            name: "Settings",
            href: "/admin/settings",
            icon: "⚙",
        },
    ];

    const websiteMenu = [
        {
            name: "Website Home",
            href: "/",
            icon: "⌂",
        },
        {
            name: "Stock Page",
            href: "/stock",
            icon: "▤",
        },
        {
            name: "Licence Page",
            href: "/licence",
            icon: "▧",
        },
        {
            name: "Pharmacist Page",
            href: "/pharmacist",
            icon: "♙",
        },
        {
            name: "Contact Page",
            href: "/contact",
            icon: "☎",
        },
    ];

    const isActive = (href) => {
        if (href === "/" || href === "/admin") {
            return pathname === href;
        }

        return (
            pathname === href ||
            pathname.startsWith(href + "/")
        );
    };

    // MENU ITEM COMPONENT

    const MenuList = ({ items, compact = false }) => (
        <nav className="space-y-1">
            {items.map((item) => {
                const active = isActive(item.href);

                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className={`
              group relative flex items-center gap-3
              rounded-xl transition-all duration-200
              ${compact
                                ? "px-3 py-2.5"
                                : "px-3 py-3"
                            }
              ${active
                                ? "bg-green-500 text-white shadow-lg shadow-green-950/20"
                                : "text-slate-300 hover:bg-white/[0.07] hover:text-white"
                            }
            `}
                    >
                        {/* ACTIVE INDICATOR */}

                        {active && (
                            <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-white" />
                        )}

                        {/* ICON */}

                        <span
                            className={`
                flex items-center justify-center
                w-9 h-9 rounded-lg shrink-0
                text-xl transition-all
                ${active
                                    ? "bg-white/15 text-white"
                                    : "bg-white/[0.05] text-slate-400 group-hover:bg-green-500/10 group-hover:text-green-400"
                                }
              `}
                        >
                            {item.icon}
                        </span>

                        {/* TEXT */}

                        <span className="flex-1 min-w-0">
                            <span className="block text-[13px] font-bold truncate">
                                {item.name}
                            </span>

                            {item.description && !compact && (
                                <span
                                    className={`block text-[10px] mt-0.5 truncate ${active ? "text-green-50" : "text-slate-500"
                                        }`}
                                >
                                    {item.description}
                                </span>
                            )}
                        </span>

                        {/* BADGE */}

                        {item.badge > 0 && (
                            <span className="min-w-6 h-6 px-1.5 flex items-center justify-center rounded-full bg-red-500 text-white text-[11px] font-extrabold shadow-md">
                                {item.badge > 99 ? "99+" : item.badge}
                            </span>
                        )}

                        {/* ACTIVE ARROW */}

                        {active && (
                            <span className="text-white text-lg">
                                ›
                            </span>
                        )}
                    </Link>
                );
            })}
        </nav>
    );

    // SECTION TITLE

    const SectionTitle = ({ children, right }) => (
        <div className="flex items-center justify-between px-3 mb-3 mt-8">
            <p className="text-[10px] font-extrabold tracking-[2px] uppercase text-slate-500">
                {children}
            </p>

            {right && (
                <span className="text-[10px] text-slate-500">
                    {right}
                </span>
            )}
        </div>
    );

    return (
        <>
            {/* MOBILE OVERLAY */}

            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/60 backdrop-blur-[3px] z-40 lg:hidden"
                />
            )}

            {/* SIDEBAR */}

            <aside
                className={`
          fixed lg:sticky top-0 left-0 z-50
          h-screen w-[290px] max-w-[85vw]
          shrink-0 overflow-y-auto overflow-x-hidden
          bg-[#101c18] text-white
          border-r border-white/[0.06]
          shadow-2xl lg:shadow-none
          transition-transform duration-300 ease-in-out
          ${open
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                    }
        `}
            >
                <div className="min-h-full flex flex-col p-4">

                    {/* BRAND HEADER */}

                    <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
                        <Link
                            href="/admin/dashboard"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 min-w-0"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center shadow-lg shadow-green-900/40 shrink-0">
                                <span className="text-3xl font-black text-white">
                                    +
                                </span>
                            </div>

                            <div className="min-w-0">
                                <h2 className="text-[17px] font-extrabold tracking-tight truncate">
                                    {s.storeName}
                                </h2>

                                <div className="flex flex-wrap items-center gap-2 mt-1">
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />

                                        <p className="text-[10px] font-bold text-green-400 tracking-wider">
                                            PHARMACY ADMIN
                                        </p>
                                    </div>

                                    <span className="text-[10px] text-white/30">•</span>

                                    <span className="text-[10px] font-bold text-gray-400">
                                      {VER || ""}
                                    </span>
                                </div>
                            </div>
                        </Link>

                        <button
                            type="button"
                            onClick={() => setOpen(false)}
                            aria-label="Close sidebar"
                            className="lg:hidden w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white text-lg"
                        >
                            ✕
                        </button>
                    </div>

                    {/* OWNER PROFILE */}

                    <Link
                        href="/admin/profile"
                        onClick={() => setOpen(false)}
                        className="relative flex items-center gap-3 mt-5 p-3 rounded-2xl bg-gradient-to-r from-green-900/50 to-white/[0.04] border border-green-500/20 hover:border-green-400/40 transition"
                    >
                        <div className="relative shrink-0">
                            <img
                                src={s.pharmacist.photo}
                                alt={s.owner.name}
                                className="w-12 h-12 rounded-xl object-cover border-2 border-green-500/50"
                            />

                            <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-400 border-2 border-[#14251e] rounded-full" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-extrabold truncate text-white">
                                {s.owner.name}
                            </p>

                            <p className="text-[11px] text-green-400 font-semibold mt-1">
                                ● Online · Store Owner
                            </p>

                            <p className="text-[10px] text-slate-500 mt-0.5">
                                Administrator
                            </p>
                        </div>

                        <span className="text-slate-500 text-xl">
                            ›
                        </span>
                    </Link>

                    {/* DASHBOARD MENU */}

                    <SectionTitle right="MAIN">
                        Workspace
                    </SectionTitle>

                    <MenuList items={menu} />

                    {/* ACCOUNT */}

                    <SectionTitle>
                        Account
                    </SectionTitle>

                    <MenuList items={accountMenu} />

                    {/* PUBLIC WEBSITE ACCORDION */}

                    <div className="mt-7">
                        <button
                            type="button"
                            onClick={() => setPublicOpen(!publicOpen)}
                            aria-expanded={publicOpen}
                            className={`
                w-full flex items-center gap-3 px-3 py-3
                rounded-xl transition-all
                ${publicOpen
                                    ? "bg-green-500/10 text-green-400"
                                    : "text-slate-300 hover:bg-white/[0.06]"
                                }
              `}
                        >
                            <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/[0.06] text-xl">
                                ◎
                            </span>

                            <span className="flex-1 text-left">
                                <span className="block text-[13px] font-bold">
                                    Public Website
                                </span>

                                <span className="block text-[10px] text-slate-500 mt-0.5">
                                    Manage your website
                                </span>
                            </span>

                            <span className="text-[10px] bg-white/10 px-2 py-1 rounded-md">
                                {websiteMenu.length}
                            </span>

                            <span
                                className={`transition-transform duration-300 ${publicOpen ? "rotate-180" : ""
                                    }`}
                            >
                                ▾
                            </span>
                        </button>

                        {publicOpen && (
                            <div className="ml-5 mt-2 pl-3 border-l border-green-500/30 animate-in fade-in slide-in-from-top-1 duration-200">
                                <MenuList
                                    items={websiteMenu}
                                    compact
                                />
                            </div>
                        )}
                    </div>

                    {/* LICENCE CARD */}

                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#174d36] to-[#102d22] border border-green-500/20 p-4 mt-8">
                        <div className="absolute -right-7 -top-7 w-24 h-24 bg-green-400/10 rounded-full blur-xl" />

                        <div className="relative">
                            <div className="flex items-center justify-between">
                                <p className="text-[10px] font-extrabold text-green-200 tracking-widest">
                                    DRUG LICENCE
                                </p>

                                <span className="text-lg">▤</span>
                            </div>

                            <div className="mt-4 space-y-3">
                                <div>
                                    <p className="text-[10px] text-green-200/60">
                                        FORM 20
                                    </p>

                                    <p className="text-xs font-bold text-white mt-1 break-all">
                                        {s.licence.form20}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-[10px] text-green-200/60">
                                        FORM 21
                                    </p>

                                    <p className="text-xs font-bold text-white mt-1 break-all">
                                        {s.licence.form21}
                                    </p>
                                </div>
                            </div>

                            <div className="border-t border-white/10 mt-4 pt-3 flex items-center justify-between gap-2">
                                <span className="text-[10px] text-green-100">
                                    Valid Till
                                </span>

                                <span className="text-[10px] bg-green-400/15 text-green-300 px-2.5 py-1 rounded-full font-bold">
                                    {s.licence.validTill}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* LOGOUT */}

                    <div className="mt-auto pt-7">
                        <button
                            type="button"
                            onClick={handleLogout}
                            disabled={loggingOut}
                            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
                        >
                            <span className="w-9 h-9 flex items-center justify-center rounded-lg bg-red-500/10 group-hover:bg-white/15 text-xl">
                                ⇥
                            </span>

                            <span className="flex-1 text-left text-sm font-extrabold">
                                {loggingOut ? "Logging out..." : "Logout"}
                            </span>

                            <span className="text-lg">›</span>
                        </button>

                        {/* FOOTER STATUS */}

                        <div className="flex items-center justify-between mt-5 px-2 pb-2">
                            <div>
                                <p className="text-[10px] text-slate-500">
                                    Store Timing
                                </p>

                                <p className="text-[11px] text-slate-300 font-semibold mt-1">
                                    {s.timing}
                                </p>
                            </div>

                            <div className="text-right">
                                <div className="flex items-center justify-end gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />

                                    <span className="text-[10px] text-green-400 font-bold">
                                        SYSTEM ONLINE
                                    </span>
                                </div>

                                <p className="text-[10px] text-slate-600 mt-1">
                                    Pharmacy Admin
                                </p>
                            </div>
                        </div>

                    </div>

                </div>
            </aside>
        </>
    );
}
