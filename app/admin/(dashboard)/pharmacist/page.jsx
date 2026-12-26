
// "use client";

// import { useEffect, useMemo, useState } from "react";
// import Link from "next/link";
// import Swal from "sweetalert2";
// import { storeData } from "../../../lib/data";

// const emptyForm = {
//   name: "",
//   qualification: "B.Pharm",
//   registrationNo: "",
//   mobile: "",
//   email: "",
//   experience: "",
//   dutyStart: "09:00",
//   dutyEnd: "21:00",
//   photo: "",
//   status: "Active",
// };

// const fallbackPhoto =
//   "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600";

// export default function Page() {
//   const s = storeData;

//   const [list, setList] = useState([]);
//   const [stats, setStats] = useState({
//     total: 0,
//     active: 0,
//     onLeave: 0,
//     inactive: 0,
//   });

//   const [form, setForm] = useState(emptyForm);
//   const [editId, setEditId] = useState(null);
//   const [showForm, setShowForm] = useState(false);
//   const [search, setSearch] = useState("");

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [uploadingPhoto, setUploadingPhoto] = useState(false);
//   const [deletingId, setDeletingId] = useState(null);

//   // ==========================================
//   // GET PHARMACISTS
//   // ==========================================

//   const fetchPharmacists = async () => {
//     try {
//       setLoading(true);

//       const res = await fetch("/api/admin/pharmacist", {
//         method: "GET",
//         credentials: "include",
//         cache: "no-store",
//       });

//       const result = await res.json();

//       if (!res.ok || !result.success) {
//         throw new Error(result.message || "Data fetch failed");
//       }

//       setList(result.data || []);

//       setStats(
//         result.stats || {
//           total: 0,
//           active: 0,
//           onLeave: 0,
//           inactive: 0,
//         }
//       );
//     } catch (error) {
//       console.error("PHARMACIST FETCH ERROR:", error);

//       Swal.fire("Error", error.message, "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPharmacists();
//   }, []);

//   // ==========================================
//   // UPDATE FORM FIELD
//   // ==========================================

//   const updateField = (field, value) => {
//     setForm((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//   };

//   // ==========================================
//   // CLOUDINARY IMAGE UPLOAD
//   // ==========================================

//   const handlePhotoUpload = async (e) => {
//     const file = e.target.files?.[0];

//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       Swal.fire(
//         "Invalid File",
//         "Sirf image upload kar sakte hain.",
//         "error"
//       );

