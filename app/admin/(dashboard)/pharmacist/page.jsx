"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData, pharmacists as dummyPharmacists } from "../../../lib/data";

const emptyForm = {
  name: "",
  qualification: "B.Pharm",
  registrationNo: "",
  mobile: "",
  email: "",
  experience: "",
  timing: "",
  photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600",
  status: "Active",
};

export default function page() {
  const s = storeData;
  const [list, setList] = useState(dummyPharmacists);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setList(list.map((p) => (p.id === editId ? { ...form, id: editId } : p)));
      alert("Pharmacist update ho gaya");
    } else {
      setList([{ ...form, id: Date.now() }, ...list]);
      alert("Naya pharmacist add ho gaya");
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
    if (confirm("Ye pharmacist delete kar dein? Website par bhi nahi dikhega.")) {
      setList(list.filter((p) => p.id !== id));
    }
  };

  const cancelForm = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const filtered = list.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.registrationNo.toLowerCase().includes(search.toLowerCase()) ||
      p.mobile.includes(search)
  );

  const statusClass = (status) =>
    status === "Active"
      ? "bg-green-100 text-green-800"
      : status === "Leave Par"
      ? "bg-yellow-100 text-yellow-800"
      : "bg-red-100 text-red-700";

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Pharmacist Manage Karein</h1>
          <p className="text-gray-500">
            {s.storeName} | Registered pharmacist ki jankari
          </p>
        </div>
        <div className="flex gap-2 h-fit">
          <Link href="/pharmacist" className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm">
            Website Par Dekhein
          </Link>
          <button
            onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }}
            className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold"
          >
            + Pharmacist Add Karein
          </button>
        </div>
      </div>

      {/* Ginti */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          ["👨‍⚕️", list.length, "Total Pharmacist", "text-gray-900"],
          ["✓", list.filter((p) => p.status === "Active").length, "Active", "text-green-700"],
          ["🏖️", list.filter((p) => p.status === "Leave Par").length, "Leave Par", "text-yellow-600"],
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
            {editId ? "Pharmacist Update Karein" : "Naya Pharmacist Add Karein"}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Ye jankari website ke Pharmacist page par dikhegi.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div>
              <label className="font-semibold text-sm">Poora Naam *</label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jaise: Rahul Sharma"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Qualification *</label>
              <select
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                {["D.Pharm", "B.Pharm", "M.Pharm", "Pharm.D"].map((q) => (
                  <option key={q}>{q}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="font-semibold text-sm">Registration Number *</label>
              <input
                required
                value={form.registrationNo}
                onChange={(e) => setForm({ ...form, registrationNo: e.target.value })}
                placeholder="Jaise: UPPC/2019/12345"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Mobile Number *</label>
              <input
                required
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="10 digit mobile"
                maxLength={10}
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Jaise: rahul@gmail.com"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Experience</label>
              <input
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                placeholder="Jaise: 5 Saal"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Duty Timing</label>
              <input
                value={form.timing}
                onChange={(e) => setForm({ ...form, timing: e.target.value })}
                placeholder="Jaise: Subah 9 - Raat 10"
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
                <option>Leave Par</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">Photo Link</label>
              <input
                value={form.photo}
                onChange={(e) => setForm({ ...form, photo: e.target.value })}
                placeholder="Photo ka link paste karein"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>
          </div>

          {form.photo && (
            <div className="flex items-center gap-4 mt-5">
              <img src={form.photo} alt="Preview" className="w-20 h-20 rounded-2xl object-cover border" />
              <div>
                <p className="font-extrabold">{form.name || "Pharmacist Ka Naam"}</p>
                <p className="text-sm text-gray-500">
                  {form.qualification} | {form.registrationNo || "Reg. No."}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold">
              {editId ? "Update Karein" : "Pharmacist Add Karein"}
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
        placeholder="🔍 Naam, registration number ya mobile search karein..."
        className="w-full bg-white border rounded-2xl px-4 py-3.5 mt-6 outline-none focus:ring-2 ring-green-500 shadow-sm"
      />

      {/* Pharmacist List */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
        {filtered.map((p) => (
          <div key={p.id} className="bg-white rounded-3xl shadow-sm overflow-hidden">
            <img src={p.photo} alt={p.name} className="w-full h-56 object-cover" />
            <div className="p-5">
              <div className="flex justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-extrabold text-lg truncate">{p.name}</h3>
                  <p className="text-green-700 font-bold text-sm">{p.qualification}</p>
                </div>
                <span className={"h-fit px-3 py-1 rounded-full text-xs font-extrabold shrink-0 " + statusClass(p.status)}>
                  {p.status}
                </span>
              </div>

              <div className="text-sm text-gray-600 mt-4 space-y-1.5">
                <p>🪪 Reg. No: <b className="text-gray-900">{p.registrationNo}</b></p>
                <p>📞 {p.mobile}</p>
                {p.email && <p>✉️ {p.email}</p>}
                <p>⭐ Experience: {p.experience || "-"}</p>
                <p>🕐 Duty: {p.timing || "-"}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-5">
                <a href={"tel:+91" + p.mobile} className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm">
                  📞 Call
                </a>
                <a href={"https://wa.me/91" + p.mobile} target="_blank" className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm">
                  💬 WhatsApp
                </a>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <button onClick={() => handleEdit(p)} className="bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm">
                  ✏️ Update
                </button>
                <button onClick={() => handleDelete(p.id)} className="bg-red-100 text-red-700 py-2.5 rounded-xl font-bold text-sm">
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm mt-5">
          <p className="text-5xl">👨‍⚕️</p>
          <h3 className="font-extrabold text-xl mt-3">Pharmacist nahi mila</h3>
          <p className="text-gray-500 mt-1">Search badlo ya naya pharmacist add karo.</p>
        </div>
      )}

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Abhi dummy hai, refresh karne par purana data wapas aayega.
        Real me registration number UP Pharmacy Council wala hi dalna hai.
      </div>
    </div>
  );
}