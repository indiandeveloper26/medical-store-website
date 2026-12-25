"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData, licences as dummyLicences } from "../../../lib/data";

const emptyForm = {
  type: "Form 20",
  number: "",
  issuedBy: "",
  issueDate: "",
  validTill: "",
  status: "Active",
  image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800",
};

export default function AdminLicencePage() {
  const s = storeData;
  const [list, setList] = useState(dummyLicences);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setList(list.map((item) => (item.id === editId ? { ...form, id: editId } : item)));
      alert("Licence update ho gaya");
    } else {
      setList([{ ...form, id: Date.now() }, ...list]);
      alert("Naya licence add ho gaya");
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
    if (confirm("Ye licence delete kar dein? Website par bhi nahi dikhega.")) {
      setList(list.filter((item) => item.id !== id));
    }
  };

  const cancelForm = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const filtered = list.filter(
    (item) =>
      item.type.toLowerCase().includes(search.toLowerCase()) ||
      item.number.toLowerCase().includes(search.toLowerCase())
  );

  const statusClass = (status) =>
    status === "Active"
      ? "bg-green-100 text-green-800"
      : status === "Renewal Due"
      ? "bg-yellow-100 text-yellow-800"
      : "bg-red-100 text-red-700";

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Licence Manage Karein</h1>
          <p className="text-gray-500">
            {s.storeName} | Form 20, Form 21 aur baki certificate
          </p>
        </div>
        <div className="flex gap-2 h-fit">
          <Link href="/licence" className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm">
            Website Par Dekhein
          </Link>
          <button
            onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }}
            className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold"
          >
            + Licence Add Karein
          </button>
        </div>
      </div>

      {/* Ginti */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        {[
          ["📄", list.length, "Total Licence", "text-gray-900"],
          ["✓", list.filter((i) => i.status === "Active").length, "Active", "text-green-700"],
          ["⚠️", list.filter((i) => i.status === "Renewal Due").length, "Renewal Due", "text-yellow-600"],
          ["✕", list.filter((i) => i.status === "Expired").length, "Expired", "text-red-600"],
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
            {editId ? "Licence Update Karein" : "Naya Licence Add Karein"}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Ye jankari website ke Licence page par dikhegi.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div>
              <label className="font-semibold text-sm">Licence Type *</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                {["Form 20", "Form 21", "Form 20B", "Form 21B", "GST Certificate", "Trade Licence", "FSSAI Licence", "Other"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-sm">Licence Number *</label>
              <input
                required
                value={form.number}
                onChange={(e) => setForm({ ...form, number: e.target.value })}
                placeholder="Jaise: UP3220B000123"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">Kisne Diya (Issued By) *</label>
              <input
                required
                value={form.issuedBy}
                onChange={(e) => setForm({ ...form, issuedBy: e.target.value })}
                placeholder="Jaise: Drug Licensing Authority, Lucknow"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Issue Date</label>
              <input
                type="date"
                value={form.issueDate}
                onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Valid Till</label>
              <input
                type="date"
                value={form.validTill === "Lifetime" ? "" : form.validTill}
                onChange={(e) => setForm({ ...form, validTill: e.target.value })}
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                <option>Active</option>
                <option>Renewal Due</option>
                <option>Expired</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-sm">Licence Photo Link</label>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Photo ka link paste karein"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
          </div>

          {form.image && (
            <img src={form.image} alt="Licence Preview" className="w-full sm:w-72 h-44 object-cover rounded-2xl mt-5 border" />
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold">
              {editId ? "Update Karein" : "Licence Add Karein"}
            </button>
            <button type="button" onClick={cancelForm} className="bg-gray-100 px-8 py-4 rounded-xl font-bold">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Search */}
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Licence type ya number search karein..."
        className="w-full bg-white border rounded-2xl px-4 py-3.5 mt-6 outline-none focus:ring-2 ring-green-500 shadow-sm"
      />

      {/* Licence List */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <img src={item.image} alt={item.type} className="w-full h-44 object-cover" />
            <div className="p-5">
              <div className="flex justify-between gap-3">
                <h3 className="font-extrabold text-lg">{item.type}</h3>
                <span className={"h-fit px-3 py-1 rounded-full text-xs font-extrabold shrink-0 " + statusClass(item.status)}>
                  {item.status}
                </span>
              </div>
              <p className="font-bold text-green-700 mt-1 break-all">{item.number}</p>
              <div className="text-sm text-gray-600 mt-3 space-y-1">
                <p>🏛️ {item.issuedBy}</p>
                <p>📅 Issue: {item.issueDate || "-"}</p>
                <p>✓ Valid Till: <b className="text-gray-900">{item.validTill || "-"}</b></p>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-5">
                <button onClick={() => handleEdit(item)} className="bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm">
                  ✏️ Update
                </button>
                <button onClick={() => handleDelete(item.id)} className="bg-red-100 text-red-700 py-2.5 rounded-xl font-bold text-sm">
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm mt-5">
          <p className="text-5xl">📄</p>
          <h3 className="font-extrabold text-xl mt-3">Licence nahi mila</h3>
          <p className="text-gray-500 mt-1">Upar se naya licence add karo.</p>
        </div>
      )}

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Abhi ye dummy hai, refresh karne par purana data wapas aayega.
        Real save ke liye 【entity-MongoDB¦canonical_name=MongoDB】 jodna padega, fir website ke Licence page par bhi yehi dikhega.
      </div>
    </div>
  );
}