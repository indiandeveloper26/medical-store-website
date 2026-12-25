
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  storeData,
  medicines as dummyMedicines,
  pharmacists,
} from "../../../lib/data";

export default function Page() {
  const s = storeData;

  const [tab, setTab] = useState("dashboard");
  const [list, setList] = useState(dummyMedicines);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    brand: "",
    company: "",
    category: "Fever",
    stock: true,
  });

  const inStock = list.filter((m) => m.stock).length;
  const outStock = list.length - inStock;

  const filtered = useMemo(() => {
    return list
      .map((m, index) => ({ ...m, index }))
      .filter((m) =>
        `${m.name || ""} ${m.brand || ""} ${m.company || ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      );
  }, [list, search]);

  const changeTab = (id) => {
    setTab(id);
    setSearch("");
  };

  const toggleStock = (index) => {
    setList((prev) =>
      prev.map((m, i) =>
        i === index ? { ...m, stock: !m.stock } : m
      )
    );
  };

  const deleteMedicine = (index) => {
    if (window.confirm("Kya aap is dawai ko delete karna chahte hain?")) {
      setList((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const addMedicine = (e) => {
    e.preventDefault();

    const newMedicine = {
      ...form,
      name: form.name.trim(),
      brand: form.brand.trim(),
      company: form.company.trim(),
    };

    if (!newMedicine.name || !newMedicine.brand || !newMedicine.company) {
      alert("Sabhi required fields bharein.");
      return;
    }

    setList((prev) => [newMedicine, ...prev]);

    setForm({
      name: "",
      brand: "",
      company: "",
      category: "Fever",
      stock: true,
    });

    setTab("stock");
    alert("Dawai successfully add ho gayi!");
  };

  const menu = [
    { id: "dashboard", name: "Overview", icon: "▦" },
    { id: "stock", name: "Medicine Stock", icon: "▤" },
    { id: "add", name: "Add Medicine", icon: "+" },
    { id: "store", name: "Store Details", icon: "⌂" },
  ];

  const pageTitles = {
    dashboard: "Dashboard Overview",
    stock: "Medicine Inventory",
    add: "Add New Medicine",
    store: "Store Information",
  };

  const StatCard = ({ icon, label, value, color, description }) => (
    <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-gray-500">{label}</p>
          <h3 className="mt-3 text-3xl font-black tracking-tight text-gray-900">
            {value}
          </h3>
          <p className="mt-2 text-xs text-gray-400">{description}</p>
        </div>
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f5f8f6] text-gray-900">

  

      <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-7 lg:px-9 lg:py-8">

        {/* PAGE HEADING */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              ADMIN PANEL
            </div>

            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">
              {pageTitles[tab]}
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Namaste, {s.owner.name}! Apne medical store ko yahan manage karein.
            </p>
          </div>

          <button
            onClick={() => changeTab("add")}
            className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700 active:scale-95"
          >
            <span className="text-xl">+</span>
            Add New Medicine
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="mt-7 overflow-x-auto pb-2">
          <div className="flex min-w-max gap-2 rounded-2xl border border-gray-100 bg-white p-2 shadow-sm">
            {menu.map((item) => (
              <button
                key={item.id}
                onClick={() => changeTab(item.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${tab === item.id
                    ? "bg-green-600 text-white shadow-md shadow-green-600/20"
                    : "text-gray-500 hover:bg-green-50 hover:text-green-700"
                  }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div className="mt-7 space-y-6">

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                icon="💊"
                label="Total Medicines"
                value={list.length}
                color="bg-blue-50"
                description="Total listed medicines"
              />
              <StatCard
                icon="✓"
                label="Available Stock"
                value={inStock}
                color="bg-green-50 text-green-600"
                description="Currently available"
              />
              <StatCard
                icon="!"
                label="Out of Stock"
                value={outStock}
                color="bg-red-50 text-red-600"
                description="Need restocking"
              />
              <StatCard
                icon="♙"
                label="Pharmacists"
                value={pharmacists.length}
                color="bg-purple-50"
                description="Registered pharmacists"
              />
            </div>

            {/* STOCK PROGRESS */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-extrabold">Inventory Overview</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Current medicine availability
                  </p>
                </div>
                <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">
                  {list.length ? Math.round((inStock / list.length) * 100) : 0}% Available
                </span>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-green-500 transition-all"
                  style={{
                    width: `${list.length ? (inStock / list.length) * 100 : 0}%`,
                  }}
                />
              </div>

              <div className="mt-4 flex flex-wrap gap-5 text-xs font-semibold text-gray-500">
                <span>🟢 In Stock: {inStock}</span>
                <span>🔴 Out of Stock: {outStock}</span>
              </div>
            </div>

            {/* LOWER SECTION */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">

              {/* OUT OF STOCK */}
              <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-3 sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold">Low Availability Alert</h2>
                    <p className="mt-1 text-sm text-gray-400">
                      Medicines that are currently unavailable
                    </p>
                  </div>
                  <span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-600">
                    {outStock} Items
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  {outStock === 0 && (
                    <div className="rounded-xl bg-green-50 p-5 text-center">
                      <p className="text-2xl">✓</p>
                      <p className="mt-2 font-bold text-green-700">
                        All medicines are in stock!
                      </p>
                    </div>
                  )}

                  {list.map((m, i) =>
                    !m.stock ? (
                      <div
                        key={i}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-red-100 bg-red-50/50 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="font-bold text-gray-800">{m.name}</p>
                          <p className="mt-1 text-xs text-gray-500">
                            {m.brand} · {m.company}
                          </p>
                        </div>

                        <button
                          onClick={() => toggleStock(i)}
                          className="rounded-lg bg-green-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-green-700"
                        >
                          Mark In Stock
                        </button>
                      </div>
                    ) : null
                  )}
                </div>

                <button
                  onClick={() => changeTab("stock")}
                  className="mt-5 text-sm font-bold text-green-700 hover:underline"
                >
                  View All Medicines →
                </button>
              </div>

              {/* STORE INFORMATION */}
              <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-green-700 to-green-900 p-5 text-white shadow-lg xl:col-span-2 sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-green-200">
                      Store Information
                    </p>
                    <h2 className="mt-2 text-xl font-black">{s.storeName}</h2>
                  </div>
                  <span className="text-3xl">🏪</span>
                </div>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="border-b border-white/10 pb-3">
                    <p className="text-xs text-green-200">Location</p>
                    <p className="mt-1 font-semibold">{s.city}</p>
                  </div>
                  <div className="border-b border-white/10 pb-3">
                    <p className="text-xs text-green-200">Drug Licence</p>
                    <p className="mt-1 font-semibold">
                      {s.licence.form20} / {s.licence.form21}
                    </p>
                  </div>
                  <div className="border-b border-white/10 pb-3">
                    <p className="text-xs text-green-200">Pharmacist</p>
                    <p className="mt-1 font-semibold">{s.pharmacist.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-green-200">Store Timing</p>
                    <p className="mt-1 font-semibold">{s.timing}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <Link
                    href="/stock"
                    className="rounded-xl bg-white py-3 text-center text-xs font-extrabold text-green-800 transition hover:bg-green-50"
                  >
                    Public Stock Page
                  </Link>
                  <Link
                    href="/licence"
                    className="rounded-xl border border-white/40 py-3 text-center text-xs font-bold text-white transition hover:bg-white/10"
                  >
                    Licence Page
                  </Link>
                </div>
              </div>
            </div>

            {/* RECENT MEDICINES */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-extrabold">Recent Medicines</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Your medicine inventory
                  </p>
                </div>
                <button
                  onClick={() => changeTab("stock")}
                  className="text-sm font-bold text-green-700"
                >
                  View All →
                </button>
              </div>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[550px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-100 text-xs uppercase tracking-wider text-gray-400">
                      <th className="pb-4 font-bold">Medicine</th>
                      <th className="pb-4 font-bold">Brand</th>
                      <th className="pb-4 font-bold">Category</th>
                      <th className="pb-4 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {list.slice(0, 5).map((m, i) => (
                      <tr key={i} className="border-b border-gray-50 last:border-0">
                        <td className="py-4 font-bold">{m.name}</td>
                        <td className="py-4 text-gray-500">{m.brand}</td>
                        <td className="py-4 text-gray-500">{m.category}</td>
                        <td className="py-4">
                          <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${m.stock
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-600"
                            }`}>
                            {m.stock ? "In Stock" : "Out of Stock"}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {list.length === 0 && (
                      <tr>
                        <td colSpan="4" className="py-8 text-center text-gray-400">
                          No medicines available.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* MEDICINE STOCK */}
        {tab === "stock" && (
          <div className="mt-7 rounded-2xl border border-gray-100 bg-white shadow-sm">

            <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h2 className="text-lg font-extrabold">All Medicines</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Manage your store inventory
                </p>
              </div>

              <div className="relative w-full sm:max-w-sm">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  ⌕
                </span>
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search medicine, brand..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 px-5 pt-5 sm:px-6">
              <span className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-bold text-gray-600">
                Total: {list.length}
              </span>
              <span className="rounded-lg bg-green-50 px-3 py-2 text-xs font-bold text-green-700">
                In Stock: {inStock}
              </span>
              <span className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600">
                Out of Stock: {outStock}
              </span>
            </div>

            <div className="p-5 sm:p-6">
              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                  {filtered.map((m) => (
                    <div
                      key={m.index}
                      className="flex flex-col justify-between gap-4 rounded-xl border border-gray-100 p-4 transition hover:border-green-200 hover:bg-green-50/30 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-xl">
                          💊
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-extrabold text-gray-800">
                            {m.name}
                          </p>
                          <p className="mt-1 text-xs text-gray-500">
                            {m.brand} · {m.company}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-gray-400">
                            {m.category}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          onClick={() => toggleStock(m.index)}
                          className={`rounded-full px-3 py-2 text-xs font-bold transition ${m.stock
                              ? "bg-green-100 text-green-700 hover:bg-green-200"
                              : "bg-red-100 text-red-700 hover:bg-red-200"
                            }`}
                        >
                          {m.stock ? "✓ In Stock" : "✕ Out of Stock"}
                        </button>

                        <button
                          onClick={() => deleteMedicine(m.index)}
                          title="Delete medicine"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-500 transition hover:bg-red-50 hover:text-red-600"
                        >
                          🗑
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-16 text-center">
                  <div className="text-5xl">🔍</div>
                  <h3 className="mt-4 font-bold">Medicine not found</h3>
                  <p className="mt-2 text-sm text-gray-400">
                    Search another medicine name or brand.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ADD MEDICINE */}
        {tab === "add" && (
          <div className="mt-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7 xl:col-span-2">
              <div className="mb-6">
                <h2 className="text-xl font-extrabold">Add New Medicine</h2>
                <p className="mt-1 text-sm text-gray-400">
                  Enter medicine details to add it to your inventory.
                </p>
              </div>

              <form onSubmit={addMedicine}>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Medicine Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      placeholder="e.g. Paracetamol 650mg"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Brand Name *
                    </label>
                    <input
                      required
                      value={form.brand}
                      onChange={(e) =>
                        setForm({ ...form, brand: e.target.value })
                      }
                      placeholder="e.g. Calpol"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Company Name *
                    </label>
                    <input
                      required
                      value={form.company}
                      onChange={(e) =>
                        setForm({ ...form, company: e.target.value })
                      }
                      placeholder="e.g. Company name"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-500/10"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Medicine Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm({ ...form, category: e.target.value })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                    >
                      {[
                        "Fever",
                        "Antibiotic",
                        "Allergy",
                        "Acidity",
                        "Diabetes",
                        "BP",
                        "Pain Relief",
                        "Vitamin",
                        "Cough",
                        "Other",
                      ].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-bold text-gray-700">
                      Stock Availability
                    </label>
                    <select
                      value={form.stock ? "yes" : "no"}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          stock: e.target.value === "yes",
                        })
                      }
                      className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3.5 text-sm outline-none focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                    >
                      <option value="yes">✓ Available</option>
                      <option value="no">✕ Not Available</option>
                    </select>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-green-600 px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700 active:scale-[0.98]"
                  >
                    + Add Medicine
                  </button>

                  <button
                    type="button"
                    onClick={() => changeTab("stock")}
                    className="rounded-xl border border-gray-200 px-6 py-4 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            {/* SIDE INFO */}
            <div className="h-fit rounded-2xl bg-gradient-to-br from-green-700 to-green-900 p-6 text-white shadow-lg">
              <div className="text-4xl">💊</div>
              <h3 className="mt-4 text-xl font-black">Inventory Management</h3>
              <p className="mt-2 text-sm leading-6 text-green-100">
                Apne medical store ki medicines ko yahan add aur manage karein.
              </p>

              <div className="mt-7 space-y-4 border-t border-white/20 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-100">Total Medicines</span>
                  <span className="font-extrabold">{list.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-100">Available</span>
                  <span className="font-extrabold">{inStock}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-green-100">Unavailable</span>
                  <span className="font-extrabold">{outStock}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STORE DETAILS */}
        {tab === "store" && (
          <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-3">

            <div className="rounded-2xl bg-gradient-to-br from-green-700 to-green-900 p-6 text-white shadow-lg lg:col-span-1">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                🏪
              </div>
              <h2 className="mt-5 text-2xl font-black">{s.storeName}</h2>
              <p className="mt-2 text-sm text-green-100">{s.address}</p>

              <div className="mt-7 rounded-xl border border-white/20 bg-white/10 p-4">
                <p className="text-xs text-green-100">Contact Number</p>
                <p className="mt-1 text-lg font-extrabold">{s.mobile}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7 lg:col-span-2">
              <h2 className="text-lg font-extrabold">Store & Licence Details</h2>
              <p className="mt-1 text-sm text-gray-400">
                Registered store information
              </p>

              <div className="mt-5 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {[
                  ["Store Name", s.storeName],
                  ["Owner Name", s.owner.name],
                  ["Mobile Number", s.mobile],
                  ["Email Address", s.email],
                  ["Address", s.address],
                  ["City", s.city],
                  ["Store Timing", s.timing],
                  ["Form 20", s.licence.form20],
                  ["Form 21", s.licence.form21],
                  ["Licence Valid Till", s.licence.validTill],
                  [
                    "Pharmacist",
                    s.pharmacist.name + ", " + s.pharmacist.qualification,
                  ],
                  ["Registration No.", s.pharmacist.registrationNo],
                  ["GSTIN", s.licence.gstin],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="border-b border-gray-100 py-4"
                  >
                    <p className="text-xs font-semibold text-gray-400">
                      {label}
                    </p>
                    <p className="mt-1 break-words text-sm font-bold text-gray-800">
                      {value || "Not provided"}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                <b>Note:</b> Ye details abhi lib/data.js ke data se aa rahi hain.
                Actual information update karne ke liye apni data file edit karein.
              </div>
            </div>
          </div>
        )}

        {/* FOOTER */}
      
      </main>
    </div>
  );
}