//       e.target.value = "";
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       Swal.fire(
//         "File Too Large",
//         "Image maximum 5MB ki honi chahiye.",
//         "error"
//       );

//       e.target.value = "";
//       return;
//     }

//     try {
//       setUploadingPhoto(true);

//       const cloudName =
//         process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

//       const uploadPreset =
//         process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

//       if (!cloudName || !uploadPreset) {
//         throw new Error(
//           "Cloudinary environment variables missing hain. .env.local check karein."
//         );
//       }

//       const formData = new FormData();

//       formData.append("file", file);
//       formData.append("upload_preset", uploadPreset);
//       formData.append("folder", "pharmacy/pharmacists");

//       const response = await fetch(
//         `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
//         {
//           method: "POST",
//           body: formData,
//         }
//       );

//       const result = await response.json();

//       if (!response.ok || !result.secure_url) {
//         throw new Error(
//           result.error?.message || "Cloudinary upload failed."
//         );
//       }

//       // Cloudinary URL form mein save
//       updateField("photo", result.secure_url);

//       Swal.fire({
//         icon: "success",
//         title: "Photo Uploaded!",
//         text: "Photo Cloudinary par successfully upload ho gayi.",
//         timer: 1500,
//         showConfirmButton: false,
//       });
//     } catch (error) {
//       console.error("CLOUDINARY UPLOAD ERROR:", error);

//       Swal.fire("Upload Failed", error.message, "error");
//     } finally {
//       setUploadingPhoto(false);
//       e.target.value = "";
//     }
//   };

//   // ==========================================
//   // SUBMIT ADD / UPDATE
//   // ==========================================

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (saving) return;

//     if (uploadingPhoto) {
//       Swal.fire(
//         "Please Wait",
//         "Photo upload complete hone dein.",
//         "info"
//       );
//       return;
//     }

//     if (!form.name.trim()) {
//       Swal.fire("Required", "Pharmacist ka naam enter karein.", "warning");
//       return;
//     }

//     if (!form.registrationNo.trim()) {
//       Swal.fire(
//         "Required",
//         "Registration number enter karein.",
//         "warning"
//       );
//       return;
//     }

//     if (!/^[0-9]{10}$/.test(form.mobile)) {
//       Swal.fire(
//         "Invalid Mobile",
//         "10 digit mobile number enter karein.",
//         "warning"
//       );
//       return;
//     }

//     try {
//       setSaving(true);

//       const payload = {
//         name: form.name.trim(),
//         qualification: form.qualification,
//         registrationNumber: form.registrationNo.trim(),
//         phone: form.mobile.trim(),
//         email: form.email.trim(),
//         experience: Number(form.experience || 0),
//         dutyStart: form.dutyStart,
//         dutyEnd: form.dutyEnd,
//         status: form.status,
//         photo: form.photo || "",
//       };

//       const url = editId
//         ? `//api/admin/pharmacist/${editId}`
//         : "//api/admin/pharmacist";

//       const res = await fetch(url, {
//         method: editId ? "PUT" : "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "include",
//         body: JSON.stringify(payload),
//       });

//       const result = await res.json();

//       if (!res.ok || !result.success) {
//         throw new Error(result.message || "Something went wrong");
//       }

//       await Swal.fire({
//         icon: "success",
//         title: "Success!",
//         text: result.message || "Pharmacist saved successfully.",
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       setForm({ ...emptyForm });
//       setEditId(null);
//       setShowForm(false);

//       await fetchPharmacists();
//     } catch (error) {
//       console.error("PHARMACIST SAVE ERROR:", error);

//       Swal.fire("Error", error.message, "error");
//     } finally {
//       setSaving(false);
//     }
//   };

//   // ==========================================
//   // EDIT PHARMACIST
//   // ==========================================

//   const handleEdit = (item) => {
//     setForm({
//       name: item.name || "",
//       qualification: item.qualification || "B.Pharm",
//       registrationNo: item.registrationNumber || "",
//       mobile: item.phone || "",
//       email: item.email || "",
//       experience: String(item.experience ?? ""),
//       dutyStart: item.dutyStart || "09:00",
//       dutyEnd: item.dutyEnd || "21:00",
//       photo: item.photo || "",
//       status: item.status || "Active",
//     });

//     setEditId(item._id);
//     setShowForm(true);

//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     });
//   };

//   // ==========================================
//   // DELETE PHARMACIST
//   // ==========================================

//   const handleDelete = async (id) => {
//     const confirm = await Swal.fire({
//       title: "Delete Pharmacist?",
//       text: "Ye pharmacist permanently delete ho jayega.",
//       icon: "warning",
//       showCancelButton: true,
//       confirmButtonColor: "#dc2626",
//       cancelButtonColor: "#6b7280",
//       confirmButtonText: "Yes, Delete",
//       cancelButtonText: "Cancel",
//     });

//     if (!confirm.isConfirmed) return;

//     try {
//       setDeletingId(id);

//       const res = await fetch(`/api/admin/pharmacists/${id}`, {
//         method: "DELETE",
//         credentials: "include",
//       });

//       const result = await res.json();

//       if (!res.ok || !result.success) {
//         throw new Error(result.message || "Delete failed");
//       }

//       Swal.fire({
//         icon: "success",
//         title: "Deleted!",
//         text: result.message,
//         timer: 1500,
//         showConfirmButton: false,
//       });

//       await fetchPharmacists();
//     } catch (error) {
//       Swal.fire("Error", error.message, "error");
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   // ==========================================
//   // CANCEL FORM
//   // ==========================================

//   const cancelForm = () => {
//     setForm({ ...emptyForm });
//     setEditId(null);
//     setShowForm(false);
//   };

//   // ==========================================
//   // SEARCH
//   // ==========================================

//   const filtered = useMemo(() => {
//     const value = search.toLowerCase();

//     return list.filter((p) => {
//       return (
//         (p.name || "").toLowerCase().includes(value) ||
//         (p.registrationNumber || "").toLowerCase().includes(value) ||
//         (p.phone || "").includes(value)
//       );
//     });
//   }, [list, search]);

//   // ==========================================
//   // STATUS STYLE
//   // ==========================================

//   const statusClass = (status) =>
//     status === "Active"
//       ? "bg-green-100 text-green-800"
//       : status === "On Leave"
//         ? "bg-yellow-100 text-yellow-800"
//         : "bg-red-100 text-red-700";

//   // ==========================================
//   // DUTY TIME FORMAT
//   // ==========================================

//   const formatTime = (time) => {
//     if (!time) return "--";

//     const [hours, minutes] = time.split(":");
//     const date = new Date();

//     date.setHours(Number(hours), Number(minutes), 0);

//     return date.toLocaleTimeString("en-IN", {
//       hour: "numeric",
//       minute: "2-digit",
//     });
//   };

//   // ==========================================
//   // UI
//   // ==========================================

//   return (
//     <div>
//       {/* HEADING */}

//       <div className="flex flex-col sm:flex-row justify-between gap-3">
//         <div>
//           <h1 className="text-3xl font-extrabold">
//             Pharmacist Manage Karein
//           </h1>

//           <p className="text-gray-500">
//             {s.storeName} | Registered pharmacist ki jankari
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2 h-fit">
//           <Link
//             href="/pharmacist"
//             className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm"
//           >
//             Website Par Dekhein
//           </Link>

//           <button
//             onClick={() => {
//               setForm({ ...emptyForm });
//               setEditId(null);
//               setShowForm(true);
//             }}
//             className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold"
//           >
//             + Pharmacist Add Karein
//           </button>
//         </div>
//       </div>

//       {/* STATISTICS */}

//       <div className="grid grid-cols-3 gap-4 mt-6">
//         {[
//           ["👨‍⚕️", stats.total, "Total Pharmacist", "text-gray-900"],
//           ["✓", stats.active, "Active", "text-green-700"],
//           ["🏖️", stats.onLeave, "Leave Par", "text-yellow-600"],
//         ].map(([icon, num, label, color]) => (
//           <div
//             key={label}
//             className="bg-white rounded-3xl shadow-sm p-5"
//           >
//             <p className="text-3xl">{icon}</p>

//             <p className={"text-3xl font-extrabold mt-2 " + color}>
//               {num}
//             </p>

//             <p className="text-gray-500 font-medium text-sm">
//               {label}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* ADD / EDIT FORM */}

//       {showForm && (
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-6"
//         >
//           <h2 className="text-2xl font-extrabold">
//             {editId
//               ? "Pharmacist Update Karein"
//               : "Naya Pharmacist Add Karein"}
//           </h2>

//           <p className="text-gray-500 text-sm mt-1">
//             Ye jankari website ke Pharmacist page par dikhegi.
//           </p>

//           <div className="grid sm:grid-cols-2 gap-4 mt-6">
//             {/* NAME */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Poora Naam *
//               </label>

//               <input
//                 required
//                 value={form.name}
//                 onChange={(e) => updateField("name", e.target.value)}
//                 placeholder="Jaise: Rahul Sharma"
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
//               />
//             </div>

//             {/* QUALIFICATION */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Qualification *
//               </label>

//               <select
//                 required
//                 value={form.qualification}
//                 onChange={(e) =>
//                   updateField("qualification", e.target.value)
//                 }
//                 className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
//               >
//                 {["D.Pharm", "B.Pharm", "M.Pharm", "Pharm.D", "Other"].map(
//                   (q) => (
//                     <option key={q} value={q}>
//                       {q}
//                     </option>
//                   )
//                 )}
//               </select>
//             </div>

//             {/* REGISTRATION */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Registration Number *
//               </label>

//               <input
//                 required
//                 value={form.registrationNo}
//                 onChange={(e) =>
//                   updateField("registrationNo", e.target.value)
//                 }
//                 placeholder="Jaise: UP-PC-12345"
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
//               />
//             </div>

//             {/* MOBILE */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Mobile Number *
//               </label>

//               <input
//                 required
//                 type="tel"
//                 maxLength={10}
//                 pattern="[0-9]{10}"
//                 value={form.mobile}
//                 onChange={(e) =>
//                   updateField(
//                     "mobile",
//                     e.target.value.replace(/\D/g, "")
//                   )
//                 }
//                 placeholder="10 digit mobile"
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
//               />
//             </div>

//             {/* EMAIL */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Email
//               </label>

//               <input
//                 type="email"
//                 value={form.email}
//                 onChange={(e) => updateField("email", e.target.value)}
//                 placeholder="rahul@gmail.com"
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
//               />
//             </div>

//             {/* EXPERIENCE */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Experience (Years)
//               </label>

//               <input
//                 type="number"
//                 min="0"
//                 value={form.experience}
//                 onChange={(e) =>
//                   updateField("experience", e.target.value)
//                 }
//                 placeholder="Jaise: 5"
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
//               />
//             </div>

//             {/* DUTY START */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Duty Start Time
//               </label>

//               <input
//                 type="time"
//                 required
//                 value={form.dutyStart}
//                 onChange={(e) =>
//                   updateField("dutyStart", e.target.value)
//                 }
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
//               />
//             </div>

//             {/* DUTY END */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Duty End Time
//               </label>

//               <input
//                 type="time"
//                 required
//                 value={form.dutyEnd}
//                 onChange={(e) =>
//                   updateField("dutyEnd", e.target.value)
//                 }
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
//               />
//             </div>

//             {/* STATUS */}

//             <div>
//               <label className="font-semibold text-sm">
//                 Status
//               </label>

//               <select
//                 value={form.status}
//                 onChange={(e) => updateField("status", e.target.value)}
//                 className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
//               >
//                 <option value="Active">Active</option>
//                 <option value="On Leave">Leave Par</option>
//                 <option value="Inactive">Inactive</option>
//               </select>
//             </div>

//             {/* CLOUDINARY PHOTO UPLOAD */}

//             <div className="sm:col-span-2">
//               <label className="font-semibold text-sm">
//                 Pharmacist Photo
//               </label>

//               <input
//                 type="file"
//                 accept="image/jpeg,image/png,image/webp"
//                 onChange={handlePhotoUpload}
//                 disabled={uploadingPhoto || saving}
//                 className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500 disabled:opacity-50"
//               />

//               <p className="text-xs text-gray-500 mt-1">
//                 JPG, PNG, WEBP | Maximum 5MB
//               </p>

//               {uploadingPhoto && (
//                 <div className="flex items-center gap-3 mt-4 text-green-700">
//                   <div className="animate-spin w-5 h-5 border-2 border-green-600 border-t-transparent rounded-full" />

//                   <span className="text-sm font-semibold">
//                     Cloudinary par photo upload ho rahi hai...
//                   </span>
//                 </div>
//               )}

//               {form.photo && !uploadingPhoto && (
//                 <div className="flex items-center gap-4 mt-4">
//                   <img
//                     src={form.photo}
//                     alt="Pharmacist Preview"
//                     className="w-24 h-24 rounded-2xl object-cover border"
//                   />

//                   <div className="flex-1 min-w-0">
//                     <p className="font-bold">
//                       {form.name || "Pharmacist Photo"}
//                     </p>

//                     <p className="text-xs text-green-700 break-all mt-1">
//                       Cloudinary URL Uploaded
//                     </p>

//                     <button
//                       type="button"
//                       onClick={() => updateField("photo", "")}
//                       className="text-red-600 text-sm font-bold mt-2"
//                     >
//                       Remove Photo
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* BUTTONS */}

