"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData, medicines as dummyMedicines, pharmacists } from "../../../lib/data";

export default function page() {
  const s = storeData;
  const [tab, setTab] = useState("dashboard");
  const [list, setList] = useState(dummyMedicines);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", brand: "", company: "", category: "Fever", stock: true });

  const inStock = list.filter((m) => m.stock).length;
  const outStock = list.length - inStock;

  const toggleStock = (index) => {
    setList(list.map((m, i) => (i === index ? { ...m, stock: !m.stock } : m)));
  };

  const deleteMedicine = (index) => {
    if (confirm("Ye dawai delete kar dein?")) {
      setList(list.filter((_, i) => i !== index));
    }
  };

  const addMedicine = (e) => {
    e.preventDefault();
    setList([{ ...form }, ...list]);
    setForm({ name: "", brand: "", company: "", category: "Fever", stock: true });
    setTab("stock");
    alert("Dawai add ho gayi");
  };

  const filtered = list
    .map((m, index) => ({ ...m, index }))
    .filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.brand.toLowerCase().includes(search.toLowerCase())
    );

  const menu = [
    { id: "dashboard", name: "Dashboard", icon: "📊" },
    { id: "stock", name: "Medicine Stock", icon: "💊" },
    { id: "add", name: "Dawai Add Karein", icon: "➕" },
    { id: "store", name: "Store Jankari", icon: "🏪" },
  ];

  return (
    <div>
      {/* Upar Heading + Tab */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">
            {tab === "dashboard" && "Dashboard"}
            {tab === "stock" && "Medicine Stock"}
            {tab === "add" && "Nayi Dawai Add Karein"}
            {tab === "store" && "Store Jankari"}
          </h1>
          <p className="text-gray-500">Namaste {s.owner.name} | Stock Updated: {s.stockUpdated}</p>
        </div>
        <button onClick={() => setTab("add")} className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold h-fit">
          + Dawai Add Karein
        </button>
      </div>

      {/* Tab Button */}
      <div className="flex gap-2 mt-6 overflow-x-auto pb-1">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={tab === item.id
              ? "bg-green-600 text-white px-4 py-2.5 rounded-full font-bold shrink-0"
              : "bg-white px-4 py-2.5 rounded-full font-semibold shrink-0 shadow-sm"}
          >
            {item.icon} {item.name}
          </button>
        ))}
      </div>

      {/* DASHBOARD */}
      {tab === "dashboard" && (
        <>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
            {[
              ["💊", list.length, "Total Dawai", "text-gray-900"],
              ["✓", inStock, "In Stock", "text-green-700"],
              ["✕", outStock, "Out of Stock", "text-red-600"],
              ["👨‍⚕️", pharmacists.length, "Pharmacist", "text-gray-900"],
            ].map(([icon, num, label, color]) => (
              <div key={label} className="bg-white rounded-3xl shadow-sm p-5">
                <p className="text-3xl">{icon}</p>
                <p className={"text-3xl font-extrabold mt-2 " + color}>{num}</p>
                <p className="text-gray-500 font-medium text-sm">{label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-5 mt-5">
            <div className="bg-white rounded-3xl shadow-sm p-6">
              <h3 className="font-extrabold text-lg">⚠️ Out of Stock Dawai</h3>
              <p className="text-gray-500 text-sm">Inko jaldi mangwana hai</p>
              <div className="mt-4 space-y-2">
                {outStock === 0 && <p className="text-green-700 font-semibold">Sab dawai stock me hai ✓</p>}
                {list.map((m, i) => !m.stock && (
                  <div key={i} className="flex justify-between items-center gap-3 bg-red-50 rounded-xl px-4 py-3">
                    <div>
                      <b>{m.name}</b>
                      <p className="text-sm text-gray-500">{m.brand} | {m.company}</p>
                    </div>
                    <button onClick={() => toggleStock(i)} className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-bold shrink-0">
                      In Stock Karo
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-green-700 text-white rounded-3xl shadow-sm p-6">
              <h3 className="font-extrabold text-lg">Store Status</h3>
              <div className="mt-4 space-y-3 text-sm">
                <p>🏪 <b>{s.storeName}</b>, {s.city}</p>
                <p>📄 Licence: {s.licence.form20} / {s.licence.form21}</p>
                <p>👨‍⚕️ Pharmacist: {s.pharmacist.name} ({s.pharmacist.registrationNo})</p>
                <p>🕐 Timing: {s.timing}</p>
                <p>📞 {s.mobile}</p>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-5">
                <Link href="/stock" className="bg-white text-green-800 text-center py-3 rounded-xl font-extrabold">Stock Page</Link>
                <Link href="/licence" className="border border-white text-center py-3 rounded-xl font-bold">Licence Page</Link>
              </div>
            </div>
          </div>
        </>
      )}

      {/* STOCK LIST */}
      {tab === "stock" && (
        <div className="bg-white rounded-3xl shadow-sm p-4 sm:p-6 mt-6">
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Dawai search karein..."
            className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500" />
          <div className="mt-2 divide-y">
            {filtered.map((m) => (
              <div key={m.index} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-extrabold">{m.name}</p>
                  <p className="text-sm text-gray-500">{m.brand} | {m.company} | {m.category}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => toggleStock(m.index)}
                    className={m.stock
                      ? "bg-green-100 text-green-800 px-4 py-2 rounded-full font-extrabold text-sm"
                      : "bg-red-100 text-red-700 px-4 py-2 rounded-full font-extrabold text-sm"}>
                    {m.stock ? "✓ In Stock" : "✕ Out of Stock"}
                  </button>
                  <button onClick={() => deleteMedicine(m.index)} className="bg-gray-100 px-3 py-2 rounded-full">🗑️</button>
                </div>
              </div>
            ))}
            {filtered.length === 0 && <p className="text-center text-gray-500 py-8">Dawai nahi mili</p>}
          </div>
          <p className="text-sm text-gray-500 mt-4">In Stock / Out of Stock par click karne se badal jayega.</p>
        </div>
      )}

      {/* ADD MEDICINE */}
      {tab === "add" && (
        <form onSubmit={addMedicine} className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-6 max-w-2xl">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">Dawai Ka Naam *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jaise: Paracetamol 650mg"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
            </div>
            <div>
              <label className="font-semibold text-sm">Brand *</label>
              <input required value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })}
                placeholder="Jaise: Calpol"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
            </div>
            <div>
              <label className="font-semibold text-sm">Company *</label>
              <input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Jaise: 【entity-GSK¦canonical_name=GSK】"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
            </div>
            <div>
              <label className="font-semibold text-sm">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500">
                {["Fever", "Antibiotic", "Allergy", "Acidity", "Diabetes", "BP", "Pain Relief", "Vitamin", "Cough", "Other"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-sm">Stock Hai?</label>
              <select value={form.stock ? "yes" : "no"} onChange={(e) => setForm({ ...form, stock: e.target.value === "yes" })}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500">
                <option value="yes">✓ In Stock</option>
                <option value="no">✕ Out of Stock</option>
              </select>
            </div>
          </div>
          <button className="w-full bg-green-600 text-white py-4 rounded-xl font-extrabold mt-6">
            Dawai Add Karein
          </button>
        </form>
      )}

      {/* STORE JANKARI */}
      {tab === "store" && (
        <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-6 max-w-3xl">
          {[
            ["Store Name", s.storeName],
            ["Owner", s.owner.name],
            ["Mobile", s.mobile],
            ["Email", s.email],
            ["Address", s.address],
            ["Timing", s.timing],
            ["Form 20", s.licence.form20],
            ["Form 21", s.licence.form21],
            ["Licence Valid Till", s.licence.validTill],
            ["Pharmacist", s.pharmacist.name + ", " + s.pharmacist.qualification],
            ["Pharmacist Reg. No.", s.pharmacist.registrationNo],
            ["GSTIN", s.licence.gstin],
          ].map(([label, value]) => (
            <div key={label} className="grid sm:grid-cols-2 gap-1 py-3 border-b">
              <p className="text-gray-500 font-medium">{label}</p>
              <p className="font-bold break-words">{value}</p>
            </div>
          ))}
          <p className="text-sm text-gray-500 mt-5">
            Ye jankari abhi <b>lib/data.js</b> dummy data se aa rahi hai. Real me yaha edit karke save hoga.
          </p>
        </div>
      )}
    </div>
  );
}