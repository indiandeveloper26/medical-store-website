"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData } from "../../lib/data";
import AdminSidebar from "./component/adminsidebar";


export default function AdminLayout({ children }) {
  const [open, setOpen] = useState(false);
  const s = storeData;

  return (
    <div className="min-h-screen bg-gray-100 lg:flex">
      <AdminSidebar open={open} setOpen={setOpen} />

      <div className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="bg-white sticky top-0 z-30 shadow-sm">
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={() => setOpen(true)}
                className="lg:hidden w-10 h-10 grid place-items-center rounded-xl border text-2xl shrink-0"
                aria-label="Menu kholo"
              >
                ☰
              </button>
              <div className="min-w-0">
                <p className="font-extrabold leading-5 truncate">Admin Dashboard</p>
                <p className="text-xs text-gray-500 truncate">
                  {s.storeName}, {s.city} | Stock: {s.stockUpdated}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link href="/admin/add" className="hidden sm:block bg-green-600 text-white px-4 py-2 rounded-full font-bold text-sm">
                + Dawai Add
              </Link>
              <Link href="/" className="bg-gray-100 px-4 py-2 rounded-full font-bold text-sm">
                Website
              </Link>
              <img src={s.pharmacist.photo} alt="Owner" className="w-10 h-10 rounded-full object-cover" />
            </div>
          </div>
        </header>

        {/* Page */}
        <main className="p-4 sm:p-6 lg:p-8">{children}</main>

        <footer className="px-4 sm:px-6 pb-6 text-center text-sm text-gray-500">
          {s.storeName} Admin | Licence: {s.licence.form20} | Stock har hafte update karein
        </footer>
      </div>
    </div>
  );
}