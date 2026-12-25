"use client";
import { useState } from "react";
import Link from "next/link";
import { storeData } from "../../../lib/data";

export default function page() {
  const s = storeData;

  const [profile, setProfile] = useState({
    name: s.owner.name,
    role: "Owner / Admin",
    mobile: s.mobile,
    email: s.email,
    address: s.address,
    city: s.city,
    photo: s.pharmacist.photo,
  });

  const [form, setForm] = useState(profile);
  const [editing, setEditing] = useState(false);
  const [password, setPassword] = useState({ old: "", newPass: "", confirm: "" });

  const saveProfile = (e) => {
    e.preventDefault();
    setProfile(form);
    setEditing(false);
    alert("Profile update ho gayi");
  };

  const cancelEdit = () => {
    setForm(profile);
    setEditing(false);
  };

  const changePassword = (e) => {
    e.preventDefault();
    if (password.newPass !== password.confirm) {
      alert("Naya password dono jagah ek jaisa nahi hai");
      return;
    }
    if (password.newPass.length < 6) {
      alert("Password kam se kam 6 akshar ka rakho");
      return;
    }
    setPassword({ old: "", newPass: "", confirm: "" });
    alert("Password badal gaya");
  };

  const inputClass =
    "w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500 disabled:bg-gray-50 disabled:text-gray-600";

  return (
    <div>
      {/* Heading */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">Admin Profile</h1>
          <p className="text-gray-500">{s.storeName} | Apni jankari dekho aur badlo</p>
        </div>
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold h-fit"
          >
            ✏️ Profile Edit Karein
          </button>
        )}
      </div>

      {/* Profile Card */}
      <div className="bg-gray-950 text-white rounded-3xl shadow-sm overflow-hidden mt-6">
        <div className="bg-green-700 h-24 sm:h-28" />
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12">
            <img
              src={profile.photo}
              alt={profile.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-gray-950 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-extrabold truncate">{profile.name}</h2>
              <p className="text-green-400 font-semibold">{profile.role}</p>
              <p className="text-gray-400 text-sm truncate">
                {s.storeName}, {profile.city}
              </p>
            </div>
            <span className="bg-green-600 px-4 py-2 rounded-full font-bold text-sm h-fit shrink-0">
              ● Online
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
            {[
              ["📞 Mobile", profile.mobile],
              ["✉️ Email", profile.email],
              ["📄 Licence", s.licence.form20],
              ["✓ Valid Till", s.licence.validTill],
            ].map(([label, value]) => (
              <div key={label} className="bg-white/10 rounded-2xl p-4 min-w-0">
                <p className="text-gray-400 text-xs font-semibold">{label}</p>
                <p className="font-bold mt-1 truncate">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-5 mt-5 items-start">
        {/* Profile Form */}
        <form onSubmit={saveProfile} className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-6 sm:p-8">
          <h2 className="text-xl font-extrabold">Meri Jankari</h2>
          <p className="text-gray-500 text-sm mt-1">
            {editing ? "Badal ke Save dabao." : "Badalne ke liye upar Edit dabao."}
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">
            <div>
              <label className="font-semibold text-sm">Poora Naam *</label>
              <input
                required
                disabled={!editing}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Role</label>
              <select
                disabled={!editing}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className={inputClass + " bg-white"}
              >
                <option>Owner / Admin</option>
                <option>Pharmacist</option>
                <option>Staff</option>
              </select>
            </div>
            <div>
              <label className="font-semibold text-sm">Mobile Number *</label>
              <input
                required
                disabled={!editing}
                value={form.mobile}
                onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                maxLength={10}
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Email *</label>
              <input
                required
                type="email"
                disabled={!editing}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-semibold text-sm">City</label>
              <input
                disabled={!editing}
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className={inputClass}
              />
            </div>
            <div>
              <label className="font-semibold text-sm">Photo Link</label>
              <input
                disabled={!editing}
                value={form.photo}
                onChange={(e) => setForm({ ...form, photo: e.target.value })}
                placeholder="Photo ka link paste karein"
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">Address</label>
              <textarea
                disabled={!editing}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                rows={3}
                className={inputClass}
              />
            </div>
          </div>

          {editing && (
            <div className="flex flex-col sm:flex-row gap-3 mt-6">
              <button className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold">
                Save Karein
              </button>
              <button type="button" onClick={cancelEdit} className="bg-gray-100 px-8 py-4 rounded-xl font-bold">
                Cancel
              </button>
            </div>
          )}
        </form>

        {/* Side Box */}
        <div className="space-y-5">
          <div className="bg-white rounded-3xl shadow-sm p-6">
            <h3 className="font-extrabold text-lg">🏪 Mera Store</h3>
            <div className="text-sm text-gray-600 mt-4 space-y-2">
              <p><b className="text-gray-900">{s.storeName}</b></p>
              <p>📍 {s.address}</p>
              <p>🕐 {s.timing}</p>
              <p>📄 Form 20: {s.licence.form20}</p>
              <p>📄 Form 21: {s.licence.form21}</p>
              <p>👨‍⚕️ Pharmacist: {s.pharmacist.name}</p>
              <p>🪪 Reg. No: {s.pharmacist.registrationNo}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-5">
              <Link href="/admin/licence" className="bg-gray-100 text-center py-2.5 rounded-xl font-bold text-sm">
                Licence
              </Link>
              <Link href="/" className="bg-green-600 text-white text-center py-2.5 rounded-xl font-bold text-sm">
                Website
              </Link>
            </div>
          </div>

          <form onSubmit={changePassword} className="bg-white rounded-3xl shadow-sm p-6">
            <h3 className="font-extrabold text-lg">🔒 Password Badlein</h3>
            <div className="space-y-3 mt-4">
              <input
                required
                type="password"
                value={password.old}
                onChange={(e) => setPassword({ ...password, old: e.target.value })}
                placeholder="Purana password"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500"
              />
              <input
                required
                type="password"
                value={password.newPass}
                onChange={(e) => setPassword({ ...password, newPass: e.target.value })}
                placeholder="Naya password"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500"
              />
              <input
                required
                type="password"
                value={password.confirm}
                onChange={(e) => setPassword({ ...password, confirm: e.target.value })}
                placeholder="Naya password fir se"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500"
              />
            </div>
            <button className="w-full bg-gray-950 text-white py-3 rounded-xl font-extrabold mt-4">
              Password Badlein
            </button>
          </form>

          <button className="w-full bg-red-100 text-red-700 py-4 rounded-3xl font-extrabold">
            Logout
          </button>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> Abhi dummy hai, refresh karne par purani profile wapas aayegi.
        Real login aur save ke liye backend jodna padega.
      </div>
    </div>
  );
}