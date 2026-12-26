// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import { storeData } from "../../../lib/data";

// export default function page() {
//   const s = storeData;
//   const [tab, setTab] = useState("store");

//   const [store, setStore] = useState({
//     storeName: s.storeName,
//     tagline: s.tagline,
//     owner: s.owner.name,
//     mobile: s.mobile,
//     whatsapp: s.mobile,
//     email: s.email,
//     address: s.address,
//     city: s.city,
//     timing: s.timing,
//     website: s.website,
//     gstin: s.licence.gstin,
//   });

//   const [options, setOptions] = useState({
//     showStock: true,
//     showLicence: true,
//     showPharmacist: true,
//     showPrice: false,
//     enquiryForm: true,
//     whatsappButton: true,
//     callButton: true,
//     homeDelivery: true,
//     storeOpen: true,
//   });

//   const [notice, setNotice] = useState(
//     "Prescription wali dawai bina prescription nahi milegi."
//   );

//   const toggle = (key) => {
//     setOptions({ ...options, [key]: !options[key] });
//   };

//   const saveStore = (e) => {
//     e.preventDefault();
//     alert("Store settings save ho gayi");
//   };

//   const saveOptions = () => {
//     alert("Website settings save ho gayi");
//   };

//   const inputClass =
//     "w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500";

//   const menu = [
//     { id: "store", name: "Store Settings", icon: "🏪" },
//     { id: "website", name: "Website Settings", icon: "🌐" },
//     { id: "notice", name: "Notice / Suchna", icon: "📢" },
//   ];

//   const optionList = [
//     ["storeOpen", "Store Khula Hai", "Band karne par website par Store Band dikhega"],
//     ["showStock", "Stock Page Dikhao", "Customer dawai stock dekh sakega"],
//     ["showLicence", "Licence Page Dikhao", "Form 20 / 21 website par dikhega"],
//     ["showPharmacist", "Pharmacist Page Dikhao", "Pharmacist ki jankari dikhegi"],
//     ["showPrice", "Dawai Ka Price Dikhao", "Abhi price nahi dikh raha hai"],
//     ["enquiryForm", "Enquiry Form Chalu Rakho", "Customer website se message bhej sakega"],
//     ["whatsappButton", "WhatsApp Button Dikhao", "Har page par WhatsApp button aayega"],
//     ["callButton", "Call Button Dikhao", "Mobile par call button aayega"],
//     ["homeDelivery", "Home Delivery", "Website par home delivery likha aayega"],
//   ];

//   return (
//     <div>
//       {/* Heading */}
//       <div className="flex flex-col sm:flex-row justify-between gap-3">
//         <div>
//           <h1 className="text-3xl font-extrabold">Settings</h1>
//           <p className="text-gray-500">{s.storeName} | Store aur website ki setting</p>
//         </div>
//         <Link href="/" className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm h-fit text-center">
//           Website Dekhein
//         </Link>
//       </div>

//       {/* Store Status */}
//       <div
//         className={
//           options.storeOpen
//             ? "bg-green-700 text-white rounded-3xl p-6 mt-6"
//             : "bg-red-700 text-white rounded-3xl p-6 mt-6"
//         }
//       >
//         <div className="flex flex-col sm:flex-row justify-between gap-4">
//           <div>
//             <h2 className="text-2xl font-extrabold">
//               {options.storeOpen ? "✓ Store Abhi Khula Hai" : "✕ Store Abhi Band Hai"}
//             </h2>
//             <p className="text-white/80 mt-1">
//               {store.storeName} | {store.timing} | {store.mobile}
//             </p>
//           </div>
//           <button
//             onClick={() => toggle("storeOpen")}
//             className="bg-white text-gray-900 px-6 py-3 rounded-xl font-extrabold h-fit shrink-0"
//           >
//             {options.storeOpen ? "Store Band Karo" : "Store Kholo"}
//           </button>
//         </div>
//       </div>

