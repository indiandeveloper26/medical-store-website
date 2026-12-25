// "use client";
// import { useState } from "react";

// const medicines = [
//   { name: "Paracetamol 650mg", brand: "Calpol", stock: true },
//   { name: "Azithromycin 500mg", brand: "Azee", stock: true },
//   { name: "Cetirizine 10mg", brand: "Okacet", stock: true },
//   { name: "Omeprazole 20mg", brand: "Omez", stock: false },
//   { name: "Metformin 500mg", brand: "Glycomet", stock: true },
//   { name: "Amoxicillin 250mg", brand: "【entity-Mox¦canonical_name=Mox】", stock: true },
// ];

// export default function page() {
//   const [search, setSearch] = useState("");
//   const filtered = medicines.filter((m) =>
//     m.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <main className="min-h-screen bg-[#f6fbf7] text-gray-900">
//       {/* Top Bar */}
//       <div className="bg-green-700 text-white text-xs sm:text-sm">
//         <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between gap-2">
//           <p>MG Road, Lucknow, UP</p>
//           <p>Open: 8 AM - 10 PM</p>
//           <p className="font-semibold">Lic. No: UP3220B000123 / UP3221B000123</p>
//         </div>
//       </div>


//       {/* Hero */}
//       <section id="home" className="max-w-7xl mx-auto px-4 py-8 lg:py-14 grid lg:grid-cols-2 gap-8 items-center">
//         <div>
//           <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">UP FSDA Compliant Website</span>
//           <h2 className="text-4xl sm:text-5xl font-extrabold mt-4 leading-tight">
//             Aapke Sheher Ka <span className="text-green-700">Bharosemand</span> Medical Store
//           </h2>
//           <p className="mt-4 text-gray-600 text-lg">
//             Licensed pharmacy, registered pharmacist aur weekly updated medicine stock, sab ek jagah.
//           </p>
//           <div className="flex flex-wrap gap-3 mt-6">
//             <a href="#stock" className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold">Medicine Stock Dekhein</a>
//             <a href="https://wa.me/919999999999" className="bg-white border border-green-600 text-green-700 px-6 py-3 rounded-xl font-bold">WhatsApp Karein</a>
//           </div>
//           <div className="grid grid-cols-3 gap-3 mt-8 text-center">
//             <div className="bg-white p-3 rounded-xl shadow-sm"><b>Form 20, 21</b><p className="text-xs text-gray-500">Drug Licence</p></div>
//             <div className="bg-white p-3 rounded-xl shadow-sm"><b>Weekly</b><p className="text-xs text-gray-500">Stock Update</p></div>
//             <div className="bg-white p-3 rounded-xl shadow-sm"><b>QR Code</b><p className="text-xs text-gray-500">Counter Par</p></div>
//           </div>
//         </div>

//         <div className="relative">
//           <img src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900" alt="Medical Store" className="rounded-3xl w-full h- sm:h- object-cover shadow-xl" />
//           <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white rounded-2xl p-4 shadow-lg flex gap-3 items-center">
//             <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200" alt="Pharmacist" className="w-14 h-14 rounded-full object-cover" />
//             <div>
//               <p className="font-bold">【entity-Rahul Sharma¦canonical_name=Rahul Sharma】, B.Pharm</p>
//               <p className="text-sm text-gray-500">Reg. No: UP-PC-12345</p>
//               <p className="text-sm text-green-700 font-semibold">Registered Pharmacist Available</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stock */}
//       <section id="stock" className="max-w-7xl mx-auto px-4 py-8">
//         <div className="flex flex-col sm:flex-row justify-between gap-4">
//           <div>
//             <h3 className="text-3xl font-extrabold">Medicine Stock</h3>
//             <p className="text-gray-500">Last Updated: 25 Dec 2026</p>
//           </div>
//           <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Dawai ka naam search karein..." className="border rounded-xl px-4 py-3 w-full sm:w-80 bg-white outline-none focus:ring-2 ring-green-500" />
//         </div>

//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
//           {filtered.map((m, i) => (
//             <div key={i} className="bg-white rounded-2xl p-5 shadow-sm flex justify-between">
//               <div>
//                 <h4 className="font-bold">{m.name}</h4>
//                 <p className="text-sm text-gray-500">{m.brand}</p>
//               </div>
//               <span className={m.stock ? "h-fit bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold" : "h-fit bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold"}>
//                 {m.stock ? "In Stock" : "Out of Stock"}
//               </span>
//             </div>
//           ))}
//         </div>
//         {filtered.length === 0 && <p className="text-center py-8 text-gray-500">Ye dawai list me nahi mili, call karke puchein.</p>}
//       </section>