//           <div className="flex flex-col sm:flex-row gap-3 mt-6">
//             <button
//               type="submit"
//               disabled={saving || uploadingPhoto}
//               className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold disabled:opacity-50"
//             >
//               {uploadingPhoto
//                 ? "Photo Upload Ho Rahi Hai..."
//                 : saving
//                   ? "Please Wait..."
//                   : editId
//                     ? "Update Karein"
//                     : "Pharmacist Add Karein"}
//             </button>

//             <button
//               type="button"
//               onClick={cancelForm}
//               disabled={saving || uploadingPhoto}
//               className="bg-gray-100 px-8 py-4 rounded-xl font-bold disabled:opacity-50"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}

//       {/* SEARCH */}

//       <input
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="🔍 Naam, registration number ya mobile search karein..."
//         className="w-full bg-white border rounded-2xl px-4 py-3.5 mt-6 outline-none focus:ring-2 ring-green-500 shadow-sm"
//       />

//       {/* LOADING */}

//       {loading && (
//         <div className="bg-white rounded-3xl p-10 text-center mt-5">
//           <div className="animate-spin w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full mx-auto" />

//           <p className="text-gray-500 mt-4">
//             Pharmacists load ho rahe hain...
//           </p>
//         </div>
//       )}

//       {/* PHARMACIST LIST */}