//       {/* Tab */}
//       <div className="flex gap-2 mt-6 overflow-x-auto pb-1">
//         {menu.map((item) => (
//           <button
//             key={item.id}
//             onClick={() => setTab(item.id)}
//             className={
//               tab === item.id
//                 ? "bg-green-600 text-white px-4 py-2.5 rounded-full font-bold shrink-0"
//                 : "bg-white px-4 py-2.5 rounded-full font-semibold shrink-0 shadow-sm"
//             }
//           >
//             {item.icon} {item.name}
//           </button>
//         ))}
//       </div>

//       {/* STORE SETTINGS */}
//       {tab === "store" && (
//         <form onSubmit={saveStore} className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5">
//           <h2 className="text-xl font-extrabold">🏪 Store Ki Jankari</h2>
//           <p className="text-gray-500 text-sm mt-1">
//             Ye jankari website ke har page, header aur footer me dikhegi.
//           </p>

//           <div className="grid sm:grid-cols-2 gap-4 mt-6">
//             <div>
//               <label className="font-semibold text-sm">Store Ka Naam *</label>
//               <input required value={store.storeName}
//                 onChange={(e) => setStore({ ...store, storeName: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">Tagline</label>
//               <input value={store.tagline}
//                 onChange={(e) => setStore({ ...store, tagline: e.target.value })}
//                 placeholder="Jaise: Aapki Sehat, Hamari Jimmedari"
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">Owner Ka Naam *</label>
//               <input required value={store.owner}
//                 onChange={(e) => setStore({ ...store, owner: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">City *</label>
//               <input required value={store.city}
//                 onChange={(e) => setStore({ ...store, city: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">Mobile Number *</label>
//               <input required value={store.mobile} maxLength={10}
//                 onChange={(e) => setStore({ ...store, mobile: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">WhatsApp Number *</label>
//               <input required value={store.whatsapp} maxLength={10}
//                 onChange={(e) => setStore({ ...store, whatsapp: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">Email</label>
//               <input type="email" value={store.email}
//                 onChange={(e) => setStore({ ...store, email: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">Store Timing</label>
//               <input value={store.timing}
//                 onChange={(e) => setStore({ ...store, timing: e.target.value })}
//                 placeholder="Jaise: Subah 9 - Raat 10, Roz Khula"
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">Website Link</label>
//               <input value={store.website}
//                 onChange={(e) => setStore({ ...store, website: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div>
//               <label className="font-semibold text-sm">GSTIN</label>
//               <input value={store.gstin}
//                 onChange={(e) => setStore({ ...store, gstin: e.target.value })}
//                 className={inputClass} />
//             </div>
//             <div className="sm:col-span-2">
//               <label className="font-semibold text-sm">Poora Address *</label>
//               <textarea required rows={3} value={store.address}
//                 onChange={(e) => setStore({ ...store, address: e.target.value })}
//                 className={inputClass} />
//             </div>
//           </div>

//           <button className="w-full bg-green-600 text-white py-4 rounded-xl font-extrabold mt-6">
//             Store Settings Save Karein
//           </button>
//         </form>
//       )}

//       {/* WEBSITE SETTINGS */}
//       {tab === "website" && (
//         <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5">
//           <h2 className="text-xl font-extrabold">🌐 Website Par Kya Dikhe</h2>
//           <p className="text-gray-500 text-sm mt-1">
//             Switch on/off karke website ke page aur button chalu band karo.
//           </p>

//           <div className="divide-y mt-4">
//             {optionList.map(([key, title, desc]) => (
//               <div key={key} className="py-4 flex items-center justify-between gap-4">
//                 <div className="min-w-0">
//                   <p className="font-bold">{title}</p>
//                   <p className="text-sm text-gray-500">{desc}</p>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={() => toggle(key)}
//                   className={
//                     options[key]
//                       ? "w-14 h-8 rounded-full bg-green-600 p-1 shrink-0 transition"
//                       : "w-14 h-8 rounded-full bg-gray-300 p-1 shrink-0 transition"
//                   }
//                 >
//                   <span
//                     className={
//                       options[key]
//                         ? "block w-6 h-6 bg-white rounded-full translate-x-6 transition"
//                         : "block w-6 h-6 bg-white rounded-full transition"
//                     }
//                   />
//                 </button>
//               </div>
//             ))}
//           </div>