//       {/* Licence + Pharmacist */}
//       <section className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-5">
//         <div id="licence" className="bg-white rounded-3xl p-6 shadow-sm">
//           <h3 className="text-2xl font-extrabold mb-4">Licence Details</h3>
//           <div className="space-y-3 text-">
//             <p><b>Store Name:</b> Sharma Medical Store</p>
//             <p><b>Licence Holder:</b> Rahul Sharma</p>
//             <p><b>Form 20:</b> UP3220B000123</p>
//             <p><b>Form 21:</b> UP3221B000123</p>
//             <p><b>Address:</b> Shop No. 12, MG Road, Lucknow, UP - 226001</p>
//           </div>
//         </div>

//         <div id="pharmacist" className="bg-green-700 text-white rounded-3xl p-6 shadow-sm flex gap-5">
//           <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300" alt="Pharmacist" className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover" />
//           <div>
//             <h3 className="text-2xl font-extrabold">Our Pharmacist</h3>
//             <p className="mt-2 font-bold text-lg">Rahul Sharma</p>
//             <p>B.Pharm</p>
//             <p>Registration No: UP-PC-12345</p>
//             <p className="mt-2 text-green-100 text-sm">Dawai sirf registered pharmacist ki dekh-rekh me di jati hai.</p>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-gray-950 text-white mt-8">
//         <div className="max-w-7xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8">
//           <div>
//             <h4 className="font-extrabold text-xl">Sharma Medical Store</h4>
//             <p className="text-gray-400 mt-2">MG Road, Lucknow, UP</p>
//             <p className="text-gray-400">Mobile: +91 99999 99999</p>
//           </div>
//           <div>
//             <h4 className="font-bold">Timing</h4>
//             <p className="text-gray-400 mt-2">Monday - Sunday<br />8:00 AM - 10:00 PM</p>
//           </div>
//           <div className="flex sm:justify-end gap-4 items-center">
//             <img src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=https://example.com" alt="QR Code" className="w-28 h-28 bg-white p-2 rounded-xl" />
//             <p className="text-sm text-gray-300">Counter par<br /><b className="text-white">QR Scan Karein</b><br />Licence aur stock dekhein</p>
//           </div>
//         </div>
//       </footer>

//       {/* Mobile Bottom Button */}
//       <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 grid grid-cols-2 gap-3 md:hidden z-50">
//         <a href="tel:+919999999999" className="bg-green-600 text-white text-center py-3 rounded-xl font-bold">Call Karein</a>
//         <a href="https://wa.me/919999999999" className="bg-green-100 text-green-800 text-center py-3 rounded-xl font-bold">WhatsApp</a>
//       </div>
//       <div className="h-20 md:hidden" />
//     </main>
//   );
// }










"use client";
import { useState } from "react";
import { qrCodes } from "../app/lib/data";

import Footer from "./(publice)/component/footer"
import Header from "./(publice)/component/header";

const medicines = [
  { name: "Paracetamol 650mg", brand: "Calpol", stock: true },
  { name: "Azithromycin 500mg", brand: "Azee", stock: true },
  { name: "Cetirizine 10mg", brand: "Okacet", stock: true },
  { name: "Omeprazole 20mg", brand: "Omez", stock: false },
  { name: "Metformin 500mg", brand: "Glycomet", stock: true },
  { name: "Amoxicillin 250mg", brand: "【entity-Mox¦canonical_name=Mox】", stock: true },
];

