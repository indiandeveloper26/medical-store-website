"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData } from "../../lib/data";


export default function page() {
  const s = storeData;
  const [form, setForm] = useState({ name: "", mobile: "", medicine: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      "Namaste, mera naam " + form.name +
      " hai. Mobile: " + form.mobile +
      ". Dawai chahiye: " + form.medicine +
      ". Message: " + form.message;
    window.open("https://wa.me/" + s.whatsapp + "?text=" + encodeURIComponent(text), "_blank");
    setSent(true);
  };

  const cards = [
    { icon: "📍", title: "Store Address", lines: [s.address], btn: "Map Par Dekhein", href: "https://www.google.com/maps/search/" + encodeURIComponent(s.address) },
    { icon: "📞", title: "Call Karein", lines: [s.mobile, "Timing: " + s.timing], btn: "Abhi Call Karein", href: "tel:" + s.mobile },
    { icon: "💬", title: "WhatsApp", lines: [s.mobile, "Prescription photo bhejein"], btn: "WhatsApp Karein", href: "https://wa.me/" + s.whatsapp },
    { icon: "✉️", title: "Email", lines: [s.email, s.openDays], btn: "Email Bhejein", href: "mailto:" + s.email },
  ];

  return (
    <main className="min-h-screen bg-[#f6fbf7]">
      {/* Hero */}
      <section className="bg-green-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <Link href="/" className="text-green-100 font-bold">← Home Par Wapas</Link>
          <h1 className="text-4xl sm:text-5xl font-extrabold mt-5">Sampark Karein</h1>
          <p className="text-green-100 text-lg mt-2">
            {s.storeName}, {s.city} | Dawai ke liye call ya WhatsApp karein
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={"tel:" + s.mobile} className="bg-white text-green-800 px-6 py-3 rounded-xl font-extrabold">📞 {s.mobile}</a>
            <a href={"https://wa.me/" + s.whatsapp} className="border border-white px-6 py-3 rounded-xl font-bold">WhatsApp Karein</a>
          </div>
        </div>
      </section>

      {/* 4 Card */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((c) => (
            <div key={c.title} className="bg-white rounded-3xl shadow-lg p-5">
              <p className="text-4xl">{c.icon}</p>
              <h3 className="font-extrabold text-lg mt-3">{c.title}</h3>
              {c.lines.map((line) => (
                <p key={line} className="text-sm text-gray-600 mt-1 break-words">{line}</p>
              ))}
              <a href={c.href} target="_blank" className="inline-block mt-4 text-green-700 font-extrabold">
                {c.btn} →
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Form + Jankari */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-5 gap-6">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-3 bg-white rounded-3xl shadow-sm p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Dawai Ke Liye Message Bhejein</h2>
          <p className="text-gray-500 text-sm mt-1">Form bharo, seedha store ke WhatsApp par jayega.</p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div>
              <label className="font-semibold text-sm">Aapka Naam *</label>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jaise: Ramesh Kumar"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
            </div>
            <div>
              <label className="font-semibold text-sm">Mobile Number *</label>
              <input required type="tel" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                placeholder="98765 43210"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
            </div>
          </div>

          <div className="mt-4">
            <label className="font-semibold text-sm">Konsi Dawai Chahiye?</label>
            <input value={form.medicine} onChange={(e) => setForm({ ...form, medicine: e.target.value })}
              placeholder="Jaise: Paracetamol 650mg, 10 tablet"
              className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
          </div>

          <div className="mt-4">
            <label className="font-semibold text-sm">Message</label>
            <textarea rows="4" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Ghar par delivery chahiye, address ye hai..."
              className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500" />
          </div>

          <button className="w-full bg-green-600 text-white py-4 rounded-xl font-extrabold mt-6">
            WhatsApp Par Bhejein
          </button>
          {sent && (
            <p className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-3 mt-4 text-sm font-medium">
              ✓ WhatsApp khul gaya hoga, waha Send dabana hai.
            </p>
          )}
          <p className="text-xs text-gray-500 mt-3">
            Note: Prescription wali dawai bina valid prescription ke nahi di jayegi.
          </p>
        </form>

        {/* Side Jankari */}
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-gray-950 text-white rounded-3xl p-6">
            <h3 className="font-extrabold text-xl">Store Jankari</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p><b className="text-green-400">Store:</b> {s.storeName}</p>
              <p><b className="text-green-400">Licence:</b> {s.licence.form20} / {s.licence.form21}</p>
              <p><b className="text-green-400">Pharmacist:</b> {s.pharmacist.name}, {s.pharmacist.qualification}</p>
              <p><b className="text-green-400">Reg. No:</b> {s.pharmacist.registrationNo}</p>
              <p><b className="text-green-400">Timing:</b> {s.timing}</p>
              <p><b className="text-green-400">Khula:</b> {s.openDays}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-5">
              <Link href="/licence" className="bg-white text-gray-950 text-center py-3 rounded-xl font-bold">Licence</Link>
              <Link href="/pharmacist" className="bg-green-600 text-center py-3 rounded-xl font-bold">Pharmacist</Link>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-sm p-6 text-center">
            <img
              src={"https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(s.website)}
              alt="QR Code"
              className="w-32 h-32 mx-auto"
            />
            <p className="font-extrabold mt-3">Website QR Code</p>
            <p className="text-sm text-gray-500 break-all">{s.website}</p>
            <p className="text-xs text-gray-500 mt-1">Yehi QR counter par lagana hai</p>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-2xl font-extrabold mb-4">Store Tak Kaise Pahunchein</h2>
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
          <iframe
            title="Store Map"
            src={"https://www.google.com/maps?q=" + encodeURIComponent(s.address) + "&output=embed"}
            className="w-full h- sm:h- border-0"
            loading="lazy"
          />
          <div className="p-5 flex flex-col sm:flex-row justify-between gap-3">
            <p className="font-medium">📍 {s.address}</p>
            <a
              href={"https://www.google.com/maps/search/" + encodeURIComponent(s.address)}
              target="_blank"
              className="bg-green-600 text-white px-5 py-2.5 rounded-xl font-bold text-center shrink-0"
            >
              Rasta Dekhein
            </a>
          </div>
        </div>
        <p className="text-center text-sm text-gray-500 mt-6">
          Note: Ye dummy data hai demo ke liye, real store ka address dalte hi map badal jayega.
        </p>
      </section>
    </main>
  );
}