//           <button onClick={saveOptions} className="w-full bg-green-600 text-white py-4 rounded-xl font-extrabold mt-4">
//             Website Settings Save Karein
//           </button>
//         </div>
//       )}

//       {/* NOTICE */}
//       {tab === "notice" && (
//         <div className="mt-5 space-y-5">
//           <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8">
//             <h2 className="text-xl font-extrabold">📢 Website Par Notice</h2>
//             <p className="text-gray-500 text-sm mt-1">
//               Ye suchna website ke home page par upar dikhegi.
//             </p>
//             <textarea
//               rows={4}
//               value={notice}
//               onChange={(e) => setNotice(e.target.value)}
//               placeholder="Jaise: Kal store band rahega..."
//               className={inputClass + " mt-5"}
//             />
//             <div className="flex flex-col sm:flex-row gap-3 mt-4">
//               <button onClick={() => alert("Notice save ho gaya")}
//                 className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold">
//                 Notice Save Karein
//               </button>
//               <button onClick={() => setNotice("")}
//                 className="bg-gray-100 px-8 py-4 rounded-xl font-bold">
//                 Notice Hatao
//               </button>
//             </div>
//           </div>

//           {notice && (
//             <div className="bg-yellow-100 border border-yellow-300 rounded-3xl p-5">
//               <p className="text-xs font-extrabold text-yellow-800">WEBSITE PAR AISE DIKHEGA</p>
//               <p className="font-bold mt-2">📢 {notice}</p>
//             </div>
//           )}

//           <div className="bg-white rounded-3xl shadow-sm p-6">
//             <h3 className="font-extrabold">Jaldi Notice Lagao</h3>
//             <div className="flex flex-wrap gap-2 mt-4">
//               {[
//                 "Aaj store raat 10 baje tak khula hai.",
//                 "Kal store band rahega.",
//                 "Prescription wali dawai bina prescription nahi milegi.",
//                 "Home delivery subah 9 se raat 9 tak hai.",
//               ].map((text) => (
//                 <button key={text} onClick={() => setNotice(text)}
//                   className="bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold text-left">
//                   {text}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
//         <b>Note:</b> Abhi dummy hai, refresh karne par purani setting wapas aayegi.
//         Real save ke liye 【entity-MongoDB¦canonical_name=MongoDB】 jodna padega, fir website par bhi yehi setting chalegi.
//       </div>
//     </div>
//   );
// }














"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import Swal from "sweetalert2";
import { storeData } from "../../../lib/data";

const API = "/api/admin/StoreSettings";

const initialStore = {
  storeName: storeData.storeName || "",
  tagline: storeData.tagline || "",
  ownerName: storeData.owner?.name || "",
  mobile: storeData.mobile || "",
  whatsapp: storeData.mobile || "",
  email: storeData.email || "",
  address: storeData.address || "",
  city: storeData.city || "",
  openingTime: "08:00",
  closingTime: "22:00",
  websiteLink: storeData.website || "",
  gstin: storeData.licence?.gstin || "",
};

const initialOptions = {
  storeOpen: true,
  showStock: true,
  showLicence: true,
  showPharmacist: true,
  showPrice: false,
  enquiryForm: true,
  whatsappButton: true,
  callButton: true,
  homeDelivery: true,
};

const inputClass =
  "w-full border border-gray-200 rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 focus:ring-green-500";

