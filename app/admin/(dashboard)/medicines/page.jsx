
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import { storeData } from "../../../lib/data";

const emptyForm = {
  name: "",
  brand: "",
  company: "",
  category: "Fever",
  strength: "",
  description: "",
  price: "",
  mrp: "",
  quantity: "1",
  minStock: "5",
  expiryDate: "",
  status: "Active",
  image: "",
};

const medicineCategories = [
  "Fever",
  "Antibiotic",
  "Allergy",
  "Acidity",
  "Diabetes",
  "BP",
  "Cholesterol",
  "Pain Relief",
  "ORS",
  "Vitamin",
  "Cough",
  "Other",
];

// CLOUDINARY IMAGE UPLOAD
async function uploadMedicineImage(file) {
  if (!file) return "";

  const cloudName =
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

  const uploadPreset =
    process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error(
      "Cloudinary env missing hai. .env.local check karo."
    );
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Sirf image files upload kar sakte hain.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image maximum 5MB ki honi chahiye.");
  }

  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);
  formData.append("folder", "medical-store/medicines");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data?.error?.message || "Cloudinary image upload failed"
    );
  }

  return data.secure_url;
}

// API REQUEST HELPER
async function apiRequest(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  const text = await response.text();

  let result;

  try {
    result = JSON.parse(text);
  } catch {
    throw new Error(
      `Invalid API response (${response.status}). API route check karein.`
    );
  }

  if (!response.ok) {
    throw new Error(result.message || "Request failed");
  }

  return result;
}

