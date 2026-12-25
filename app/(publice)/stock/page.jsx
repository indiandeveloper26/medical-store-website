"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData, medicines } from "../../lib/data";

export default function page() {
  const s = storeData;
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [onlyStock, setOnlyStock] = useState(false);

  const categories = ["All", ...new Set(medicines.map((m) => m.category))];

  const filtered = medicines.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.brand.toLowerCase().includes(search.toLowerCase()) ||
      m.company.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || m.category === category;
    const matchStock = !onlyStock || m.stock;
    return matchSearch && matchCategory && matchStock;
  });

  const inStock = medicines.filter((m) => m.stock).length;
  const outStock = medicines.length - inStock;

  return (
    <main className="min-h-screen bg-[#f6fbf7]">
      {/* Hero */}
      <section className="bg-green-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
          <Link href="/" className="text-green-100 font-bold">← Home Par Wapas</Link>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-5">Medicine Stock</h1>
          <p className="text-green-100 text-lg mt-2">
            {s.storeName}, {s.city} | Licence: {s.licence.form20}
          </p>
          <p className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-semibold mt-4">
            Last Updated: {s.stockUpdated}
          </p>
        </div>
      </section>

      {/* Numbers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="bg-white rounded-3xl shadow-lg grid grid-cols-3 overflow-hidden text-center">
          <div className="p-5 border">
            <p className="text-2xl sm:text-3xl font-extrabold">{medicines.length}</p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">Total Dawai</p>
          </div>
          <div className="p-5 border">
            <p className="text-2xl sm:text-3xl font-extrabold text-green-700">{inStock}</p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">In Stock</p>
          </div>
          <div className="p-5 border">
            <p className="text-2xl sm:text-3xl font-extrabold text-red-600">{outStock}</p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">Out of Stock</p>
          </div>
        </div>
      </section>

      {/* Search + Filter */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        <div className="bg-white rounded-3xl shadow-sm p-4 sm:p-5">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Dawai ka naam, brand ya company search karein..."
            className="w-full border rounded-xl px-4 py-3.5 outline-none focus:ring-2 ring-green-500 text-base"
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
          <label className="flex items-center gap-2 mt-4 font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={onlyStock}
              onChange={(e) => setOnlyStock(e.target.checked)}
              className="w-5 h-5 accent-green-600"
            />
            Sirf In Stock wali dawai dikhao
          </label>
        </div>
      </section>

      {/* List */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <p className="text-gray-500 font-medium mb-4">
          {filtered.length} dawai mili {category !== "All" && "— " + category + " me"}
        </p>

        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
            <p className="text-5xl">💊</p>
            <h3 className="text-xl font-extrabold mt-3">Ye dawai list me nahi mili</h3>
            <p className="text-gray-500 mt-1">Call karke puchein, store par ho sakti hai.</p>
            <a href={"tel:" + s.mobile} className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl font-bold mt-5">
              Call: {s.mobile}
            </a>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((m, i) => (
              <div key={i} className="bg-white rounded-3xl shadow-sm p-5 flex flex-col">
                <div className="flex justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-green-100 grid place-items-center text-2xl shrink-0">💊</div>
                  <span className={m.stock
                    ? "h-fit bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-extrabold"
                    : "h-fit bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-extrabold"}>
                    {m.stock ? "✓ In Stock" : "✕ Out of Stock"}
                  </span>
                </div>
                <h3 className="font-extrabold text-lg mt-4 leading-snug">{m.name}</h3>
                <p className="text-gray-500 text-sm mt-1">
                  Brand: <b className="text-gray-800">{m.brand}</b>
                </p>
                <p className="text-gray-500 text-sm">
                  Company: <b className="text-gray-800">{m.company}</b>
                </p>
                <span className="inline-block w-fit bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full mt-3">
                  {m.category}
                </span>
                <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t">
                  <a href={"tel:" + s.mobile} className="bg-green-600 text-white text-center py-2.5 rounded-xl font-bold text-sm">
                    Call Karein
                  </a>
                  <a
                    href={"https://wa.me/" + s.whatsapp + "?text=" + encodeURIComponent("Namaste, mujhe " + m.name + " (" + m.brand + ") chahiye. Kya ye available hai?")}
                    target="_blank"
                    className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-8 text-sm">
          <b>Note:</b> Stock har hafte update hota hai, last update {s.stockUpdated}. 
          Aane se pehle call karke confirm kar lein. Prescription wali dawai bina valid prescription ke nahi di jayegi.
          Normal retail store par price dikhana zaroori nahi hai, isiliye yaha price nahi hai.
        </div>
      </section>
    </main>
  );
}