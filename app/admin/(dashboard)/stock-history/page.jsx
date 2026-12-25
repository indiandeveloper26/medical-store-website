"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData, stockHistory as dummyHistory } from "../../../lib/data";

export default function page() {
  const s = storeData;
  const [list, setList] = useState(dummyHistory);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const deleteHistory = (id) => {
    if (confirm("Ye history delete kar dein?")) {
      setList(list.filter((item) => item.id !== id));
    }
  };

  const clearHistory = () => {
    if (confirm("Saari stock history saaf kar dein?")) {
      setList([]);
    }
  };

  const filtered = list.filter((item) => {
    const matchFilter = filter === "All" || item.action === filter;
    const matchSearch =
      item.medicine.toLowerCase().includes(search.toLowerCase()) ||
      item.brand.toLowerCase().includes(search.toLowerCase()) ||
      item.by.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const actionStyle = (action) => {
    if (action === "In Stock") return ["✓", "bg-green-100 text-green-800"];
    if (action === "Out of Stock") return ["✕", "bg-red-100 text-red-700"];
    if (action === "Add") return ["➕", "bg-blue-100 text-blue-800"];
    if (action === "Update") return ["✏️", "bg-yellow-100 text-yellow-800"];
    return ["🗑️", "bg-gray-200 text-gray-700"];
  };

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Stock History</h1>
          <p className="text-gray-500">
            {s.storeName} | Kab stock aaya, kab khatm hua
          </p>
        </div>
        <div className="flex gap-2 h-fit">
          <Link href="/admin/medicines" className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold">
            Medicines
          </Link>
          <button onClick={clearHistory} className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm">
            History Saaf Karo
          </button>
        </div>
      </div>

      {/* Ginti */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        {[
          ["📋", list.length, "Total History", "text-gray-900"],
          ["✓", list.filter((i) => i.action === "In Stock").length, "Stock Aaya", "text-green-700"],
          ["✕", list.filter((i) => i.action === "Out of Stock").length, "Stock Khatm", "text-red-600"],
          ["➕", list.filter((i) => i.action === "Add").length, "Nayi Dawai Add", "text-blue-700"],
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
          placeholder="🔍 Dawai, brand ya kisne kiya search karein..."
          className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500"
        />
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {["All", "In Stock", "Out of Stock", "Add", "Update", "Delete"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={
                filter === f
                  ? "bg-green-600 text-white px-4 py-2.5 rounded-full font-bold shrink-0"
                  : "bg-gray-100 px-4 py-2.5 rounded-full font-semibold shrink-0"
              }
            >
              {f} ({f === "All" ? list.length : list.filter((i) => i.action === f).length})
            </button>
          ))}
        </div>
      </div>

      {/* History List */}
      <p className="text-gray-500 font-medium mt-6">{filtered.length} history dikh rahi hai</p>

      <div className="bg-white rounded-3xl shadow-sm mt-3 overflow-hidden">
        {filtered.map((item, index) => {
          const [icon, badgeClass] = actionStyle(item.action);
          return (
            <div
              key={item.id}
              className={"p-4 sm:p-5 flex gap-4 " + (index !== filtered.length - 1 ? "border-b" : "")}
            >
              <div className="flex flex-col items-center shrink-0">
                <div className={"w-11 h-11 rounded-full grid place-items-center font-extrabold " + badgeClass}>
                  {icon}
                </div>
                {index !== filtered.length - 1 && <div className="w-0.5 flex-1 bg-gray-200 mt-2" />}
              </div>

              <div className="flex-1 min-w-0 pb-2">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-extrabold truncate">
                      {item.medicine} <span className="text-gray-500 font-semibold">({item.brand})</span>
                    </p>
                    <p className="text-sm text-gray-600 mt-0.5">{item.note}</p>
                  </div>
                  <span className={"h-fit px-3 py-1 rounded-full text-xs font-extrabold shrink-0 " + badgeClass}>
                    {item.action}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <span className="bg-gray-100 text-xs font-bold px-3 py-1 rounded-full">
                    Quantity: {item.quantity}
                  </span>
                  <span className="bg-gray-100 text-xs font-semibold px-3 py-1 rounded-full">
                    👤 {item.by}
                  </span>
                  <span className="bg-gray-100 text-xs font-semibold px-3 py-1 rounded-full">
                    🕐 {item.date}
                  </span>
                  <button
                    onClick={() => deleteHistory(item.id)}
                    className="ml-auto bg-gray-100 w-8 h-8 rounded-full shrink-0"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="p-10 text-center">
            <p className="text-5xl">📋</p>
            <h3 className="font-extrabold text-xl mt-3">History nahi mili</h3>
            <p className="text-gray-500 mt-1">Search ya filter badal ke dekho.</p>
          </div>
        )}
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Abhi dummy hai. Real me jab Medicines page se stock badloge,
        to history apne aap yaha jud jayegi, kisne aur kab kiya ke sath.
      </div>
    </div>
  );
}