export default function Page() {
  const [search, setSearch] = useState("");
  const filtered = medicines.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  // Admin me jo QR Public ON hai, sirf wahi homepage par dikhega
  const publicQr = qrCodes.filter((q) => q.showPublic);
  const mainQr = publicQr[0];

  const qrImage = (value, size = 400) =>
    "https://api.qrserver.com/v1/create-qr-code/?size=" +
    size + "x" + size +
    "&margin=10&data=" + encodeURIComponent(value);

  return (
    <main className="min-h-screen bg-[#f6fbf7] text-gray-900">
      {/* Top Bar */}
      <div className="bg-green-700 text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 py-2 flex flex-wrap justify-between gap-2">
          <p>MG Road, Lucknow, UP</p>
          <p>Open: 8 AM - 10 PM</p>
          <p className="font-semibold">Lic. No: UP3220B000123 / UP3221B000123</p>
        </div>
      </div>

      <Header/>

      {/* Hero */}
      <section id="home" className="max-w-7xl mx-auto px-4 py-8 lg:py-14 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
            UP FSDA Compliant Website
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold mt-4 leading-tight">
            Aapke Sheher Ka <span className="text-green-700">Bharosemand</span> Medical Store
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Licensed pharmacy, registered pharmacist aur weekly updated medicine stock, sab ek jagah.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href="#stock" className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold">
              Medicine Stock Dekhein
            </a>
            <a href="https://wa.me/919999999999" className="bg-white border border-green-600 text-green-700 px-6 py-3 rounded-xl font-bold">
              WhatsApp Karein
            </a>
            <a href="#qr-code" className="bg-gray-950 text-white px-6 py-3 rounded-xl font-bold">
              QR Code Dekhein
            </a>
          </div>
          <div className="grid grid-cols-3 gap-3 mt-8 text-center">
            <div className="bg-white p-3 rounded-xl shadow-sm">
              <b>Form 20, 21</b>
              <p className="text-xs text-gray-500">Drug Licence</p>
            </div>
            <div className="bg-white p-3 rounded-xl shadow-sm">
              <b>Weekly</b>
              <p className="text-xs text-gray-500">Stock Update</p>
            </div>
            <div className="bg-white p-3 rounded-xl shadow-sm">
              <b>{publicQr.length} QR Code</b>
              <p className="text-xs text-gray-500">Counter Par</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=900"
            alt="Medical Store"
            className="rounded-3xl w-full h-80 sm:h-96 object-cover shadow-xl"
          />
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white rounded-2xl p-4 shadow-lg flex gap-3 items-center">
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200"
              alt="Pharmacist"
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <p className="font-bold">【entity-Rahul Sharma¦canonical_name=Rahul Sharma】, B.Pharm</p>
              <p className="text-sm text-gray-500">Reg. No: UP-PC-12345</p>
              <p className="text-sm text-green-700 font-semibold">Registered Pharmacist Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stock */}
      <section id="stock" className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <h3 className="text-3xl font-extrabold">Medicine Stock</h3>
            <p className="text-gray-500">Last Updated: 25 Dec 2026</p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Dawai ka naam search karein..."
            className="border rounded-xl px-4 py-3 w-full sm:w-80 bg-white outline-none focus:ring-2 ring-green-500"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          {filtered.map((m, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 shadow-sm flex justify-between gap-3">
              <div>
                <h4 className="font-bold">{m.name}</h4>
                <p className="text-sm text-gray-500">{m.brand}</p>
              </div>
              <span className={m.stock
                ? "h-fit bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold shrink-0"
                : "h-fit bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold shrink-0"}>
                {m.stock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center py-8 text-gray-500">Ye dawai list me nahi mili, call karke puchein.</p>
        )}
      </section>

      {/* Licence + Pharmacist */}
      <section className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-5">
        <div id="licence" className="bg-white rounded-3xl p-6 shadow-sm">
          <h3 className="text-2xl font-extrabold mb-4">Licence Details</h3>
          <div className="space-y-3">
            <p><b>Store Name:</b> Sharma Medical Store</p>
            <p><b>Licence Holder:</b> Rahul Sharma</p>
            <p><b>Form 20:</b> UP3220B000123</p>
            <p><b>Form 21:</b> UP3221B000123</p>
            <p><b>Address:</b> Shop No. 12, MG Road, Lucknow, UP - 226001</p>
          </div>
        </div>

        <div id="pharmacist" className="bg-green-700 text-white rounded-3xl p-6 shadow-sm flex gap-5">
          <img
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300"
            alt="Pharmacist"
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover shrink-0"
          />
          <div>
            <h3 className="text-2xl font-extrabold">Our Pharmacist</h3>
            <p className="mt-2 font-bold text-lg">Rahul Sharma</p>
            <p>B.Pharm</p>
            <p>Registration No: UP-PC-12345</p>
            <p className="mt-2 text-green-100 text-sm">
              Dawai sirf registered pharmacist ki dekh-rekh me di jati hai.
            </p>
          </div>
        </div>
      </section>

      {/* QR CODE - Admin se aaya hua */}
      <section id="qr-code" className="bg-gray-950 text-white mt-8 py-14">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <p className="text-green-400 font-extrabold text-sm">SCAN KAREIN</p>
            <h3 className="text-3xl sm:text-4xl font-extrabold mt-2">QR Code Scan Karo, Kaam Asan</h3>
            <p className="text-gray-400 mt-2">Mobile camera se scan karo, seedha khul jayega</p>
          </div>

          {publicQr.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
              {publicQr.map((q) => (
                <div key={q.id} className="bg-white text-gray-900 rounded-3xl p-6 text-center">
                  <img src={qrImage(q.value)} alt={q.title} className="w-44 h-44 mx-auto" />
                  <span className="inline-block bg-green-100 text-green-800 text-xs font-extrabold px-3 py-1 rounded-full mt-4">
                    {q.type}
                  </span>
                  <h4 className="font-extrabold text-lg mt-2">{q.title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{q.note}</p>
                  <a href={q.value} target="_blank"
                    className="inline-block bg-green-600 text-white px-6 py-2.5 rounded-full font-bold text-sm mt-4">
                    Bina Scan Kholo
                  </a>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-400 mt-10">
              Abhi koi QR public nahi hai. Admin me QR bana ke Public ON karo.
            </p>
          )}
        </div>
      </section>

      <Footer />
      {/* Mobile Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 grid grid-cols-2 gap-3 md:hidden z-50">
        <a href="tel:+919999999999" className="bg-green-600 text-white text-center py-3 rounded-xl font-bold">
          Call Karein
        </a>
        <a href="https://wa.me/919999999999" className="bg-green-100 text-green-800 text-center py-3 rounded-xl font-bold">
          WhatsApp
        </a>
      </div>
      <div className="h-20 md:hidden" />
    </main>
  );
}