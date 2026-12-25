"use client";
import { useState } from "react";
import { storeData, enquiries as dummyEnquiries } from "../../../lib/data";

export default function page() {
  const s = storeData;
  const [list, setList] = useState(dummyEnquiries);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const changeStatus = (id, status) => {
    setList(list.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const deleteEnquiry = (id) => {
    if (confirm("Ye enquiry delete kar dein?")) {
      setList(list.filter((e) => e.id !== id));
    }
  };

  const filtered = list.filter((e) => {
    const matchFilter = filter === "All" || e.status === filter;
    const matchSearch =
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.mobile.includes(search) ||
      e.medicine.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Customer Enquiries</h1>
          <p className="text-gray-500">
            {s.storeName} | Website, WhatsApp aur Call se aayi enquiry
          </p>
        </div>
        <span className="bg-red-600 text-white px-5 py-3 rounded-xl font-extrabold h-fit text-center">
          {list.filter((e) => e.status === "New").length} New Enquiry
        </span>
      </div>

      {/* Ginti */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        {[
          ["📩", list.length, "Total Enquiry", "text-gray-900"],
          ["🆕", list.filter((e) => e.status === "New").length, "New", "text-red-600"],
          ["💬", list.filter((e) => e.status === "Replied").length, "Jawab Diya", "text-yellow-600"],
          ["✓", list.filter((e) => e.status === "Done").length, "Done", "text-green-700"],
        ].map(([icon, num, label, color]) => (
          <div key={label} className="bg-white rounded-3xl shadow-sm p-5">
            <p className="text-3xl">{icon}</p>
            <p className={"text-3xl font-extrabold mt-2 " + color}>{num}</p>
            <p className="text-gray-500 font-medium text-sm">{label}</p>
          </div>
        ))}
      </div>

      {/* Search + Filter */}
      <div className="bg-white rounded-3xl shadow-sm p-4 mt-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Naam, mobile ya dawai search karein..."
          className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500"
        />
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {["All", "New", "Replied", "Done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={
                filter === f
                  ? "bg-green-600 text-white px-5 py-2.5 rounded-full font-bold shrink-0"
                  : "bg-gray-100 px-5 py-2.5 rounded-full font-semibold shrink-0"
              }
            >
              {f} ({f === "All" ? list.length : list.filter((e) => e.status === f).length})
            </button>
          ))}
        </div>
      </div>

      {/* Enquiry List */}
      <p className="text-gray-500 font-medium mt-6">{filtered.length} enquiry dikh rahi hai</p>

      <div className="grid lg:grid-cols-2 gap-4 mt-3">
        {filtered.map((e) => (
          <div key={e.id} className="bg-white rounded-3xl shadow-sm p-5">
            <div className="flex justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-full bg-green-100 text-green-800 grid place-items-center font-extrabold text-lg shrink-0">
                  {e.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="font-extrabold truncate">{e.name}</p>
                  <p className="text-sm text-gray-500">📞 {e.mobile}</p>
                </div>
              </div>
              <span
                className={
                  e.status === "New"
                    ? "h-fit bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-extrabold shrink-0"
                    : e.status === "Replied"
                    ? "h-fit bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-extrabold shrink-0"
                    : "h-fit bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-extrabold shrink-0"
                }
              >
                {e.status}
              </span>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 mt-4">
              <p className="font-bold">💊 {e.medicine}</p>
              <p className="text-gray-600 text-sm mt-1">{e.message}</p>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              <span className="bg-gray-100 text-xs font-semibold px-3 py-1 rounded-full">🕐 {e.date}</span>
              <span className="bg-green-50 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                Source: {e.source}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <a
                href={"tel:+91" + e.mobile}
                className="bg-green-600 text-white text-center py-2.5 rounded-xl font-bold text-sm"
              >
                📞 Call Karein
              </a>
              <a
                href={
                  "https://wa.me/91" +
                  e.mobile +
                  "?text=" +
                  encodeURIComponent(
                    "Namaste " + e.name + " ji, " + s.storeName + " se bol rahe hain. Aapki dawai " + e.medicine + " ke baare me..."
                  )
                }
                target="_blank"
                className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
              >
                💬 WhatsApp Jawab
              </a>
            </div>

            <div className="flex gap-2 mt-2">
              <button
                onClick={() => changeStatus(e.id, "New")}
                className="flex-1 bg-gray-100 py-2 rounded-xl text-sm font-semibold"
              >
                New
              </button>
              <button
                onClick={() => changeStatus(e.id, "Replied")}
                className="flex-1 bg-gray-100 py-2 rounded-xl text-sm font-semibold"
              >
                Jawab Diya
              </button>
              <button
                onClick={() => changeStatus(e.id, "Done")}
                className="flex-1 bg-gray-100 py-2 rounded-xl text-sm font-semibold"
              >
                Done
              </button>
              <button onClick={() => deleteEnquiry(e.id)} className="bg-gray-100 px-4 py-2 rounded-xl">
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm mt-4">
          <p className="text-5xl">📩</p>
          <h3 className="font-extrabold text-xl mt-3">Enquiry nahi mili</h3>
          <p className="text-gray-500 mt-1">Search ya filter badal ke dekho.</p>
        </div>
      )}
    </div>
  );
}