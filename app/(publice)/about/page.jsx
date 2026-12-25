import Link from "next/link";
import { aboutData, pharmacists, storeData } from "../../lib/data";


export default function AboutPage() {
  const s = storeData;
  const a = aboutData;
  const main = pharmacists[0];

  return (
    <main className="min-h-screen bg-[#f6fbf7]">
      {/* Hero */}
      <section className="bg-green-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <Link href="/" className="text-green-100 font-bold">← Home Par Wapas</Link>
          <div className="grid lg:grid-cols-2 gap-8 items-center mt-6">
            <div>
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
                Since {a.since} | {s.city}, UP
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mt-4">
                {a.heading}
              </h1>
              <p className="text-xl text-green-100 font-medium mt-2">{a.subHeading}</p>
              <p className="mt-4 text-green-50 leading-relaxed">{a.story}</p>
              <div className="flex flex-wrap gap-3 mt-6">
                <a href={"tel:" + s.mobile} className="bg-white text-green-800 px-6 py-3 rounded-xl font-extrabold">
                  Call Karein
                </a>
                <Link href="/licence" className="border border-white px-6 py-3 rounded-xl font-bold">
                  Licence Dekhein
                </Link>
              </div>
            </div>
            <img src={a.photo} alt={s.storeName} className="rounded-3xl w-full h- sm:h- object-cover shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6">
        <div className="bg-white rounded-3xl shadow-lg grid grid-cols-2 lg:grid-cols-4 overflow-hidden">
          {[
            [a.since + " Se", "Seva Me"],
            [a.totalCustomers, "Khush Grahak"],
            [a.totalMedicines, "Dawaiyan Stock Me"],
            [a.rating + " ★", a.totalReviews + " Reviews"],
          ].map(([num, label]) => (
            <div key={label} className="p-5 sm:p-6 text-center border">
              <p className="text-2xl sm:text-3xl font-extrabold text-green-700">{num}</p>
              <p className="text-sm text-gray-500 font-medium mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Vision */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-2 gap-5">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm">
          <p className="text-4xl">🎯</p>
          <h2 className="text-2xl font-extrabold mt-3">Hamara Mission</h2>
          <p className="text-gray-600 mt-2 leading-relaxed">{a.mission}</p>
        </div>
        <div className="bg-gray-950 text-white rounded-3xl p-6 sm:p-8 shadow-sm">
          <p className="text-4xl">👁️</p>
          <h2 className="text-2xl font-extrabold mt-3">Hamara Vision</h2>
          <p className="text-gray-300 mt-2 leading-relaxed">{a.vision}</p>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <h2 className="text-3xl font-extrabold text-center">Hamari Services</h2>
        <p className="text-center text-gray-500 mt-2">Jo suvidha aapko hamare store par milegi</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-7">
          {a.services.map((item) => (
            <div key={item.title} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md">
              <p className="text-4xl">{item.icon}</p>
              <h3 className="font-extrabold text-lg mt-3">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-1 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us + Photo */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 grid lg:grid-cols-2 gap-8 items-center">
        <img src={a.photo2} alt="Pharmacy" className="rounded-3xl w-full h- sm:h- object-cover shadow-xl" />
        <div>
          <h2 className="text-3xl font-extrabold">Hum Par Bharosa Kyun Karein?</h2>
          <div className="mt-5 space-y-3">
            {a.whyUs.map((point) => (
              <p key={point} className="bg-white rounded-2xl px-4 py-3 shadow-sm font-medium">
                <span className="text-green-700 font-extrabold">✓ </span>{point}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Owner / Pharmacist */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
        <div className="bg-green-700 text-white rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center">
          <img src={main.photo} alt={main.name} className="w-32 h-32 rounded-3xl object-cover shrink-0" />
          <div className="text-center md:text-left">
            <p className="text-green-100 font-medium">Store Owner / Main Pharmacist</p>
            <h3 className="text-2xl font-extrabold mt-1">{main.name}, {main.qualification}</h3>
            <p className="text-green-100 mt-1">
              Reg. No: {main.registrationNo} | {main.experience} Experience | Licence: {s.licence.form20}
            </p>
            <p className="mt-3 text-green-50">
              “Dawai ke mamle me bharosa sabse badi cheez hai. Isiliye hamara licence, pharmacist aur stock, sab website par saaf dikhai deta hai.”
            </p>
          </div>
          <Link href="/pharmacist" className="bg-white text-green-800 px-6 py-3 rounded-xl font-extrabold shrink-0">
            Pharmacist Page
          </Link>
        </div>
      </section>

      {/* Address */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-extrabold text-lg">📍 Address</h4>
            <p className="text-gray-600 mt-2">{s.address}</p>
          </div>
          <div>
            <h4 className="font-extrabold text-lg">🕐 Timing</h4>
            <p className="text-gray-600 mt-2">{s.timing}<br />{s.openDays}</p>
          </div>
          <div>
            <h4 className="font-extrabold text-lg">📞 Sampark</h4>
            <p className="text-gray-600 mt-2">{s.mobile}<br />{s.email}</p>
          </div>
        </div>
        <p className="text-center text-sm text-gray-500 mt-6">
          Note: Ye dummy data hai demo ke liye, real store ka data baad me dalna hai.
        </p>
      </section>
    </main>
  );
}