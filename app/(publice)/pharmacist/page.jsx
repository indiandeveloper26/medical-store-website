import Link from "next/link";
import { pharmacists, storeData } from "../../lib/data";


export default function page() {
  const main = pharmacists.find((p) => p.isMain) || pharmacists[0];

  return (
    <main className="min-h-screen bg-[#f6fbf7] p-4 sm:p-6 lg:p-10">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="text-green-700 font-bold">← Home Par Wapas</Link>

        {/* Header */}
        <div className="bg-green-700 text-white rounded-3xl p-6 sm:p-8 mt-5">
          <p className="text-green-100 font-medium">Uttar Pradesh FSDA Compliance</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">Registered Pharmacist</h1>
          <p className="mt-2 text-green-100">
            {storeData.storeName}, {storeData.city} | Licence No: {storeData.licence.form20}
          </p>
        </div>

        {/* Main Pharmacist Bada Card */}
        <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <img src={main.photo} alt={main.name} className="w-44 h-44 rounded-3xl object-cover mx-auto shadow-lg" />
            <span className="inline-block bg-green-600 text-white text-sm font-bold px-4 py-1 rounded-full mt-4">
              ✓ Main Pharmacist
            </span>
            <h2 className="text-2xl font-extrabold mt-3">{main.name}</h2>
            <p className="text-gray-500">{main.qualification} | {main.experience} Experience</p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xl font-extrabold mb-3">Pharmacist Details</h3>
            {[
              ["Naam", main.name],
              ["Qualification", main.qualification],
              ["Registration No.", main.registrationNo],
              ["Pharmacy Council", main.council],
              ["Registration Valid Till", main.regValidTill],
              ["Experience", main.experience],
              ["Store Timing", main.timing],
              ["Shift", main.shift],
              ["Mobile", main.mobile],
              ["Email", main.email],
              ["Language", main.languages.join(", ")],
              ["Store Name", storeData.storeName],
              ["Store Address", storeData.address],
            ].map(([label, value]) => (
              <div key={label} className="grid sm:grid-cols-2 gap-1 py-2.5 border-b">
                <p className="text-gray-500 font-medium">{label}</p>
                <p className="font-bold break-words">{value}</p>
              </div>
            ))}
            <p className="bg-green-50 border border-green-200 rounded-2xl p-4 mt-5 text-sm">
              {main.about}
            </p>
            <div className="flex flex-wrap gap-3 mt-5">
              <a href={"tel:" + main.mobile} className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold">Call Karein</a>
              <Link href="/licence" className="bg-white border border-green-600 text-green-700 px-6 py-3 rounded-xl font-bold">Licence Dekhein</Link>
            </div>
          </div>
        </div>

        {/* Saare Pharmacist */}
        <h3 className="text-2xl font-extrabold mt-10 mb-4">Store Ke Saare Pharmacist</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {pharmacists.map((p) => (
            <div key={p.id} className="bg-white rounded-3xl shadow-sm p-5 text-center">
              <img src={p.photo} alt={p.name} className="w-28 h-28 rounded-full object-cover mx-auto" />
              <h4 className="font-extrabold text-xl mt-3">{p.name}</h4>
              <p className="text-gray-500">{p.qualification} | {p.experience}</p>
              <span className="inline-block bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full mt-2">
                {p.shift}
              </span>
              <div className="text-left text-sm mt-4 space-y-2 bg-gray-50 rounded-2xl p-4">
                <p><b>Reg. No:</b> {p.registrationNo}</p>
                <p><b>Valid Till:</b> {p.regValidTill}</p>
                <p><b>Timing:</b> {p.timing}</p>
                <p><b>Mobile:</b> {p.mobile}</p>
              </div>
              <p className="text-sm text-gray-600 mt-3">{p.about}</p>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Note: Ye dummy data hai demo ke liye. Real me pharmacist ki asli photo, naam aur registration number dalna hai.
        </p>
      </div>
    </main>
  );
}