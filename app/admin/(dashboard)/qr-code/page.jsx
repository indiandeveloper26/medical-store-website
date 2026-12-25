"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData, qrCodes as dummyQrCodes } from "../../../lib/data";

const qrImage = (value, size = 400) =>
  "https://api.qrserver.com/v1/create-qr-code/?size=" +
  size + "x" + size +
  "&margin=10&data=" + encodeURIComponent(value);

const emptyForm = {
  title: "",
  type: "Website",
  value: "",
  note: "",
  showPublic: true,
};

export default function page() {
  const s = storeData;
  const [list, setList] = useState(dummyQrCodes);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(dummyQrCodes[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      const updated = { ...form, id: editId, date: "25 Dec 2026" };
      setList(list.map((q) => (q.id === editId ? updated : q)));
      setSelected(updated);
      alert("QR code update ho gaya");
    } else {
      const newQr = { ...form, id: Date.now(), date: "25 Dec 2026" };
      setList([newQr, ...list]);
      setSelected(newQr);
      alert("Naya QR code ban gaya");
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
    if (confirm("Ye QR code delete kar dein?")) {
      setList(list.filter((q) => q.id !== id));
    }
  };

  const togglePublic = (id) => {
    setList(list.map((q) => (q.id === id ? { ...q, showPublic: !q.showPublic } : q)));
  };

  const quickQr = (type) => {
    const values = {
      Website: s.website,
      WhatsApp: "https://wa.me/91" + s.mobile,
      Call: "tel:+91" + s.mobile,
      "UPI Payment": "upi://pay?pa=" + s.mobile + "@upi&pn=" + s.storeName,
      Location: "https://maps.google.com/?q=" + encodeURIComponent(s.storeName + " " + s.city),
      Licence: s.website + "/licence",
      Stock: s.website + "/stock",
    };
    setForm({ ...form, type, value: values[type] || "", title: type + " QR" });
    setShowForm(true);
  };

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">QR Code Generate Karein</h1>
          <p className="text-gray-500">
            {s.storeName} | QR banao, print karo, website par dikhao
          </p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditId(null); setForm(emptyForm); }}
          className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold h-fit"
        >
          + QR Code Banao
        </button>
      </div>

      {/* Ginti */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          ["🔳", list.length, "Total QR", "text-gray-900"],
          ["🌐", list.filter((q) => q.showPublic).length, "Public Par Dikhega", "text-green-700"],
          ["🔒", list.filter((q) => !q.showPublic).length, "Sirf Admin", "text-red-600"],
        ].map(([icon, num, label, color]) => (
          <div key={label} className="bg-white rounded-3xl shadow-sm p-5">
            <p className="text-3xl">{icon}</p>
            <p className={"text-3xl font-extrabold mt-2 " + color}>{num}</p>
            <p className="text-gray-500 font-medium text-sm">{label}</p>
          </div>
        ))}
      </div>

      {/* Jaldi QR Banao */}
      <div className="bg-white rounded-3xl shadow-sm p-5 mt-5">
        <h3 className="font-extrabold">⚡ Jaldi QR Banao</h3>
        <p className="text-sm text-gray-500 mt-1">Button dabao, link apne aap bhar jayega.</p>
        <div className="flex flex-wrap gap-2 mt-4">
          {["Website", "WhatsApp", "Call", "UPI Payment", "Location", "Licence", "Stock"].map((type) => (
            <button key={type} onClick={() => quickQr(type)}
              className="bg-green-100 text-green-800 px-4 py-2.5 rounded-full font-bold text-sm">
              {type} QR
            </button>
          ))}
        </div>
      </div>

      {/* Add / Edit Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5">
          <h2 className="text-2xl font-extrabold">
            {editId ? "QR Code Update Karein" : "Naya QR Code Banao"}
          </h2>

          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 h-fit">
              <div>
                <label className="font-semibold text-sm">QR Ka Naam *</label>
                <input required value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="Jaise: Store Website QR"
                  className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
              </div>
              <div>
                <label className="font-semibold text-sm">QR Type</label>
                <select value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500">
                  {["Website", "WhatsApp", "Call", "UPI Payment", "Location", "Licence", "Stock", "Other"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-sm">Link / Number *</label>
                <input required value={form.value}
                  onChange={(e) => setForm({ ...form, value: e.target.value })}
                  placeholder="Jaise: https://sharma-medical.vercel.app"
                  className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
                <p className="text-xs text-gray-500 mt-1">Scan karne par yehi khulega.</p>
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-sm">Note</label>
                <input value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Jaise: Scan karke website khulegi"
                  className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
              </div>
              <label className="sm:col-span-2 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 cursor-pointer">
                <input type="checkbox" checked={form.showPublic}
                  onChange={(e) => setForm({ ...form, showPublic: e.target.checked })}
                  className="w-5 h-5 accent-green-600" />
                <span className="font-semibold text-sm">
                  Public website par dikhao
                  <span className="block text-gray-500 font-normal">Band karne par sirf admin me dikhega, jaise UPI QR</span>
                </span>
              </label>
            </div>

            {/* Live Preview */}
            <div className="bg-gray-50 rounded-3xl p-5 text-center h-fit">
              <p className="text-xs font-extrabold text-gray-500">LIVE PREVIEW</p>
              {form.value ? (
                <img src={qrImage(form.value)} alt="QR Preview"
                  className="w-48 h-48 mx-auto mt-4 rounded-2xl bg-white p-2 border" />
              ) : (
                <div className="w-48 h-48 mx-auto mt-4 rounded-2xl bg-white border grid place-items-center text-6xl">🔳</div>
              )}
              <p className="font-extrabold mt-4">{form.title || "QR Ka Naam"}</p>
              <p className="text-sm text-gray-500 break-all">{form.value || "Link dalte hi QR ban jayega"}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold">
              {editId ? "Update Karein" : "QR Code Add Karein"}
            </button>
            <button type="button"
              onClick={() => { setShowForm(false); setEditId(null); setForm(emptyForm); }}
              className="bg-gray-100 px-8 py-4 rounded-xl font-bold">
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Bada QR + List */}
      <div className="grid lg:grid-cols-3 gap-5 mt-5 items-start">
        {selected && (
          <div className="bg-gray-950 text-white rounded-3xl p-6 text-center">
            <div className="bg-white rounded-3xl p-5">
              <p className="text-green-700 font-extrabold text-sm">+ {s.storeName}</p>
              <img src={qrImage(selected.value, 600)} alt={selected.title}
                className="w-full max-w-64 aspect-square mx-auto mt-3" />
              <p className="text-gray-900 font-extrabold text-lg mt-3">{selected.title}</p>
              <p className="text-gray-500 text-sm">{selected.note}</p>
              <p className="text-gray-400 text-xs mt-2 break-all">{selected.value}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <a href={qrImage(selected.value, 1000)} target="_blank"
                className="bg-green-600 py-3 rounded-xl font-extrabold text-sm">
                ⬇️ Download
              </a>
              <button onClick={() => window.print()}
                className="bg-white/10 py-3 rounded-xl font-extrabold text-sm">
                🖨️ Print
              </button>
            </div>
            <p className="text-gray-400 text-xs mt-3">
              Download karke counter par chipka do, customer scan karega.
            </p>
          </div>
        )}

        <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          {list.map((q) => (
            <div key={q.id}
              className={"bg-white rounded-3xl shadow-sm p-5 " + (selected?.id === q.id ? "ring-2 ring-green-600" : "")}>
              <div className="flex gap-4">
                <img src={qrImage(q.value, 200)} alt={q.title}
                  className="w-24 h-24 rounded-2xl border shrink-0 cursor-pointer"
                  onClick={() => setSelected(q)} />
                <div className="min-w-0">
                  <h3 className="font-extrabold leading-snug">{q.title}</h3>
                  <span className="inline-block bg-green-100 text-green-800 text-xs font-extrabold px-2.5 py-1 rounded-full mt-1.5">
                    {q.type}
                  </span>
                  <p className="text-xs text-gray-500 mt-2 break-all line-clamp-2">{q.value}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-3">{q.note}</p>
              <p className="text-xs text-gray-500 mt-1">📅 {q.date}</p>

              <button onClick={() => togglePublic(q.id)}
                className={
                  q.showPublic
                    ? "w-full bg-green-100 text-green-800 py-2.5 rounded-xl font-bold text-sm mt-4"
                    : "w-full bg-gray-100 text-gray-600 py-2.5 rounded-xl font-bold text-sm mt-4"
                }>
                {q.showPublic ? "🌐 Public Par Dikh Raha Hai" : "🔒 Public Par Band Hai"}
              </button>
              <div className="grid grid-cols-3 gap-2 mt-2">
                <button onClick={() => setSelected(q)} className="bg-gray-100 py-2.5 rounded-xl font-bold text-sm">Dekho</button>
                <button onClick={() => handleEdit(q)} className="bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm">Update</button>
                <button onClick={() => handleDelete(q.id)} className="bg-red-100 text-red-700 py-2.5 rounded-xl font-bold text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Abhi dummy hai, refresh par purana data aayega.
        Real me ye QR MongoDB me save hoga, fir public website par wahi dikhega jo yaha Public on hai.
      </div>
    </div>
  );
}