//       {!loading && (
//         <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
//           {filtered.map((p) => (
//             <div
//               key={p._id}
//               className="bg-white rounded-3xl shadow-sm overflow-hidden"
//             >
//               <img
//                 src={p.photo || fallbackPhoto}
//                 alt={p.name}
//                 onError={(e) => {
//                   e.currentTarget.src = fallbackPhoto;
//                 }}
//                 className="w-full h-56 object-cover"
//               />

//               <div className="p-5">
//                 <div className="flex justify-between gap-3">
//                   <div className="min-w-0">
//                     <h3 className="font-extrabold text-lg truncate">
//                       {p.name}
//                     </h3>

//                     <p className="text-green-700 font-bold text-sm">
//                       {p.qualification}
//                     </p>
//                   </div>

//                   <span
//                     className={
//                       "h-fit px-3 py-1 rounded-full text-xs font-extrabold shrink-0 " +
//                       statusClass(p.status)
//                     }
//                   >
//                     {p.status === "On Leave" ? "Leave Par" : p.status}
//                   </span>
//                 </div>

//                 <div className="text-sm text-gray-600 mt-4 space-y-1.5">
//                   <p>
//                     🪪 Reg. No:
//                     <b className="text-gray-900 ml-1">
//                       {p.registrationNumber}
//                     </b>
//                   </p>