export default function Page() {
  const [tab, setTab] = useState("store");

  const [store, setStore] = useState(initialStore);
  const [options, setOptions] = useState(initialOptions);

  const [notice, setNotice] = useState(
    "Prescription wali dawai bina prescription nahi milegi."
  );

  const [noticeEnabled, setNoticeEnabled] = useState(true);

  const [settingsId, setSettingsId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ========================================
  // LOAD SETTINGS
  // ========================================
  const fetchSettings = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(API, {
        withCredentials: true,
      });

      if (data.success && data.settings) {
        const s = data.settings;

        setSettingsId(s._id);

        setStore({
          storeName: s.storeName || "",
          tagline: s.tagline || "",
          ownerName: s.ownerName || "",
          mobile: s.mobile || "",
          whatsapp: s.whatsapp || "",
          email: s.email || "",
          address: s.address || "",
          city: s.city || "",
          openingTime: s.openingTime || "08:00",
          closingTime: s.closingTime || "22:00",
          websiteLink: s.websiteLink || "",
          gstin: s.gstin || "",
        });

        setOptions({
          storeOpen: s.isStoreOpen ?? true,
          showStock: s.showStock ?? true,
          showLicence: s.showLicence ?? true,
          showPharmacist: s.showPharmacist ?? true,
          showPrice: s.showPrice ?? false,
          enquiryForm: s.enquiryForm ?? true,
          whatsappButton: s.whatsappButton ?? true,
          callButton: s.callButton ?? true,
          homeDelivery: s.homeDelivery ?? true,
        });

        setNotice(s.notice || "");
        setNoticeEnabled(s.noticeEnabled ?? false);
      }
    } catch (error) {
      console.error("SETTINGS FETCH:", error);

      if (error.response?.status === 401) {
        Swal.fire("Session Expired", "Please login again.", "warning");
      } else {
        Swal.fire(
          "Error",
          error.response?.data?.message || "Settings load nahi hui.",
          "error"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  // ========================================
  // COMPLETE PAYLOAD
  // ========================================
  const getPayload = () => ({
    ...store,

    isStoreOpen: options.storeOpen,

    showStock: options.showStock,
    showLicence: options.showLicence,
    showPharmacist: options.showPharmacist,
    showPrice: options.showPrice,

    enquiryForm: options.enquiryForm,
    whatsappButton: options.whatsappButton,
    callButton: options.callButton,
    homeDelivery: options.homeDelivery,

    notice,
    noticeEnabled,
    websiteEnabled: true,
  });

  // ========================================
  // CREATE / UPDATE SETTINGS
  // ========================================
  const saveSettings = async (e) => {
    if (e) e.preventDefault();

    if (saving) return;

    try {
      setSaving(true);

      const payload = getPayload();

      let response;

      if (settingsId) {
        response = await axios.put(
          `${API}/${settingsId}`,
          payload,
          { withCredentials: true }
        );
      } else {
        response = await axios.post(
          API,
          payload,
          { withCredentials: true }
        );
      }

      if (response.data.success) {
        setSettingsId(response.data.settings?._id || settingsId);

        await Swal.fire({
          icon: "success",
          title: "Successfully Saved!",
          text: response.data.message,
          confirmButtonColor: "#16a34a",
        });
      }
    } catch (error) {
      console.error("SAVE SETTINGS:", error);

      Swal.fire(
        "Save Failed",
        error.response?.data?.message || "Settings save nahi hui.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // DELETE SETTINGS
  // ========================================
  const deleteSettings = async () => {
    if (!settingsId) return;

    const result = await Swal.fire({
      title: "Delete Settings?",
      text: "Store ki saari saved settings delete ho jayengi.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      setSaving(true);

      const { data } = await axios.delete(
        `${API}/${settingsId}`,
        { withCredentials: true }
      );

      if (data.success) {
        setSettingsId(null);
        setStore(initialStore);
        setOptions(initialOptions);
        setNotice("");
        setNoticeEnabled(false);

        await Swal.fire(
          "Deleted!",
          "Settings successfully delete ho gayi.",
          "success"
        );
      }
    } catch (error) {
      Swal.fire(
        "Error",
        error.response?.data?.message || "Delete nahi hua.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // ========================================
  // HELPERS
  // ========================================
  const toggle = (key) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const updateStore = (key, value) => {
    setStore((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const menu = [
    { id: "store", name: "Store Settings", icon: "🏪" },
    { id: "website", name: "Website Settings", icon: "🌐" },
    { id: "notice", name: "Notice / Suchna", icon: "📢" },
  ];

  const optionList = [
    ["showStock", "Stock Page Dikhao", "Customer dawai stock dekh sakega"],
    ["showLicence", "Licence Page Dikhao", "Form 20 / 21 website par dikhega"],
    ["showPharmacist", "Pharmacist Page Dikhao", "Pharmacist ki jankari dikhegi"],
    ["showPrice", "Dawai Ka Price Dikhao", "Medicine price website par dikhega"],
    ["enquiryForm", "Enquiry Form Chalu Rakho", "Customer message bhej sakega"],
    ["whatsappButton", "WhatsApp Button Dikhao", "Website par WhatsApp button aayega"],
    ["callButton", "Call Button Dikhao", "Mobile par call button aayega"],
    ["homeDelivery", "Home Delivery", "Home delivery information dikhegi"],
  ];

  // ========================================
  // LOADING
  // ========================================
  if (loading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-500 font-semibold">
            Settings load ho rahi hain...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-10">

      {/* HEADING */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Settings</h1>
          <p className="text-gray-500">
            {store.storeName || "My Store"} | Store aur website ki setting
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm text-center"
          >
            Website Dekhein
          </Link>

          {settingsId && (
            <button
              onClick={deleteSettings}
              disabled={saving}
              className="bg-red-50 text-red-600 px-5 py-3 rounded-xl font-bold disabled:opacity-50"
            >
              Delete Settings
            </button>
          )}
        </div>
      </div>

      {/* STORE STATUS */}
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
              {options.storeOpen
                ? "✓ Store Abhi Khula Hai"
                : "✕ Store Abhi Band Hai"}
            </h2>

            <p className="text-white/80 mt-1">
              {store.storeName} | {store.openingTime} - {store.closingTime} | {store.mobile}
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

      {/* TABS */}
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
        <form
          onSubmit={saveSettings}
          className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5"
        >
          <h2 className="text-xl font-extrabold">
            🏪 Store Ki Jankari
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Ye jankari website ke har page, header aur footer me dikhegi.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">

            <div>
              <label className="font-semibold text-sm">Store Ka Naam *</label>
              <input
                required
                value={store.storeName}
                onChange={(e) => updateStore("storeName", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Tagline</label>
              <input
                value={store.tagline}
                onChange={(e) => updateStore("tagline", e.target.value)}
                placeholder="Aapki Sehat, Hamari Jimmedari"
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Owner Ka Naam *</label>
              <input
                required
                value={store.ownerName}
                onChange={(e) => updateStore("ownerName", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">City *</label>
              <input
                required
                value={store.city}
                onChange={(e) => updateStore("city", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Mobile Number *</label>
              <input
                required
                value={store.mobile}
                maxLength={10}
                onChange={(e) => updateStore("mobile", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">WhatsApp Number *</label>
              <input
                required
                value={store.whatsapp}
                maxLength={10}
                onChange={(e) => updateStore("whatsapp", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Email</label>
              <input
                type="email"
                value={store.email}
                onChange={(e) => updateStore("email", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Opening Time</label>
              <input
                type="time"
                value={store.openingTime}
                onChange={(e) => updateStore("openingTime", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Closing Time</label>
              <input
                type="time"
                value={store.closingTime}
                onChange={(e) => updateStore("closingTime", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">Website Link</label>
              <input
                value={store.websiteLink}
                onChange={(e) => updateStore("websiteLink", e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm">GSTIN</label>
              <input
                value={store.gstin}
                onChange={(e) => updateStore("gstin", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">Poora Address *</label>
              <textarea
                required
                rows={3}
                value={store.address}
                onChange={(e) => updateStore("address", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <button
            disabled={saving}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-4 rounded-xl font-extrabold mt-6"
          >
            {saving
              ? "Saving..."
              : settingsId
                ? "Store Settings Update Karein"
                : "Store Settings Create Karein"}
          </button>
        </form>
      )}

      {/* WEBSITE SETTINGS */}
      {tab === "website" && (
        <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5">
          <h2 className="text-xl font-extrabold">
            🌐 Website Par Kya Dikhe
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Switch on/off karke website ke pages aur buttons control karo.
          </p>

          <div className="divide-y mt-4">

            {optionList.map(([key, title, desc]) => (
              <div
                key={key}
                className="py-4 flex items-center justify-between gap-4"
              >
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

            <div className="py-4 flex items-center justify-between gap-4">
              <div>
                <p className="font-bold">Store Khula Hai</p>
                <p className="text-sm text-gray-500">
                  Website par store open / closed status.
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggle("storeOpen")}
                className={
                  options.storeOpen
                    ? "w-14 h-8 rounded-full bg-green-600 p-1 shrink-0"
                    : "w-14 h-8 rounded-full bg-gray-300 p-1 shrink-0"
                }
              >
                <span
                  className={
                    options.storeOpen
                      ? "block w-6 h-6 bg-white rounded-full translate-x-6"
                      : "block w-6 h-6 bg-white rounded-full"
                  }
                />
              </button>
            </div>

          </div>

          <button
            type="button"
            disabled={saving}
            onClick={saveSettings}
            className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-4 rounded-xl font-extrabold mt-4"
          >
            {saving ? "Saving..." : "Website Settings Save Karein"}
          </button>
        </div>
      )}

      {/* NOTICE */}
      {tab === "notice" && (
        <div className="mt-5 space-y-5">

          <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8">
            <h2 className="text-xl font-extrabold">
              📢 Website Par Notice
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Ye suchna website ke home page par dikhegi.
            </p>

            <textarea
              rows={4}
              value={notice}
              onChange={(e) => setNotice(e.target.value)}
              placeholder="Jaise: Kal store band rahega..."
              className={inputClass + " mt-5"}
            />

            <label className="flex items-center gap-3 mt-4 font-semibold">
              <input
                type="checkbox"
                checked={noticeEnabled}
                onChange={(e) => setNoticeEnabled(e.target.checked)}
                className="w-5 h-5 accent-green-600"
              />
              Website par notice show karein
            </label>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <button
                type="button"
                disabled={saving}
                onClick={saveSettings}
                className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold disabled:opacity-50"
              >
                {saving ? "Saving..." : "Notice Save Karein"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setNotice("");
                  setNoticeEnabled(false);
                }}
                className="bg-gray-100 px-8 py-4 rounded-xl font-bold"
              >
                Notice Hatao
              </button>
            </div>
          </div>

          {notice && noticeEnabled && (
            <div className="bg-yellow-100 border border-yellow-300 rounded-3xl p-5">
              <p className="text-xs font-extrabold text-yellow-800">
                WEBSITE PAR AISE DIKHEGA
              </p>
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
                <button
                  key={text}
                  type="button"
                  onClick={() => {
                    setNotice(text);
                    setNoticeEnabled(true);
                  }}
                  className="bg-gray-100 px-4 py-2 rounded-full text-sm font-semibold text-left"
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DATABASE STATUS */}
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mt-6 text-sm flex flex-col sm:flex-row justify-between gap-2">
        <span className="font-semibold text-gray-600">
          MongoDB Settings
        </span>

        <span className={settingsId ? "text-green-700 font-bold" : "text-orange-600 font-bold"}>
          {settingsId ? "● Connected · Settings Saved" : "● New Settings · Not Saved"}
        </span>
      </div>

    </div>
  );
}




