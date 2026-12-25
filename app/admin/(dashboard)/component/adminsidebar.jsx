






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











"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Swal from "sweetalert2";
import { storeData, enquiries } from "../../../lib/data";

export default function AdminSidebar({ open, setOpen }) {
    const pathname = usePathname();
    const s = storeData;

    const [publicOpen, setPublicOpen] = useState(true);
    const [loggingOut, setLoggingOut] = useState(false);

    const newEnquiry = enquiries.filter((e) => e.status === "New").length;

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

    const menu = [
        { name: "Dashboard", href: "/admin/dashboard", icon: "📊" },
        { name: "Enquiries", href: "/admin/enquiries", icon: "📩", badge: newEnquiry },
        { name: "Medicines", href: "/admin/medicines", icon: "💊" },
        { name: "Stock History", href: "/admin/stock-history", icon: "📋" },
        { name: "Licence", href: "/admin/licence", icon: "📄" },
        { name: "Pharmacist", href: "/admin/pharmacist", icon: "👨‍⚕️" },
        { name: "QR Code", href: "/admin/qr-code", icon: "🔳" },
    ];

    const accountMenu = [
        { name: "Meri Profile", href: "/admin/profile", icon: "👤" },
        { name: "Settings", href: "/admin/settings", icon: "⚙️" },
    ];

    const websiteMenu = [
        { name: "Website Home", href: "/", icon: "🏠" },
        { name: "Stock Page", href: "/stock", icon: "📦" },
        { name: "Licence Page", href: "/licence", icon: "📄" },
        { name: "Pharmacist Page", href: "/pharmacist", icon: "👨‍⚕️" },
        { name: "Contact Page", href: "/contact", icon: "📞" },
    ];

    const isActive = (href) => {
        if (href === "/admin" || href === "/") return pathname === href;
        return pathname === href || pathname.startsWith(href + "/");
    };

    const linkClass = (href) =>
        isActive(href)
            ? "flex items-center gap-3 bg-green-600 text-white px-4 py-3 rounded-xl font-extrabold shadow-lg shadow-green-600/20"
            : "flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-gray-300 hover:bg-white/10 hover:text-white";

    const MenuList = ({ items }) => (
        <nav className="space-y-1.5">
            {items.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={linkClass(item.href)}
                >
                    <span className="text-lg shrink-0">{item.icon}</span>

                    <span className="flex-1 truncate">{item.name}</span>

                    {item.badge > 0 && (
                        <span className="bg-red-600 text-white text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0">
                            {item.badge}
                        </span>
                    )}

                    {isActive(item.href) && (
                        <span className="shrink-0">›</span>
                    )}
                </Link>
            ))}
        </nav>
    );

    return (
        <>
            {/* Mobile overlay */}
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/60 z-40 lg:hidden"
                />
            )}

            <aside
                className={
                    "fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-gray-950 text-white shrink-0 overflow-y-auto transition-transform duration-300 " +
                    (open
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0")
                }
            >
                <div className="p-5">

                    {/* Logo */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-11 h-11 rounded-xl bg-green-600 grid place-items-center text-2xl font-bold shrink-0">
                                +
                            </div>

                            <div className="min-w-0">
                                <p className="font-extrabold leading-5 truncate">
                                    {s.storeName}
                                </p>
                                <p className="text-xs text-green-400">Admin Panel</p>
                            </div>
                        </div>

                        <button
                            onClick={() => setOpen(false)}
                            className="lg:hidden text-2xl px-2"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Owner */}
                    <Link
                        href="/admin/profile"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-2xl p-3 mt-6"
                    >
                        <img
                            src={s.pharmacist.photo}
                            alt={s.owner.name}
                            className="w-11 h-11 rounded-full object-cover shrink-0"
                        />

                        <div className="min-w-0 flex-1">
                            <p className="font-bold truncate">{s.owner.name}</p>
                            <p className="text-xs text-green-400">● Online | Owner</p>
                        </div>

                        <span className="text-gray-400 shrink-0">›</span>
                    </Link>

                    {/* Admin Menu */}
                    <p className="text-xs font-bold text-gray-500 tracking-wider mt-7 mb-2">
                        ADMIN MENU
                    </p>

                    <MenuList items={menu} />

                    {/* Account Menu */}
                    <p className="text-xs font-bold text-gray-500 tracking-wider mt-7 mb-2">
                        MERA ACCOUNT
                    </p>

                    <MenuList items={accountMenu} />

                    {/* Public Page */}
                    <button
                        onClick={() => setPublicOpen(!publicOpen)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-200 hover:bg-white/10 mt-7"
                    >
                        <span className="text-lg shrink-0">🌐</span>

                        <span className="flex-1 text-left truncate">
                            Public Page
                        </span>

                        <span className="bg-white/10 text-xs font-extrabold px-2 py-0.5 rounded-full shrink-0">
                            {websiteMenu.length}
                        </span>

                        <span
                            className={
                                "shrink-0 transition-transform duration-300 " +
                                (publicOpen ? "rotate-180" : "")
                            }
                        >
                            ▾
                        </span>
                    </button>

                    {publicOpen && (
                        <div className="ml-4 pl-3 border-l border-white/15 mt-1.5">
                            <MenuList items={websiteMenu} />
                        </div>
                    )}

                    {/* Licence Box */}
                    <div className="bg-white/10 rounded-2xl p-4 mt-7 text-sm">
                        <p className="text-gray-300">Drug Licence No.</p>

                        <p className="font-bold mt-1">
                            Form 20: {s.licence.form20}
                        </p>

                        <p className="font-bold">
                            Form 21: {s.licence.form21}
                        </p>

                        <span className="inline-block bg-green-600 text-xs font-bold px-3 py-1 rounded-full mt-3">
                            ✓ Valid Till {s.licence.validTill}
                        </span>
                    </div>

                    {/* Logout Button */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={loggingOut}
                        className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-60 disabled:cursor-not-allowed py-3 rounded-xl font-extrabold mt-5 transition-colors"
                    >
                        {loggingOut ? "Logging out..." : "Logout"}
                    </button>

                    <p className="text-center text-xs text-gray-500 mt-3">
                        {s.timing}
                    </p>

                </div>
            </aside>
        </>
    );
}