//                   <p>📞 {p.phone}</p>

//                   {p.email && <p>✉️ {p.email}</p>}

//                   <p>
//                     ⭐ Experience: {p.experience || 0} Years
//                   </p>

//                   <p>
//                     🕐 Duty: {formatTime(p.dutyStart)} -{" "}
//                     {formatTime(p.dutyEnd)}
//                   </p>
//                 </div>

//                 {/* CALL / WHATSAPP */}

//                 <div className="grid grid-cols-2 gap-2 mt-5">
//                   <a
//                     href={`tel:${p.phone}`}
//                     className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
//                   >
//                     📞 Call
//                   </a>

//                   <a
//                     href={`https://wa.me/91${p.phone}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
//                   >
//                     💬 WhatsApp
//                   </a>
//                 </div>

//                 {/* UPDATE / DELETE */}

//                 <div className="grid grid-cols-2 gap-2 mt-2">
//                   <button
//                     onClick={() => handleEdit(p)}
//                     className="bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm"
//                   >
//                     ✏️ Update
//                   </button>

//                   <button
//                     onClick={() => handleDelete(p._id)}
//                     disabled={deletingId === p._id}
//                     className="bg-red-100 text-red-700 py-2.5 rounded-xl font-bold text-sm disabled:opacity-50"
//                   >
//                     {deletingId === p._id
//                       ? "Deleting..."
//                       : "🗑️ Delete"}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}

//       {/* EMPTY */}

//       {!loading && filtered.length === 0 && (
//         <div className="bg-white rounded-3xl p-10 text-center shadow-sm mt-5">
//           <p className="text-5xl">👨‍⚕️</p>

//           <h3 className="font-extrabold text-xl mt-3">
//             Pharmacist nahi mila
//           </h3>

//           <p className="text-gray-500 mt-1">
//             Search badlo ya naya pharmacist add karo.
//           </p>
//         </div>
//       )}

//       {/* NOTE */}

//       <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
//         <b>Note:</b> Pharmacist ka data MongoDB mein save hota hai.
//         Registration number wahi enter karein jo Pharmacy Council
//         se officially registered hai.
//       </div>
//     </div>
//   );
// }
























"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { storeData } from "../../../lib/data";

const emptyForm = {
  name: "",
  qualification: "B.Pharm",
  registrationNo: "",
  mobile: "",
  email: "",
  experience: "",
  dutyStart: "09:00",
  dutyEnd: "21:00",
  photo: "",
  status: "Active",
};

const fallbackPhoto =
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600";

const API_URL = "/api/admin/pharmacist";

