"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { storeData } from "../../lib/data";


export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const menu = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Stock", href: "/stock" },
    { name: "Licence", href: "/licence" },
    { name: "Pharmacist", href: "/pharmacist" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname === href;
  };

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      {/* Top Patti */}
      <div className="bg-green-700 text-white text- sm:text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex justify-between gap-2">
          <p className="truncate">📍 {storeData.city}, UP | {storeData.timing}</p>
          <p className="font-semibold shrink-0">Lic: {storeData.licence.form20}</p>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 min-w-0">
          <div className="w-11 h-11 shrink-0 rounded-xl bg-green-600 text-white grid place-items-center text-2xl font-bold">
            +
          </div>
          <div className="min-w-0">
            <h1 className="font-extrabold text-base sm:text-lg leading-5 truncate">
              {storeData.storeName}
            </h1>
            <p className="text-xs text-green-700 font-medium truncate">
              {storeData.tagline}
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-1 font-medium">
          {menu.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={
                isActive(item.href)
                  ? "bg-green-600 text-white px-4 py-2 rounded-full"
                  : "px-4 py-2 rounded-full hover:bg-green-50 hover:text-green-700"
              }
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={"https://wa.me/" + storeData.whatsapp}
            className="hidden sm:block bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold"
          >
            WhatsApp
          </a>
          <a
            href={"tel:" + storeData.mobile}
            className="bg-green-600 text-white px-3 sm:px-4 py-2 rounded-full font-semibold text-sm sm:text-base"
          >
            📞 <span className="hidden xs:inline">Call Now</span>
            <span className="sm:hidden">Call</span>
          </a>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden w-10 h-10 grid place-items-center rounded-xl border text-2xl"
            aria-label="Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Menu */}
      {open && (
        <nav className="lg:hidden border-t bg-white px-4 py-3">
          <div className="grid grid-cols-2 gap-2">
            {menu.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={
                  isActive(item.href)
                    ? "bg-green-600 text-white text-center px-4 py-3 rounded-xl font-bold"
                    : "bg-gray-50 text-center px-4 py-3 rounded-xl font-semibold"
                }
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="bg-green-50 rounded-2xl p-4 mt-3 text-sm">
            <p><b>Licence:</b> {storeData.licence.form20} / {storeData.licence.form21}</p>
            <p className="mt-1"><b>Timing:</b> {storeData.timing}</p>
            <p className="mt-1"><b>Address:</b> {storeData.address}</p>
          </div>
        </nav>
      )}
    </header>
  );
}