"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData, medicines as dummyMedicines } from "../../../lib/data";

const emptyForm = {
  name: "",
  brand: "",
  company: "",
  category: "Fever",
  stock: true,
};

export default function page() {
  const s = storeData;
  const [list, setList] = useState(
    dummyMedicines.map((m, i) => ({ ...m, id: i + 1 }))
  );
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(list.map((m) => m.category))];
  const inStock = list.filter((m) => m.stock).length;
  const outStock = list.length - inStock;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setList(list.map((m) => (m.id === editId ? { ...form, id: editId } : m)));
      alert("Dawai update ho gayi");
    } else {
      setList([{ ...form, id: Date.now() }, ...list]);
      alert("Nayi dawai add ho gayi");
    }
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (confirm("Ye dawai delete kar dein?")) {
      setList(list.filter((m) => m.id !== id));
    }
  };

  const toggleStock = (id) => {
    setList(list.map((m) => (m.id === id ? { ...m, stock: !m.stock } : m)));
  };

  const cancelForm = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const filtered = list.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.brand.toLowerCase().includes(search.toLowerCase()) ||
      m.company.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || m.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Medicines Manage Karein</h1>
          <p className="text-gray-500">
            {s.storeName} | Stock Updated: {s.stockUpdated}
          </p>
        </div>
        <div className="flex gap-2 h-fit">
          <Link href="/stock" className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm">
            Website Par Dekhein
          </Link>
          <button
            onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }}
            className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold"
          >
            + Dawai Add Karein
          </button>
        </div>
      </div>

      {/* Ginti */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          ["💊", list.length, "Total Dawai", "text-gray-900"],
          ["✓", inStock, "In Stock", "text-green-700"],
          ["✕", outStock, "Out of Stock", "text-red-600"],
        ].map(([icon, num, label, color]) => (
          <div key={label} className="bg-white rounded-3xl shadow-sm p-5">
            <p className="text-3xl">{icon}</p>
            <p className={"text-3xl font-extrabold mt-2 " + color}>{num}</p>
            <p className="text-gray-500 font-medium text-sm">{label}</p>
          </div>
        ))}
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-6">
          <h2 className="text-2xl font-extrabold">
            {editId ? "Dawai Update Karein" : "Nayi Dawai Add Karein"}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Ye dawai website ke Stock page par dikhegi.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">Dawai Ka Naam *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jaise: Paracetamol 650mg"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Brand *</label>
              <input
                required
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                placeholder="Jaise: Calpol"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Company *</label>
              <input
                required
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Jaise: 【entity-GSK¦canonical_name=GSK】"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Category</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                {["Fever", "Antibiotic", "Allergy", "Acidity", "Diabetes", "BP", "Pain Relief", "Vitamin", "Cough", "Other"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-sm">Stock Hai?</label>
              <select
                value={form.stock ? "yes" : "no"}
                onChange={(e) => setForm({ ...form, stock: e.target.value === "yes" })}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                <option value="yes">✓ In Stock</option>
                <option value="no">✕ Out of Stock</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold">
              {editId ? "Update Karein" : "Dawai Add Karein"}
            </button>
            <button type="button" onClick={cancelForm} className="bg-gray-100 px-8 py-4 rounded-xl font-bold">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search + Category */}
      <div className="bg-white rounded-3xl shadow-sm p-4 mt-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Dawai, brand ya company search karein..."
          className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500"
        />
        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={
                category === cat
                  ? "bg-green-600 text-white px-4 py-2 rounded-full font-bold shrink-0"
                  : "bg-gray-100 px-4 py-2 rounded-full font-semibold shrink-0"
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Medicine List */}
      <p className="text-gray-500 font-medium mt-6">{filtered.length} dawai dikh rahi hai</p>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-3">
        {filtered.map((m) => (
          <div key={m.id} className="bg-white rounded-3xl shadow-sm p-5">
            <div className="flex justify-between gap-3">
              <div className="w-12 h-12 rounded-2xl bg-green-100 grid place-items-center text-2xl shrink-0">
                💊
              </div>
              <button
                onClick={() => toggleStock(m.id)}
                className={
                  m.stock
                    ? "h-fit bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-extrabold shrink-0"
                    : "h-fit bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-sm font-extrabold shrink-0"
                }
              >
                {m.stock ? "✓ In Stock" : "✕ Out of Stock"}
              </button>
            </div>

            <h3 className="font-extrabold text-lg mt-4 leading-snug">{m.name}</h3>
            <p className="text-gray-500 text-sm mt-1">
              Brand: <b className="text-gray-800">{m.brand}</b>
            </p>
            <p className="text-gray-500 text-sm">
              Company: <b className="text-gray-800">{m.company}</b>
            </p>
            <span className="inline-block bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full mt-3">
              {m.category}
            </span>

            <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t">
              <button
                onClick={() => handleEdit(m)}
                className="bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm"
              >
                ✏️ Update
              </button>
              <button
                onClick={() => handleDelete(m.id)}
                className="bg-red-100 text-red-700 py-2.5 rounded-xl font-bold text-sm"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm mt-4">
          <p className="text-5xl">💊</p>
          <h3 className="font-extrabold text-xl mt-3">Dawai nahi mili</h3>
          <p className="text-gray-500 mt-1">Search badlo ya nayi dawai add karo.</p>
        </div>
      )}

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Abhi dummy hai, refresh karne par purana data wapas aayega.
        In Stock / Out of Stock wale button par click karne se stock badal jayega.
      </div>
    </div>
  );
}