export default function Page() {
  const s = storeData;

  const [list, setList] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    onLeave: 0,
    inactive: 0,
  });

  const [form, setForm] = useState({ ...emptyForm });
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // ==========================================
  // API RESPONSE HANDLER
  // ==========================================

  const getResponse = async (res) => {
    const text = await res.text();

    let result;

    try {
      result = text ? JSON.parse(text) : {};
    } catch {
      throw new Error(
        `Server ne valid JSON response nahi diya. HTTP ${res.status}`
      );
    }

    if (!res.ok || !result.success) {
      throw new Error(
        result.message || `Request failed. HTTP ${res.status}`
      );
    }

    return result;
  };

  // ==========================================
  // GET PHARMACISTS
  // ==========================================

  const fetchPharmacists = async () => {
    try {
      setLoading(true);

      const res = await fetch(API_URL, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await getResponse(res);

      setList(result.data || []);

      setStats(
        result.stats || {
          total: 0,
          active: 0,
          onLeave: 0,
          inactive: 0,
        }
      );
    } catch (error) {
      console.error("PHARMACIST FETCH ERROR:", error);

      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPharmacists();
  }, []);

  // ==========================================
  // UPDATE FORM FIELD
  // ==========================================

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ==========================================
  // CLOUDINARY PHOTO UPLOAD
  // ==========================================

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      Swal.fire(
        "Invalid File",
        "Sirf image upload kar sakte hain.",
        "error"
      );
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire(
        "File Too Large",
        "Image maximum 5MB ki honi chahiye.",
        "error"
      );
      e.target.value = "";
      return;
    }

    try {
      setUploadingPhoto(true);

      const cloudName =
        process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

      const uploadPreset =
        process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

      if (!cloudName || !uploadPreset) {
        throw new Error(
          "Cloudinary environment variables missing hain. .env.local check karein."
        );
      }

      const formData = new FormData();

      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      formData.append("folder", "pharmacy/pharmacists");

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (!response.ok || !result.secure_url) {
        throw new Error(
          result.error?.message || "Cloudinary upload failed."
        );
      }

      updateField("photo", result.secure_url);

      Swal.fire({
        icon: "success",
        title: "Photo Uploaded!",
        text: "Photo Cloudinary par successfully upload ho gayi.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error("CLOUDINARY UPLOAD ERROR:", error);

      Swal.fire("Upload Failed", error.message, "error");
    } finally {
      setUploadingPhoto(false);
      e.target.value = "";
    }
  };

  // ==========================================
  // ADD / UPDATE PHARMACIST
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (uploadingPhoto) {
      Swal.fire(
        "Please Wait",
        "Photo upload complete hone dein.",
        "info"
      );
      return;
    }

    if (!form.name.trim()) {
      Swal.fire("Required", "Pharmacist ka naam enter karein.", "warning");
      return;
    }

    if (!form.registrationNo.trim()) {
      Swal.fire(
        "Required",
        "Registration number enter karein.",
        "warning"
      );
      return;
    }

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      Swal.fire(
        "Invalid Mobile",
        "10 digit mobile number enter karein.",
        "warning"
      );
      return;
    }

    try {
      setSaving(true);

      const payload = {
        name: form.name.trim(),
        qualification: form.qualification,
        registrationNumber: form.registrationNo.trim(),
        phone: form.mobile.trim(),
        email: form.email.trim(),
        experience: Number(form.experience || 0),
        dutyStart: form.dutyStart,
        dutyEnd: form.dutyEnd,
        status: form.status,
        photo: form.photo || "",
      };

      // SAME API PATH FOR POST AND PUT
      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL;

      const res = await fetch(url, {
        method: editId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        cache: "no-store",
        body: JSON.stringify(payload),
      });

      const result = await getResponse(res);

      await Swal.fire({
        icon: "success",
        title: "Success!",
        text: result.message || "Pharmacist saved successfully.",
        timer: 1500,
        showConfirmButton: false,
      });

      setForm({ ...emptyForm });
      setEditId(null);
      setShowForm(false);

      await fetchPharmacists();
    } catch (error) {
      console.error("PHARMACIST SAVE ERROR:", error);

      Swal.fire("Error", error.message, "error");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // EDIT PHARMACIST
  // ==========================================

  const handleEdit = (item) => {
    setForm({
      name: item.name || "",
      qualification: item.qualification || "B.Pharm",
      registrationNo: item.registrationNumber || "",
      mobile: item.phone || "",
      email: item.email || "",
      experience: String(item.experience ?? ""),
      dutyStart: item.dutyStart || "09:00",
      dutyEnd: item.dutyEnd || "21:00",
      photo: item.photo || "",
      status: item.status || "Active",
    });

    setEditId(item._id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // DELETE PHARMACIST
  // ==========================================

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Delete Pharmacist?",
      text: "Ye pharmacist permanently delete ho jayega.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      setDeletingId(id);

      // SAME API STRUCTURE
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        credentials: "include",
        cache: "no-store",
      });

      const result = await getResponse(res);

      await Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: result.message || "Pharmacist deleted successfully.",
        timer: 1500,
        showConfirmButton: false,
      });

      await fetchPharmacists();
    } catch (error) {
      console.error("PHARMACIST DELETE ERROR:", error);

      Swal.fire("Error", error.message, "error");
    } finally {
      setDeletingId(null);
    }
  };

  // ==========================================
  // CANCEL FORM
  // ==========================================

  const cancelForm = () => {
    setForm({ ...emptyForm });
    setEditId(null);
    setShowForm(false);
  };

  // ==========================================
  // SEARCH
  // ==========================================

  const filtered = useMemo(() => {
    const value = search.toLowerCase();

    return list.filter((p) => {
      return (
        (p.name || "").toLowerCase().includes(value) ||
        (p.registrationNumber || "").toLowerCase().includes(value) ||
        (p.phone || "").includes(value)
      );
    });
  }, [list, search]);

  // ==========================================
  // STATUS STYLE
  // ==========================================

  const statusClass = (status) =>
    status === "Active"
      ? "bg-green-100 text-green-800"
      : status === "On Leave"
        ? "bg-yellow-100 text-yellow-800"
        : "bg-red-100 text-red-700";

  // ==========================================
  // TIME FORMAT
  // ==========================================

  const formatTime = (time) => {
    if (!time) return "--";

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes), 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div>
      {/* HEADING */}

      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">
            Pharmacist Manage Karein
          </h1>

          <p className="text-gray-500">
            {s.storeName} | Registered pharmacist ki jankari
          </p>
        </div>

        <div className="flex flex-wrap gap-2 h-fit">
          <Link
            href="/pharmacist"
            className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm"
          >
            Website Par Dekhein
          </Link>

          <button
            onClick={() => {
              setForm({ ...emptyForm });
              setEditId(null);
              setShowForm(true);
            }}
            className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold"
          >
            + Pharmacist Add Karein
          </button>
        </div>
      </div>

      {/* STATISTICS */}

      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          ["👨‍⚕️", stats.total, "Total Pharmacist", "text-gray-900"],
          ["✓", stats.active, "Active", "text-green-700"],
          ["🏖️", stats.onLeave, "Leave Par", "text-yellow-600"],
        ].map(([icon, num, label, color]) => (
          <div
            key={label}
            className="bg-white rounded-3xl shadow-sm p-5"
          >
            <p className="text-3xl">{icon}</p>

            <p className={"text-3xl font-extrabold mt-2 " + color}>
              {num}
            </p>

            <p className="text-gray-500 font-medium text-sm">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* ADD / EDIT FORM */}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-6"
        >
          <h2 className="text-2xl font-extrabold">
            {editId
              ? "Pharmacist Update Karein"
              : "Naya Pharmacist Add Karein"}
          </h2>

          <p className="text-gray-500 text-sm mt-1">
            Ye jankari website ke Pharmacist page par dikhegi.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            {/* NAME */}

            <div>
              <label className="font-semibold text-sm">
                Poora Naam *
              </label>

              <input
                required
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Jaise: Rahul Sharma"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* QUALIFICATION */}

            <div>
              <label className="font-semibold text-sm">
                Qualification *
              </label>

              <select
                required
                value={form.qualification}
                onChange={(e) =>
                  updateField("qualification", e.target.value)
                }
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                {["D.Pharm", "B.Pharm", "M.Pharm", "Pharm.D", "Other"].map(
                  (q) => (
                    <option key={q} value={q}>
                      {q}
                    </option>
                  )
                )}
              </select>
            </div>

            {/* REGISTRATION */}

            <div>
              <label className="font-semibold text-sm">
                Registration Number *
              </label>

              <input
                required
                value={form.registrationNo}
                onChange={(e) =>
                  updateField("registrationNo", e.target.value)
                }
                placeholder="Jaise: UP-PC-12345"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* MOBILE */}

            <div>
              <label className="font-semibold text-sm">
                Mobile Number *
              </label>

              <input
                required
                type="tel"
                maxLength={10}
                pattern="[0-9]{10}"
                value={form.mobile}
                onChange={(e) =>
                  updateField(
                    "mobile",
                    e.target.value.replace(/\D/g, "")
                  )
                }
                placeholder="10 digit mobile"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* EMAIL */}

            <div>
              <label className="font-semibold text-sm">
                Email
              </label>

              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="rahul@gmail.com"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* EXPERIENCE */}

            <div>
              <label className="font-semibold text-sm">
                Experience (Years)
              </label>

              <input
                type="number"
                min="0"
                value={form.experience}
                onChange={(e) =>
                  updateField("experience", e.target.value)
                }
                placeholder="Jaise: 5"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* DUTY START */}

            <div>
              <label className="font-semibold text-sm">
                Duty Start Time
              </label>

              <input
                type="time"
                required
                value={form.dutyStart}
                onChange={(e) =>
                  updateField("dutyStart", e.target.value)
                }
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* DUTY END */}

            <div>
              <label className="font-semibold text-sm">
                Duty End Time
              </label>

              <input
                type="time"
                required
                value={form.dutyEnd}
                onChange={(e) =>
                  updateField("dutyEnd", e.target.value)
                }
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* STATUS */}

            <div>
              <label className="font-semibold text-sm">
                Status
              </label>

              <select
                value={form.status}
                onChange={(e) => updateField("status", e.target.value)}
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                <option value="Active">Active</option>
                <option value="On Leave">Leave Par</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* CLOUDINARY PHOTO */}

            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">
                Pharmacist Photo
              </label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handlePhotoUpload}
                disabled={uploadingPhoto || saving}
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500 disabled:opacity-50"
              />

              <p className="text-xs text-gray-500 mt-1">
                JPG, PNG, WEBP | Maximum 5MB
              </p>

              {uploadingPhoto && (
                <div className="flex items-center gap-3 mt-4 text-green-700">
                  <div className="animate-spin w-5 h-5 border-2 border-green-600 border-t-transparent rounded-full" />

                  <span className="text-sm font-semibold">
                    Cloudinary par photo upload ho rahi hai...
                  </span>
                </div>
              )}

              {form.photo && !uploadingPhoto && (
                <div className="flex items-center gap-4 mt-4">
                  <img
                    src={form.photo}
                    alt="Pharmacist Preview"
                    onError={(e) => {
                      e.currentTarget.src = fallbackPhoto;
                    }}
                    className="w-24 h-24 rounded-2xl object-cover border"
                  />

                  <div className="flex-1 min-w-0">
                    <p className="font-bold">
                      {form.name || "Pharmacist Photo"}
                    </p>

                    <p className="text-xs text-green-700 break-all mt-1">
                      Cloudinary URL Uploaded
                    </p>

                    <button
                      type="button"
                      onClick={() => updateField("photo", "")}
                      className="text-red-600 text-sm font-bold mt-2"
                    >
                      Remove Photo
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* BUTTONS */}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              type="submit"
              disabled={saving || uploadingPhoto}
              className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold disabled:opacity-50"
            >
              {uploadingPhoto
                ? "Photo Upload Ho Rahi Hai..."
                : saving
                  ? "Please Wait..."
                  : editId
                    ? "Update Karein"
                    : "Pharmacist Add Karein"}
            </button>

            <button
              type="button"
              onClick={cancelForm}
              disabled={saving || uploadingPhoto}
              className="bg-gray-100 px-8 py-4 rounded-xl font-bold disabled:opacity-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* SEARCH */}

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="🔍 Naam, registration number ya mobile search karein..."
        className="w-full bg-white border rounded-2xl px-4 py-3.5 mt-6 outline-none focus:ring-2 ring-green-500 shadow-sm"
      />

      {/* LOADING */}

      {loading && (
        <div className="bg-white rounded-3xl p-10 text-center mt-5">
          <div className="animate-spin w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full mx-auto" />

          <p className="text-gray-500 mt-4">
            Pharmacists load ho rahe hain...
          </p>
        </div>
      )}

      {/* PHARMACIST LIST */}

      {!loading && (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mt-5">
          {filtered.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-3xl shadow-sm overflow-hidden"
            >
              <img
                src={p.photo || fallbackPhoto}
                alt={p.name}
                onError={(e) => {
                  e.currentTarget.src = fallbackPhoto;
                }}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">
                <div className="flex justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-lg truncate">
                      {p.name}
                    </h3>

                    <p className="text-green-700 font-bold text-sm">
                      {p.qualification}
                    </p>
                  </div>

                  <span
                    className={
                      "h-fit px-3 py-1 rounded-full text-xs font-extrabold shrink-0 " +
                      statusClass(p.status)
                    }
                  >
                    {p.status === "On Leave" ? "Leave Par" : p.status}
                  </span>
                </div>

                <div className="text-sm text-gray-600 mt-4 space-y-1.5">
                  <p>
                    🪪 Reg. No:
                    <b className="text-gray-900 ml-1">
                      {p.registrationNumber}
                    </b>
                  </p>

                  <p>📞 {p.phone}</p>

                  {p.email && <p>✉️ {p.email}</p>}

                  <p>
                    ⭐ Experience: {p.experience || 0} Years
                  </p>

                  <p>
                    🕐 Duty: {formatTime(p.dutyStart)} -{" "}
                    {formatTime(p.dutyEnd)}
                  </p>
                </div>

                {/* CALL / WHATSAPP */}

                <div className="grid grid-cols-2 gap-2 mt-5">
                  <a
                    href={`tel:${p.phone}`}
                    className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
                  >
                    📞 Call
                  </a>

                  <a
                    href={`https://wa.me/91${p.phone}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
                  >
                    💬 WhatsApp
                  </a>
                </div>

                {/* UPDATE / DELETE */}

                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm"
                  >
                    ✏️ Update
                  </button>

                  <button
                    onClick={() => handleDelete(p._id)}
                    disabled={deletingId === p._id}
                    className="bg-red-100 text-red-700 py-2.5 rounded-xl font-bold text-sm disabled:opacity-50"
                  >
                    {deletingId === p._id
                      ? "Deleting..."
                      : "🗑️ Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EMPTY */}

      {!loading && filtered.length === 0 && (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm mt-5">
          <p className="text-5xl">👨‍⚕️</p>

          <h3 className="font-extrabold text-xl mt-3">
            Pharmacist nahi mila
          </h3>

          <p className="text-gray-500 mt-1">
            Search badlo ya naya pharmacist add karo.
          </p>
        </div>
      )}

      {/* NOTE */}

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Pharmacist ka data MongoDB mein save hota hai.
        Registration number wahi enter karein jo Pharmacy Council
        se officially registered hai.
      </div>
    </div>
  );
}