export default function Page() {
  const s = storeData;

  const [list, setList] = useState([]);
  const [form, setForm] = useState(emptyForm);

  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  // FETCH MEDICINES
  const fetchMedicines = useCallback(async () => {
    try {
      setError("");

      const result = await apiRequest("/api/medicines");

      setList(result.data || []);
    } catch (err) {
      console.error("FETCH MEDICINES ERROR:", err);
      setError(err.message);

      Swal.fire({
        icon: "error",
        title: "Loading Failed",
        text: err.message,
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMedicines();
  }, [fetchMedicines]);

  // CANCEL FORM
  const cancelForm = () => {
    setForm(emptyForm);
    setImageFile(null);
    setImagePreview("");
    setEditId(null);
    setShowForm(false);
  };

  // IMAGE SELECT
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      Swal.fire(
        "Invalid Image",
        "Sirf image files select karein.",
        "warning"
      );
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire(
        "Image Too Large",
        "Image maximum 5MB ki honi chahiye.",
        "warning"
      );
      e.target.value = "";
      return;
    }

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // REMOVE IMAGE
  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
    setForm((prev) => ({
      ...prev,
      image: "",
    }));

    const input = document.getElementById("medicine-image");
    if (input) input.value = "";
  };

  // ADD / UPDATE MEDICINE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (!form.name.trim() || !form.category) {
      Swal.fire(
        "Required",
        "Medicine name aur category required hain.",
        "warning"
      );
      return;
    }

    const numericFields = [
      ["price", "Price"],
      ["mrp", "MRP"],
      ["quantity", "Quantity"],
      ["minStock", "Minimum stock"],
    ];

    for (const [field, label] of numericFields) {
      const value = Number(form[field]);

      if (!Number.isFinite(value) || value < 0) {
        Swal.fire(
          "Invalid Value",
          `${label} valid number hona chahiye.`,
          "warning"
        );
        return;
      }
    }

    try {
      setSaving(true);

      let imageUrl = form.image || "";

      // UPLOAD NEW IMAGE
      if (imageFile) {
        Swal.fire({
          title: "Image Upload Ho Rahi Hai",
          text: "Please wait...",
          allowOutsideClick: false,
          allowEscapeKey: false,
          didOpen: () => Swal.showLoading(),
        });

        imageUrl = await uploadMedicineImage(imageFile);
      }

      const payload = {
        name: form.name.trim(),
        brand: form.brand.trim(),
        company: form.company.trim(),
        category: form.category,
        strength: form.strength,
        description: form.description,
        price: Number(form.price) || 0,
        mrp: Number(form.mrp) || 0,
        quantity: Number(form.quantity),
        minStock: Number(form.minStock),
        expiryDate: form.expiryDate || null,
        status: form.status,
        image: imageUrl,
      };

      const result = await apiRequest(
        editId
          ? `/api/medicines/${editId}`
          : "/api/medicines",
        {
          method: editId ? "PUT" : "POST",
          body: JSON.stringify(payload),
        }
      );

      if (editId) {
        setList((prev) =>
          prev.map((m) =>
            m._id === editId ? result.data : m
          )
        );
      } else {
        setList((prev) => [result.data, ...prev]);
      }

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: result.message,
        timer: 1500,
        showConfirmButton: false,
      });

      cancelForm();
    } catch (err) {
      console.error("SAVE MEDICINE ERROR:", err);

      Swal.fire({
        icon: "error",
        title: "Save Failed",
        text: err.message,
      });
    } finally {
      setSaving(false);
    }
  };

  // EDIT MEDICINE
  const handleEdit = (item) => {
    setForm({
      name: item.name || "",
      brand: item.brand || "",
      company: item.company || "",
      category: item.category || "Fever",
      strength: item.strength || "",
      description: item.description || "",
      price: item.price ?? "",
      mrp: item.mrp ?? "",
      quantity: String(item.quantity ?? 0),
      minStock: String(item.minStock ?? 5),
      expiryDate: item.expiryDate
        ? new Date(item.expiryDate).toISOString().split("T")[0]
        : "",
      status: item.status || "Active",
      image: item.image || "",
    });

    setImageFile(null);
    setImagePreview(item.image || "");
    setEditId(item._id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // DELETE MEDICINE
  const handleDelete = async (id) => {
    const confirmation = await Swal.fire({
      title: "Dawai Delete Karein?",
      text: "Ye medicine permanently delete ho jayegi.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!confirmation.isConfirmed) return;

    try {
      await apiRequest(`/api/medicines/${id}`, {
        method: "DELETE",
      });

      setList((prev) =>
        prev.filter((m) => m._id !== id)
      );

      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Medicine delete ho gayi.",
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      Swal.fire(
        "Delete Failed",
        err.message,
        "error"
      );
    }
  };

  // STOCK TOGGLE
  const toggleStock = async (item) => {
    const newQuantity =
      Number(item.quantity) > 0 ? 0 : 1;

    try {
      const result = await apiRequest(
        `/api/medicines/${item._id}`,
        {
          method: "PUT",
          body: JSON.stringify({
            quantity: newQuantity,
          }),
        }
      );

      setList((prev) =>
        prev.map((m) =>
          m._id === item._id ? result.data : m
        )
      );
    } catch (err) {
      Swal.fire(
        "Stock Update Failed",
        err.message,
        "error"
      );
    }
  };

  // CATEGORIES
  const categories = useMemo(
    () => [
      "All",
      ...new Set([
        ...medicineCategories,
        ...list.map((m) => m.category).filter(Boolean),
      ]),
    ],
    [list]
  );

  // FILTER MEDICINES
  const filtered = useMemo(() => {
    return list.filter((m) => {
      const searchText = search.toLowerCase();

      const matchSearch =
        (m.name || "").toLowerCase().includes(searchText) ||
        (m.brand || "").toLowerCase().includes(searchText) ||
        (m.company || "").toLowerCase().includes(searchText);

      const matchCategory =
        category === "All" || m.category === category;

      return matchSearch && matchCategory;
    });
  }, [list, search, category]);

  // COUNTS
  const inStock = list.filter(
    (m) =>
      Number(m.quantity) > 0 &&
      m.status !== "Inactive"
  ).length;

  const outStock = list.length - inStock;

  return (
    <div className="space-y-6">

      {/* HEADING */}
      <div className="flex flex-col sm:flex-row justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">
            Medicines Manage Karein
          </h1>

          <p className="text-gray-500 mt-1">
            {s.storeName} | Stock Updated: {s.stockUpdated}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 h-fit">
          <Link
            href="/stock"
            className="bg-white px-5 py-3 rounded-xl font-bold shadow-sm"
          >
            Website Par Dekhein
          </Link>

          <button
            type="button"
            onClick={() => {
              setShowForm(true);
              setEditId(null);
              setForm(emptyForm);
              setImageFile(null);
              setImagePreview("");
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl font-extrabold"
          >
            + Dawai Add Karein
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {[
          ["💊", list.length, "Total Dawai", "text-gray-900"],
          ["✓", inStock, "In Stock", "text-green-700"],
          ["✕", outStock, "Out of Stock", "text-red-600"],
        ].map(([icon, num, label, color]) => (
          <div
            key={label}
            className="bg-white rounded-2xl sm:rounded-3xl shadow-sm p-3 sm:p-5"
          >
            <p className="text-2xl sm:text-3xl">{icon}</p>
            <p className={`text-2xl sm:text-3xl font-extrabold mt-2 ${color}`}>
              {num}
            </p>
            <p className="text-gray-500 font-medium text-xs sm:text-sm">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* ADD / EDIT FORM */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-sm p-5 sm:p-8"
        >
          <div className="flex justify-between items-center gap-3">
            <div>
              <h2 className="text-2xl font-extrabold">
                {editId
                  ? "Dawai Update Karein"
                  : "Nayi Dawai Add Karein"}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                Medicine details aur image upload karein.
              </p>
            </div>

            <button
              type="button"
              onClick={cancelForm}
              className="text-gray-500 hover:text-red-600 text-2xl"
            >
              ✕
            </button>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mt-6">

            {/* MEDICINE IMAGE */}
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">
                Medicine Image
              </label>

              {imagePreview && (
                <div className="mt-3 relative w-40 h-40 border rounded-2xl overflow-hidden bg-gray-50">
                  <img
                    src={imagePreview}
                    alt="Medicine Preview"
                    className="w-full h-full object-contain p-2"
                  />

                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-red-600 text-white w-7 h-7 rounded-full"
                  >
                    ×
                  </button>
                </div>
              )}

              <input
                id="medicine-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="w-full border rounded-xl px-4 py-3 mt-3"
              />

              <p className="text-gray-400 text-xs mt-1">
                JPG, PNG, WEBP | Maximum 5MB
              </p>
            </div>

            {/* NAME */}
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">
                Dawai Ka Naam *
              </label>

              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Jaise: Paracetamol 650mg"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* BRAND */}
            <div>
              <label className="font-semibold text-sm">Brand</label>

              <input
                value={form.brand}
                onChange={(e) =>
                  setForm({ ...form, brand: e.target.value })
                }
                placeholder="Jaise: Calpol"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* COMPANY */}
            <div>
              <label className="font-semibold text-sm">Company</label>

              <input
                value={form.company}
                onChange={(e) =>
                  setForm({ ...form, company: e.target.value })
                }
                placeholder="Jaise: GSK"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="font-semibold text-sm">
                Category *
              </label>

              <select
                required
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value })
                }
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                {medicineCategories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* STRENGTH */}
            <div>
              <label className="font-semibold text-sm">
                Strength
              </label>

              <input
                value={form.strength}
                onChange={(e) =>
                  setForm({ ...form, strength: e.target.value })
                }
                placeholder="650mg / 500mg"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* QUANTITY */}
            <div>
              <label className="font-semibold text-sm">
                Available Quantity *
              </label>

              <input
                type="number"
                min="0"
                required
                value={form.quantity}
                onChange={(e) =>
                  setForm({ ...form, quantity: e.target.value })
                }
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* MIN STOCK */}
            <div>
              <label className="font-semibold text-sm">
                Minimum Stock Alert
              </label>

              <input
                type="number"
                min="0"
                value={form.minStock}
                onChange={(e) =>
                  setForm({ ...form, minStock: e.target.value })
                }
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* PRICE */}
            <div>
              <label className="font-semibold text-sm">
                Selling Price (₹)
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(e) =>
                  setForm({ ...form, price: e.target.value })
                }
                placeholder="0"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* MRP */}
            <div>
              <label className="font-semibold text-sm">
                MRP (₹)
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={form.mrp}
                onChange={(e) =>
                  setForm({ ...form, mrp: e.target.value })
                }
                placeholder="0"
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
              />
            </div>

            {/* EXPIRY */}
            <div>
              <label className="font-semibold text-sm">
                Expiry Date
              </label>

              <input
                type="date"
                value={form.expiryDate}
                onChange={(e) =>
                  setForm({ ...form, expiryDate: e.target.value })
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
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
                className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* DESCRIPTION */}
            <div className="sm:col-span-2">
              <label className="font-semibold text-sm">
                Description
              </label>

              <textarea
                rows={3}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="Medicine details..."
                className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500 resize-none"
              />
            </div>
          </div>

          {/* FORM BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50 text-white py-4 rounded-xl font-extrabold"
            >
              {saving
                ? "Please Wait..."
                : editId
                  ? "Update Karein"
                  : "Dawai Add Karein"}
            </button>

            <button
              type="button"
              onClick={cancelForm}
              disabled={saving}
              className="bg-gray-100 hover:bg-gray-200 px-8 py-4 rounded-xl font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* SEARCH + CATEGORY */}
      <div className="bg-white rounded-3xl shadow-sm p-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Dawai, brand ya company search karein..."
          className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 ring-green-500"
        />

        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={
                category === cat
                  ? "bg-green-600 text-white px-4 py-2 rounded-full font-bold shrink-0"
                  : "bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full font-semibold shrink-0"
              }
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* MEDICINE COUNT */}
      <div className="flex items-center justify-between gap-3">
        <p className="text-gray-500 font-medium">
          {loading
            ? "Medicines load ho rahi hain..."
            : `${filtered.length} dawai dikh rahi hai`}
        </p>

        <button
          onClick={fetchMedicines}
          disabled={loading}
          className="text-green-700 font-bold text-sm"
        >
          ↻ Refresh
        </button>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
          <div className="animate-spin w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full mx-auto" />

          <p className="text-gray-500 mt-4">
            Medicines load ho rahi hain...
          </p>
        </div>
      )}

      {/* ERROR */}
      {!loading && error && list.length === 0 && (
        <div className="bg-red-50 border border-red-200 rounded-3xl p-8 text-center">
          <p className="text-red-700 font-bold">{error}</p>

          <button
            onClick={fetchMedicines}
            className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold mt-4"
          >
            Try Again
          </button>
        </div>
      )}

      {/* MEDICINE CARDS */}
      {!loading && (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((m) => {
            const stock =
              Number(m.quantity) > 0 &&
              m.status !== "Inactive";

            return (
              <div
                key={m._id}
                className="bg-white rounded-3xl shadow-sm p-5"
              >
                <div className="flex justify-between gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-green-50 border overflow-hidden grid place-items-center shrink-0">
                    {m.image ? (
                      <img
                        src={m.image}
                        alt={m.name}
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <span className="text-3xl">💊</span>
                    )}
                  </div>

                  <button
                    onClick={() => toggleStock(m)}
                    className={
                      stock
                        ? "h-fit bg-green-100 text-green-800 px-3 py-1.5 rounded-full text-sm font-extrabold shrink-0"
                        : "h-fit bg-red-100 text-red-700 px-3 py-1.5 rounded-full text-sm font-extrabold shrink-0"
                    }
                  >
                    {stock
                      ? "✓ In Stock"
                      : "✕ Out of Stock"}
                  </button>
                </div>

                <h3 className="font-extrabold text-lg mt-4 leading-snug">
                  {m.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Brand:{" "}
                  <b className="text-gray-800">
                    {m.brand || "-"}
                  </b>
                </p>

                <p className="text-gray-500 text-sm">
                  Company:{" "}
                  <b className="text-gray-800">
                    {m.company || "-"}
                  </b>
                </p>

                {m.strength && (
                  <p className="text-gray-500 text-sm">
                    Strength:{" "}
                    <b className="text-gray-800">
                      {m.strength}
                    </b>
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                    {m.category}
                  </span>

                  <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">
                    Qty: {m.quantity ?? 0}
                  </span>

                  {m.status === "Inactive" && (
                    <span className="bg-red-50 text-red-700 text-xs font-bold px-3 py-1 rounded-full">
                      Inactive
                    </span>
                  )}
                </div>

                {(m.price > 0 || m.mrp > 0) && (
                  <p className="text-gray-600 text-sm mt-3">
                    Price: <b>₹{m.price || 0}</b>
                    {m.mrp > 0 && (
                      <>
                        {" "} | MRP: <b>₹{m.mrp}</b>
                      </>
                    )}
                  </p>
                )}

                {m.image && (
                  <p className="text-green-600 text-xs mt-2">
                    ✓ Image uploaded
                  </p>
                )}

                {m.expiryDate && (
                  <p className="text-gray-500 text-xs mt-2">
                    Expiry:{" "}
                    {new Date(m.expiryDate).toLocaleDateString("en-IN")}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t">
                  <button
                    onClick={() => handleEdit(m)}
                    className="bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-bold text-sm"
                  >
                    ✏️ Update
                  </button>

                  <button
                    onClick={() => handleDelete(m._id)}
                    className="bg-red-100 hover:bg-red-200 text-red-700 py-2.5 rounded-xl font-bold text-sm"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && !error && filtered.length === 0 && (
        <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
          <p className="text-5xl">💊</p>

          <h3 className="font-extrabold text-xl mt-3">
            Dawai nahi mili
          </h3>

          <p className="text-gray-500 mt-1">
            Search badlo ya nayi dawai add karo.
          </p>

          {list.length === 0 && (
            <button
              onClick={() => {
                setShowForm(true);
                setForm(emptyForm);
              }}
              className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold mt-5"
            >
              + Pehli Dawai Add Karein
            </button>
          )}
        </div>
      )}

      {/* FOOTER */}
      {!loading && !error && (
        <div className="bg-green-50 border border-green-200 rounded-3xl p-5 text-sm">
          <b>Note:</b> Medicines MongoDB mein save hain.
          Add, Update, Delete aur Stock changes database mein
          permanently update honge.
        </div>
      )}
    </div>
  );
}
