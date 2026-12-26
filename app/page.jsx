
"use client";

import { useState } from "react";
import { qrCodes } from "./lib/data";

import Footer from "./(publice)/component/footer";
import Header from "./(publice)/component/header";
import PharmacyInformation from "./(publice)/component/pharmacyInformation";
import MedicineStock from "./(publice)/component/MedicineStock";
import QRCodeImage from "./(publice)/component/qrcode";
import PublicQRCodeSection from "./(publice)/component/qrcode";


// ========================================
// PHARMACY DETAILS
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

  isHospitalPharmacy: false,
};

// ========================================
// MEDICINE STOCK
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

      {/* <div className="bg-green-800 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between gap-2">
          <p>📍 {pharmacy.address}</p>
          <p>🕒 Open: {pharmacy.openingHours}</p>
          <p className="font-semibold">
            Licensed Pharmacy | UP FSDA
          </p>
        </div>
      </div> */}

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
            UP{" "}
            <span className="text-green-700">
              MedCare
            </span>{" "}
            Pharmacy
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

      {/* SEPARATE PHARMACY INFORMATION COMPONENT */}

      <PharmacyInformation />

      {/* MEDICINE STOCK */}










      <MedicineStock

      />








      {/* SEARCH */}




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

      <PublicQRCodeSection />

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
































