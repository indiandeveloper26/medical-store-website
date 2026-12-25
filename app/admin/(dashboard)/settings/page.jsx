"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData } from "../../../lib/data";

export default function page() {
  const s = storeData;
  const [tab, setTab] = useState("store");

  const [store, setStore] = useState({
    storeName: s.storeName,
    tagline: s.tagline,
    owner: s.owner.name,
    mobile: s.mobile,
    whatsapp: s.mobile,
    email: s.email,
    address: s.address,
    city: s.city,
    timing: s.timing,
    website: s.website,
    gstin: s.licence.gstin,
  });

  const [options, setOptions] = useState({
    showStock: true,
    showLicence: true,
    showPharmacist: true,
    showPrice: false,
    enquiryForm: true,
    whatsappButton: true,
    callButton: true,
    homeDelivery: true,
    storeOpen: true,
  });

  const [notice, setNotice] = useState(
    "Prescription wali dawai bina prescription nahi milegi."
  );

  const toggle = (key) => {
    setOptions({ ...options, [key]: !options[key] });
  };

  const saveStore = (e) => {
    e.preventDefault();
    alert("Store settings save ho gayi");
  };

  const saveOptions = () => {
    alert("Website settings save ho gayi");
  };

  const inputClass =
    "w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500";

  const menu = [
    { id: "store", name: "Store Settings", icon: "🏪" },
    { id: "website", name: "Website Settings", icon: "🌐" },
    { id: "notice", name: "Notice / Suchna", icon: "📢" },
  ];

  const optionList = [
    ["storeOpen", "Store Khula Hai", "Band karne par website par Store Band dikhega"],
    ["showStock", "Stock Page Dikhao", "Customer dawai stock dekh sakega"],
    ["showLicence", "Licence Page Dikhao", "Form 20 / 21 website par dikhega"],
    ["showPharmacist", "Pharmacist Page Dikhao", "Pharmacist ki jankari dikhegi"],
    ["showPrice", "Dawai Ka Price Dikhao", "Abhi price nahi dikh raha hai"],
    ["enquiryForm", "Enquiry Form Chalu Rakho", "Customer website se message bhej sakega"],
    ["whatsappButton", "WhatsApp Button Dikhao", "Har page par WhatsApp button aayega"],
    ["callButton", "Call Button Dikhao", "Mobile par call button aayega"],
    ["homeDelivery", "Home Delivery", "Website par home delivery likha aayega"],
  ];

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Settings</h1>
          <p className="text-gray-500">{s.storeName} | Store aur website ki setting</p>
        </div>
        <Link href="/" className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm h-fit text-center">
          Website Dekhein
        </Link>
      </div>

      {/* Store Status */}
      <div
        className={
          options.storeOpen
            ? "bg-green-700 text-white rounded-3xl p-6 mt-6"
            : "bg-red-700 text-white rounded-3xl p-6 mt-6"
        }
      >
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold">
              {options.storeOpen ? "✓ Store Abhi Khula Hai" : "✕ Store Abhi Band Hai"}
            </h2>
            <p className="text-white/80 mt-1">
              {store.storeName} | {store.timing} | {store.mobile}
            </p>
          </div>
          <button
            onClick={() => toggle("storeOpen")}
            className="bg-white text-gray-900 px-6 py-3 rounded-xl font-extrabold h-fit shrink-0"
          >
            {options.storeOpen ? "Store Band Karo" : "Store Kholo"}
          </button>
        </div>
      </div>

      {/* Tab */}
      <div className="flex gap-2 mt-6 overflow-x-auto pb-1">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={
              tab === item.id
                ? "bg-green-600 text-white px-4 py-2.5 rounded-full font-bold shrink-0"
                : "bg-white px-4 py-2.5 rounded-full font-semibold shrink-0 shadow-sm"
            }
          >
            {item.icon} {item.name}
          </button>
        ))}
      </div>

      {/* STORE SETTINGS */}
      {tab === "store" && (
        <form onSubmit={saveStore} className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5">
          <h2 className="text-xl font-extrabold">🏪 Store Ki Jankari</h2>
          <p className="text-gray-500 text-sm mt-1">
            Ye jankari website ke har page, header aur footer me dikhegi.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div>
              <label className="font-semibold text-sm">Store Ka Naam *</label>
              <input required value={store.storeName}
                onChange={(e) => setStore({ ...store, storeName: e.target.value })}
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">Tagline</label>
              <input value={store.tagline}
                onChange={(e) => setStore({ ...store, tagline: e.target.value })}
                placeholder="Jaise: Aapki Sehat, Hamari Jimmedari"
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">Owner Ka Naam *</label>
              <input required value={store.owner}
                onChange={(e) => setStore({ ...store, owner: e.target.value })}
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">City *</label>
              <input required value={store.city}
                onChange={(e) => setStore({ ...store, city: e.target.value })}
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">Mobile Number *</label>
              <input required value={store.mobile} maxLength={10}
                onChange={(e) => setStore({ ...store, mobile: e.target.value })}
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">WhatsApp Number *</label>
              <input required value={store.whatsapp} maxLength={10}
                onChange={(e) => setStore({ ...store, whatsapp: e.target.value })}
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">Email</label>
              <input type="email" value={store.email}
                onChange={(e) => setStore({ ...store, email: e.target.value })}
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">Store Timing</label>
              <input value={store.timing}
                onChange={(e) => setStore({ ...store, timing: e.target.value })}
                placeholder="Jaise: Subah 9 - Raat 10, Roz Khula"
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">Website Link</label>
              <input value={store.website}
                onChange={(e) => setStore({ ...store, website: e.target.value })}
                className={inputClass} />
            </div>
            <div>
              <label className="font-semibold text-sm">GSTIN</label>
              <input value={store.gstin}
                onChange={(e) => setStore({ ...store, gstin: e.target.value })}
                className={inputClass} />
            </div>
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">Poora Address *</label>
              <textarea required rows={3} value={store.address}
                onChange={(e) => setStore({ ...store, address: e.target.value })}
                className={inputClass} />
            </div>
          </div>

          <button className="w-full bg-green-600 text-white py-4 rounded-xl font-extrabold mt-6">
            Store Settings Save Karein
          </button>
        </form>
      )}

      {/* WEBSITE SETTINGS */}
      {tab === "website" && (
        <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5">
          <h2 className="text-xl font-extrabold">🌐 Website Par Kya Dikhe</h2>
          <p className="text-gray-500 text-sm mt-1">
            Switch on/off karke website ke page aur button chalu band karo.
          </p>

          <div className="divide-y mt-4">
            {optionList.map(([key, title, desc]) => (
              <div key={key} className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-bold">{title}</p>
                  <p className="text-sm text-gray-500">{desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(key)}
                  className={
                    options[key]
                      ? "w-14 h-8 rounded-full bg-green-600 p-1 shrink-0 transition"
                      : "w-14 h-8 rounded-full bg-gray-300 p-1 shrink-0 transition"
                  }
                >
                  <span
                    className={
                      options[key]
                        ? "block w-6 h-6 bg-white rounded-full translate-x-6 transition"
                        : "block w-6 h-6 bg-white rounded-full transition"
                    }
                  />
                </button>
              </div>
            ))}
          </div>

          <button onClick={saveOptions} className="w-full bg-green-600 text-white py-4 rounded-xl font-extrabold mt-4">
            Website Settings Save Karein
          </button>
        </div>
      )}

      {/* NOTICE */}
      {tab === "notice" && (
        <div className="mt-5 space-y-5">
          <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-extrabold">📢 Website Par Notice</h2>
            <p className="text-gray-500 text-sm mt-1">
              Ye suchna website ke home page par upar dikhegi.
            </p>
            <textarea
              rows={4}
              value={notice}
              onChange={(e) => setNotice(e.target.value)}
              placeholder="Jaise: Kal store band rahega..."
              className={inputClass + " mt-5"}
            />
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <button onClick={() => alert("Notice save ho gaya")}
                className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold">
                Notice Save Karein
              </button>
              <button onClick={() => setNotice("")}
                className="bg-gray-100 px-8 py-4 rounded-xl font-bold">
                Notice Hatao
              </button>
            </div>
          </div>

          {notice && (
            <div className="bg-yellow-100 border border-yellow-300 rounded-3xl p-5">
              <p className="text-xs font-extrabold text-yellow-800">WEBSITE PAR AISE DIKHEGA</p>
              <p className="font-bold mt-2">📢 {notice}</p>
            </div>
          )}

          <div className="bg-white rounded-3xl shadow-sm p-6">
            <h3 className="font-extrabold">Jaldi Notice Lagao</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {[
                "Aaj store raat 10 baje tak khula hai.",
                "Kal store band rahega.",
                "Prescription wali dawai bina prescription nahi milegi.",
                "Home delivery subah 9 se raat 9 tak hai.",
              ].map((text) => (
                <button key={text} onClick={() => setNotice(text)}
                  className="bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold text-left">
                  {text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Abhi dummy hai, refresh karne par purani setting wapas aayegi.
        Real save ke liye 【entity-MongoDB¦canonical_name=MongoDB】 jodna padega, fir website par bhi yehi setting chalegi.
      </div>
    </div>
  );
}