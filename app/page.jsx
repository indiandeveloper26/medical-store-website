
"use client";

import { useState } from "react";
import { qrCodes } from "../app/lib/data";

import Footer from "./(publice)/component/footer";
import Header from "./(publice)/component/header";

// ========================================
// PHARMACY DETAILS
// Replace sample details with actual licence details
// ========================================

const pharmacy = {
  name: "Sharma Medical Store",
  licenceHolder: "Rahul Sharma",

  licences: [
    { form: "Form 20", number: "UP3220B000123" },
    { form: "Form 21", number: "UP3221B000123" },
  ],

  address: "Shop No. 12, MG Road, Lucknow, Uttar Pradesh - 226001",

  phone: "+919999999999",
  whatsapp: "919999999999",
  email: "info@example.com",

  openingHours: "8:00 AM - 10:00 PM",
  weeklyOff: "Sunday",

  pharmacist: {
    name: "Rahul Sharma",
    qualification: "B.Pharm",
    registrationNumber: "UP-PC-12345",
    photo:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400",
  },

  website: "https://www.example.com",

  // Set true ONLY for a hospital/in-patient pharmacy
  isHospitalPharmacy: false,
};

// ========================================
// MEDICINE STOCK
// Update this data every week
// ========================================

const stockLastUpdated = "25 December 2026";

const medicines = [
  {
    name: "Paracetamol 650mg",
    generic: "Paracetamol",
    brand: "Calpol",
    manufacturer: "GlaxoSmithKline",
    stock: true,
  },
  {
    name: "Azithromycin 500mg",
    generic: "Azithromycin",
    brand: "Azee",
    manufacturer: "Cipla",
    stock: true,
  },
  {
    name: "Cetirizine 10mg",
    generic: "Cetirizine",
    brand: "Okacet",
    manufacturer: "Cipla",
    stock: true,
  },
  {
    name: "Omeprazole 20mg",
    generic: "Omeprazole",
    brand: "Omez",
    manufacturer: "Dr. Reddy's",
    stock: false,
  },
  {
    name: "Metformin 500mg",
    generic: "Metformin",
    brand: "Glycomet",
    manufacturer: "USV",
    stock: true,
  },
  {
    name: "Amoxicillin 250mg",
    generic: "Amoxicillin",
    brand: "Mox",
    manufacturer: "Update manufacturer",
    stock: true,
  },
];

// ========================================
// MAIN PAGE
// ========================================

export default function Page() {
  const [search, setSearch] = useState("");

  const filtered = medicines.filter((m) =>
    `${m.name} ${m.generic} ${m.brand} ${m.manufacturer}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Only Admin-enabled public QR codes
  const publicQr = qrCodes.filter((q) => q.showPublic);

  const availableStock = medicines.filter((m) => m.stock).length;

  const qrImage = (value, size = 400) =>
    `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=12&data=${encodeURIComponent(value)}`;

  return (
    <main className="min-h-screen bg-[#f6fbf7] text-gray-900">

      {/* TOP INFORMATION BAR */}

      <div className="bg-green-800 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between gap-2">
          <p>📍 {pharmacy.address}</p>
          <p>🕒 Open: {pharmacy.openingHours}</p>
          <p className="font-semibold">
            Licensed Pharmacy | UP FSDA
          </p>
        </div>
      </div>

      <Header />

      {/* HERO SECTION */}

      <section
        id="home"
        className="max-w-7xl mx-auto px-4 py-10 lg:py-16 grid lg:grid-cols-2 gap-10 items-center"
      >
        <div>
          <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-xs sm:text-sm font-bold">
            ✓ Pharmacy Information Portal
          </span>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-5 leading-tight">
            Aapke Sheher Ka{" "}
            <span className="text-green-700">
              Bharosemand
            </span>{" "}
            Medical Store
          </h1>

          <p className="mt-5 text-gray-600 text-base sm:text-lg leading-relaxed">
            Hamare medical store ki licence details,
            registered pharmacist aur medicine stock
            ki information ek hi jagah dekhein.
            Transparent Pharmacy Information for Everyone.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">
            <a
              href="#stock"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold transition"
            >
              View Medicine Stock
            </a>

            <a
              href={`https://wa.me/${pharmacy.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-green-600 text-green-700 px-6 py-3 rounded-xl font-bold"
            >
              WhatsApp Us
            </a>

            <a
              href="#qr-code"
              className="bg-gray-950 text-white px-6 py-3 rounded-xl font-bold"
            >
              Scan QR Code
            </a>
          </div>

          {/* QUICK STATS */}

          <div className="grid grid-cols-3 gap-3 mt-9 text-center">
            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <b className="text-green-700">20 / 21</b>
              <p className="text-xs text-gray-500 mt-1">
                Drug Licence
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <b className="text-green-700">Weekly</b>
              <p className="text-xs text-gray-500 mt-1">
                Stock Update
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm">
              <b className="text-green-700">
                {publicQr.length}
              </b>
              <p className="text-xs text-gray-500 mt-1">
                Public QR Codes
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900"
            alt="Medical Store"
            className="rounded-3xl w-full h-80 sm:h-[450px] object-cover shadow-xl"
          />

          <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-lg flex gap-3 items-center">
            <img
              src={pharmacy.pharmacist.photo}
              alt="Registered Pharmacist"
              className="w-14 h-14 rounded-full object-cover"
            />

            <div>
              <p className="font-bold">
                {pharmacy.pharmacist.name}
              </p>

              <p className="text-sm text-gray-500">
                {pharmacy.pharmacist.qualification}
              </p>

              <p className="text-sm text-green-700 font-semibold">
                Registered Pharmacist
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHARMACY INFORMATION */}

      <section
        id="licence"
        className="max-w-7xl mx-auto px-4 py-10"
      >
        <div className="text-center mb-8">
          <span className="text-green-700 font-bold text-sm">
            PHARMACY TRANSPARENCY
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
            Pharmacy Information
          </h2>

          <p className="text-gray-500 mt-2">
            Medical store ki important registration details.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {/* STORE NAME */}

          <div className="bg-white p-6 rounded-3xl shadow-sm">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl">
              🏥
            </div>

            <h3 className="font-bold text-lg mt-4">
              Pharmacy / Store Name
            </h3>

            <p className="text-green-700 font-bold mt-2">
              {pharmacy.name}
            </p>

            <p className="text-sm text-gray-500 mt-1">
              Licence Holder: {pharmacy.licenceHolder}
            </p>
          </div>

          {/* LICENCE NUMBERS */}

          <div className="bg-white p-6 rounded-3xl shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
              📋
            </div>

            <h3 className="font-bold text-lg mt-4">
              Drug Licence Details
            </h3>

            {pharmacy.licences.map((licence) => (
              <div
                key={licence.form}
                className="flex justify-between gap-2 mt-3 text-sm"
              >
                <span className="text-gray-500">
                  {licence.form}
                </span>

                <b className="text-gray-800 break-all text-right">
                  {licence.number}
                </b>
              </div>
            ))}
          </div>

          {/* ADDRESS */}

          <div className="bg-white p-6 rounded-3xl shadow-sm">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-2xl">
              📍
            </div>

            <h3 className="font-bold text-lg mt-4">
              Licensed Premises Address
            </h3>

            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
              {pharmacy.address}
            </p>
          </div>

          {/* PHARMACIST */}

          <div
            id="pharmacist"
            className="bg-white p-6 rounded-3xl shadow-sm md:col-span-2 lg:col-span-3"
          >
            <h3 className="font-extrabold text-xl mb-5">
              Registered Pharmacist Details
            </h3>

            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
              <img
                src={pharmacy.pharmacist.photo}
                alt="Pharmacist Photograph"
                className="w-32 h-32 rounded-2xl object-cover"
              />

              <div className="text-center sm:text-left">
                <h4 className="font-extrabold text-xl">
                  {pharmacy.pharmacist.name}
                </h4>

                <p className="text-gray-600 mt-2">
                  Qualification:{" "}
                  <b>{pharmacy.pharmacist.qualification}</b>
                </p>

                <p className="text-gray-600 mt-1">
                  Registration Number:{" "}
                  <b>{pharmacy.pharmacist.registrationNumber}</b>
                </p>

                <span className="inline-block mt-3 bg-green-100 text-green-800 px-4 py-2 rounded-full text-xs font-bold">
                  Registered Pharmacist Information
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* MEDICINE STOCK */}

      <section
        id="stock"
        className="max-w-7xl mx-auto px-4 py-12"
      >
        <div className="flex flex-col lg:flex-row justify-between gap-5">
          <div>
            <span className="text-green-700 font-bold text-sm">
              PUBLIC MEDICINE INFORMATION
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">
              Medicine Stock
            </h2>

            <p className="text-gray-500 mt-2">
              Medicines ki availability aur details check karein.
            </p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm">
            <p className="text-xs text-gray-500">
              Last Stock Update
            </p>

            <p className="font-bold text-green-700 mt-1">
              {stockLastUpdated}
            </p>
          </div>
        </div>

        {/* STOCK SUMMARY */}

        <div className="grid grid-cols-2 gap-4 mt-7">
          <div className="bg-green-50 border border-green-100 rounded-2xl p-4">
            <p className="text-sm text-gray-600">
              Available Medicines
            </p>

            <h3 className="text-3xl font-extrabold text-green-700 mt-1">
              {availableStock}
            </h3>
          </div>

          <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
            <p className="text-sm text-gray-600">
              Currently Unavailable
            </p>

            <h3 className="text-3xl font-extrabold text-red-600 mt-1">
              {medicines.length - availableStock}
            </h3>
          </div>
        </div>

        {/* SEARCH */}

        <div className="mt-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by medicine, generic or brand name..."
            className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* MEDICINE CARDS */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-7">
          {filtered.map((m, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
            >
              <div className="flex justify-between items-start gap-3">
                <div>
                  <h3 className="font-extrabold">
                    {m.name}
                  </h3>

                  <p className="text-sm text-green-700 mt-1">
                    Brand: {m.brand}
                  </p>
                </div>

                <span
                  className={
                    m.stock
                      ? "bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold shrink-0"
                      : "bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold shrink-0"
                  }
                >
                  {m.stock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="border-t mt-4 pt-4 space-y-2 text-sm">
                <p className="text-gray-600">
                  Generic / Salt:{" "}
                  <b className="text-gray-900">{m.generic}</b>
                </p>

                <p className="text-gray-600">
                  Manufacturer:{" "}
                  <b className="text-gray-900">
                    {m.manufacturer}
                  </b>
                </p>
              </div>

              <a
                href={`https://wa.me/${pharmacy.whatsapp}?text=${encodeURIComponent(
                  `Hello, I want to enquire about ${m.name} (${m.brand}). Please confirm current availability.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center bg-green-50 hover:bg-green-100 text-green-800 font-bold rounded-xl py-3 mt-4 text-sm"
              >
                Enquire on WhatsApp
              </a>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center bg-white rounded-2xl p-10 mt-6">
            <p className="text-gray-500">
              No medicine found. Kripya store se contact karein.
            </p>
          </div>
        )}

        <p className="text-xs text-gray-500 mt-5">
          Note: Stock information is updated periodically.
          Please confirm availability with the pharmacy before visiting.
        </p>
      </section>

      {/* HOSPITAL PHARMACY PRICE DISCLOSURE */}
      {/* Only enabled for applicable hospital pharmacies */}

      {pharmacy.isHospitalPharmacy && (
        <section
          id="price-disclosure"
          className="max-w-7xl mx-auto px-4 py-10"
        >
          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <h2 className="text-2xl font-extrabold">
              Medicine Price Transparency
            </h2>

            <p className="text-sm text-gray-500 mt-2">
              Hospital pharmacy purchase and selling price details.
            </p>

            <div className="overflow-x-auto mt-6">
              <table className="w-full text-sm text-left">
                <thead className="bg-green-50">
                  <tr>
                    <th className="p-3">Medicine</th>
                    <th className="p-3">Manufacturer</th>
                    <th className="p-3">Generic</th>
                    <th className="p-3">Brand</th>
                    <th className="p-3">PTR</th>
                    <th className="p-3">PTC</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td
                      colSpan={6}
                      className="p-5 text-center text-gray-500"
                    >
                      Add verified purchase and selling price
                      records from your pharmacy inventory.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* PRESCRIPTION NOTICE */}

      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 sm:p-6">
          <div className="flex gap-3 items-start">
            <span className="text-2xl">⚠️</span>

            <div>
              <h3 className="font-extrabold text-amber-900">
                Important Medicine Safety Information
              </h3>

              <p className="text-sm text-amber-900/80 mt-2 leading-relaxed">
                Schedule H, H1 and X medicines must be dispensed
                only in accordance with applicable prescription
                requirements. Do not take medicines without
                appropriate medical advice. Always follow the
                instructions of your doctor and registered pharmacist.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}

      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 py-10"
      >
        <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-9">
          <div className="grid md:grid-cols-2 gap-8">

            <div>
              <span className="text-green-700 text-sm font-bold">
                GET IN TOUCH
              </span>

              <h2 className="text-3xl font-extrabold mt-2">
                Contact Our Pharmacy
              </h2>

              <p className="text-gray-500 mt-3">
                Store timings, contact number aur location
                ki information yahan available hai.
              </p>

              <div className="space-y-4 mt-7">
                <p>
                  📍 <b>Address:</b> {pharmacy.address}
                </p>

                <p>
                  📞 <b>Phone:</b> {pharmacy.phone}
                </p>

                <p>
                  ✉️ <b>Email:</b> {pharmacy.email}
                </p>

                <p>
                  🕒 <b>Opening Hours:</b> {pharmacy.openingHours}
                </p>

                <p>
                  📅 <b>Weekly Off:</b> {pharmacy.weeklyOff}
                </p>
              </div>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 flex flex-col justify-center">
              <h3 className="text-xl font-extrabold">
                Need Medicine Information?
              </h3>

              <p className="text-gray-600 text-sm mt-3">
                Call or WhatsApp our pharmacy to confirm
                medicine availability.
              </p>

              <a
                href={`tel:${pharmacy.phone}`}
                className="bg-green-600 text-white text-center py-3 rounded-xl font-bold mt-6"
              >
                Call Pharmacy
              </a>

              <a
                href={`https://wa.me/${pharmacy.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-green-600 text-green-700 text-center py-3 rounded-xl font-bold mt-3"
              >
                WhatsApp Pharmacy
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* QR CODE SECTION */}

      <section
        id="qr-code"
        className="relative overflow-hidden bg-[#071b12] text-white py-16 sm:py-20"
      >
        <div className="absolute -top-32 -right-32 w-80 h-80 bg-green-500/10 rounded-full blur-3xl" />

        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-green-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4">

          <div className="text-center max-w-2xl mx-auto">
            <span className="bg-green-500/10 border border-green-400/20 text-green-400 px-4 py-2 rounded-full text-xs font-bold">
              DIGITAL PHARMACY SERVICES
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold mt-6">
              Scan &{" "}
              <span className="text-green-400">
                Get Started
              </span>
            </h2>

            <p className="text-gray-400 mt-4">
              Scan the QR code to access our pharmacy
              information and digital services.
            </p>

            <p className="text-green-300 text-sm mt-5">
              {publicQr.length} Active Public QR Codes
            </p>
          </div>

          {publicQr.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">

              {publicQr.map((q) => (
                <div
                  key={q.id}
                  className="bg-white text-gray-900 rounded-3xl p-5 sm:p-6 text-center shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="flex justify-between items-center mb-5">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
                      {q.type}
                    </span>

                    <span className="text-green-700 text-xs font-bold">
                      ● ACTIVE
                    </span>
                  </div>

                  <div className="bg-gray-50 border rounded-2xl p-4 max-w-[260px] aspect-square mx-auto">
                    <img
                      src={qrImage(q.value, 500)}
                      alt={`QR Code ${q.title}`}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3 className="text-xl font-extrabold mt-5">
                    {q.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    {q.note}
                  </p>

                  <div className="bg-green-50 rounded-xl p-3 mt-5 text-sm text-green-800">
                    📱 Scan using your mobile camera
                  </div>

                  <a
                    href={q.value}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold mt-5 transition"
                  >
                    Open Service ↗
                  </a>
                </div>
              ))}

            </div>
          ) : (
            <div className="max-w-lg mx-auto mt-12 bg-white/5 border border-white/10 rounded-3xl p-10 text-center">
              <div className="text-5xl">▦</div>

              <h3 className="text-xl font-bold mt-5">
                No Public QR Codes
              </h3>

              <p className="text-gray-400 text-sm mt-3">
                Admin dashboard se QR create karke
                Public ON karein.
              </p>
            </div>
          )}

          {/* WEBSITE QR INFORMATION */}

          <div className="max-w-2xl mx-auto text-center mt-12 bg-white/5 border border-white/10 rounded-2xl p-5">
            <p className="text-sm font-bold text-green-300">
              OFFICIAL PHARMACY WEBSITE
            </p>

            <p className="text-gray-300 text-sm mt-2 break-all">
              {pharmacy.website}
            </p>

            <p className="text-gray-500 text-xs mt-3">
              Website information can also be accessed by
              scanning the QR code displayed at the pharmacy counter.
            </p>
          </div>

        </div>
      </section>

      {/* FOOTER */}

      <Footer />

      {/* MOBILE BOTTOM BAR */}

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200 p-3 grid grid-cols-2 gap-3 md:hidden z-50 shadow-lg">

        <a
          href={`tel:${pharmacy.phone}`}
          className="bg-green-600 text-white text-center py-3 rounded-xl font-bold"
        >
          📞 Call Karein
        </a>

        <a
          href={`https://wa.me/${pharmacy.whatsapp}`}
          className="bg-green-100 text-green-800 text-center py-3 rounded-xl font-bold"
        >
          WhatsApp
        </a>

      </div>

      <div className="h-20 md:hidden" />

    </main>
  );
}
