
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";
import useAuthStore from "../../../lib/store/auth";

const API = "/api/licences";

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;

const CLOUDINARY_UPLOAD_PRESET =
  process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

const weekdays = [
  "Monday", "Tuesday", "Wednesday", "Thursday",
  "Friday", "Saturday", "Sunday",
];

const licenceTypes = [
  "Form 20", "Form 21", "Form 20C",
  "Form 20B", "Form 21B", "Other",
];

const emptyLicence = {
  type: "Form 20",
  number: "",
  image: "",
};

const emptyGovernmentVerification = {
  portal: "UP FSDA",
  verificationUrl:
    "https://fsdaup.gov.in/OnlineLicensing/FrmThirdPartyVarification.aspx",
  verificationStatus: "Not Checked",
  verifiedAt: "",
  officialFirmName: "",
  officialAddress: "",
  verificationReference: "",
  remarks: "",
};

const emptyForm = {
  storeName: "",
  city: "",
  licenceHolder: "",
  fatherHusbandName: "",
  licenceType: "Retail Drug Licence",

  licences: [
    { ...emptyLicence },
    { ...emptyLicence, type: "Form 21" },
    { ...emptyLicence, type: "Form 20C" },
  ],

  issueDate: "",
  validFrom: "",
  validTill: "",
  status: "Active",

  issuedBy:
    "Food Safety and Drug Administration, Uttar Pradesh",
  licensingAuthority: "",

  licensedPremises: "",
  shopArea: "",

  gstin: "",
  pan: "",
  fssaiNumber: "",

  mobile: "",
  email: "",

  timing: "8:00 AM - 10:00 PM",
  openDays: [...weekdays],

  isVerified: false,

  governmentVerification: {
    ...emptyGovernmentVerification,
  },

  licenceQrUrl: "",
  note: "",
};

// ==========================================
// HELPERS
// ==========================================

const formatDate = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
};

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  required = false,
  full = false,
  disabled = false,
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-sm font-bold text-gray-700">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 disabled:bg-gray-100"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  full = false,
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-sm font-bold text-gray-700">
        {label}
      </label>

      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-green-500"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder = "",
  full = true,
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className="block text-sm font-bold text-gray-700">
        {label}
      </label>

      <textarea
        rows={3}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-green-500"
      />
    </div>
  );
}

function Section({ title, description, children }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-5">
        <h2 className="text-lg font-extrabold text-gray-900">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm text-gray-500">
            {description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {children}
      </div>
    </section>
  );
}

// ==========================================
// CLOUDINARY UPLOAD
// ==========================================

async function uploadToCloudinary(file) {
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_UPLOAD_PRESET) {
    throw new Error("Cloudinary environment variables missing.");
  }

  const isImage = file.type.startsWith("image/");
  const isPdf = file.type === "application/pdf";

  if (!isImage && !isPdf) {
    throw new Error("Only image and PDF files are allowed.");
  }

  if (file.size > 10 * 1024 * 1024) {
    throw new Error("Maximum file size is 10MB.");
  }

  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  formData.append("folder", "pharmacy/licence-certificates");

  const resourceType = isPdf ? "raw" : "image";

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/${resourceType}/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error?.message || "Cloudinary upload failed."
    );
  }

  return result.secure_url;
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function Page() {
  const admin = useAuthStore((state) => state.admin);

  const storeId = admin?.id || admin?._id || "";

  const [form, setForm] = useState({
    ...emptyForm,
    licences: emptyForm.licences.map((item) => ({ ...item })),
    governmentVerification: {
      ...emptyGovernmentVerification,
    },
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [exists, setExists] = useState(false);
  const [uploading, setUploading] = useState({});

  // ==========================================
  // UPDATE FORM FIELD
  // ==========================================

  const updateField = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const updateGovernment = (name, value) => {
    setForm((prev) => ({
      ...prev,
      governmentVerification: {
        ...prev.governmentVerification,
        [name]: value,
      },
    }));
  };

  // ==========================================
  // FETCH PROFILE
  // ==========================================

  const fetchLicence = async () => {
    if (!storeId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${API}?storeId=${encodeURIComponent(storeId)}`,
        { cache: "no-store" }
      );

      const result = await response.json();

      if (response.status === 404) {
        setExists(false);
        setForm({
          ...emptyForm,
          licences: emptyForm.licences.map((item) => ({ ...item })),
          governmentVerification: {
            ...emptyGovernmentVerification,
          },
        });
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || "Failed to load profile");
      }

      const data = result.data;

      setExists(true);

      setForm({
        ...emptyForm,
        ...data,

        issueDate: formatDate(data.issueDate),
        validFrom: formatDate(data.validFrom),
        validTill: formatDate(data.validTill),

        licences: data.licences?.length
          ? data.licences.map((item) => ({
            type: item.type || "Form 20",
            number: item.number || "",
            image: item.image || "",
          }))
          : [],

        openDays: data.openDays || [],

        governmentVerification: {
          ...emptyGovernmentVerification,
          ...(data.governmentVerification || {}),
          verifiedAt: formatDate(
            data.governmentVerification?.verifiedAt
          ),
        },
      });
    } catch (error) {
      console.error("FETCH LICENCE:", error);
      Swal.fire("Error", error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLicence();
  }, [storeId]);

  // ==========================================
  // LICENCE ARRAY OPERATIONS
  // ==========================================

  const updateLicence = (index, name, value) => {
    setForm((prev) => ({
      ...prev,
      licences: prev.licences.map((item, i) =>
        i === index ? { ...item, [name]: value } : item
      ),
    }));
  };

  const addLicence = () => {
    setForm((prev) => ({
      ...prev,
      licences: [...prev.licences, { ...emptyLicence }],
    }));
  };

  const removeLicence = async (index) => {
    const confirm = await Swal.fire({
      title: "Remove Licence?",
      text: "Ye licence form se remove ho jayega.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Remove",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
    });

    if (!confirm.isConfirmed) return;

    setForm((prev) => ({
      ...prev,
      licences: prev.licences.filter((_, i) => i !== index),
    }));
  };

  // ==========================================
  // UPLOAD LICENCE CERTIFICATE
  // ==========================================

  const handleLicenceUpload = async (index, file) => {
    if (!file) return;

    try {
      setUploading((prev) => ({
        ...prev,
        [index]: true,
      }));

      const url = await uploadToCloudinary(file);

      updateLicence(index, "image", url);

      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Certificate uploaded successfully!",
        showConfirmButton: false,
        timer: 2500,
      });
    } catch (error) {
      console.error("CLOUDINARY UPLOAD:", error);

      Swal.fire("Upload Failed", error.message, "error");
    } finally {
      setUploading((prev) => ({
        ...prev,
        [index]: false,
      }));
    }
  };

  const removeLicenceImage = async (index) => {
    const result = await Swal.fire({
      title: "Remove Certificate?",
      text: "Certificate URL form se remove ho jayega.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Remove",
      confirmButtonColor: "#dc2626",
    });

    if (result.isConfirmed) {
      updateLicence(index, "image", "");
    }
  };

  // ==========================================
  // DAYS
  // ==========================================

  const toggleDay = (day) => {
    setForm((prev) => ({
      ...prev,
      openDays: prev.openDays.includes(day)
        ? prev.openDays.filter((item) => item !== day)
        : [...prev.openDays, day],
    }));
  };

  // ==========================================
  // SAVE / UPDATE
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!storeId) {
      return Swal.fire("Error", "Admin Store ID nahi mila.", "error");
    }

    if (Object.values(uploading).some(Boolean)) {
      return Swal.fire(
        "Please Wait",
        "Certificate upload complete hone do.",
        "warning"
      );
    }

    const validLicences = form.licences.filter(
      (item) => item.type && item.number.trim()
    );

    if (!validLicences.length) {
      return Swal.fire(
        "Licence Required",
        "Kam se kam ek valid licence number enter karo.",
        "warning"
      );
    }

    const duplicate = validLicences.some((item, index) =>
      validLicences.findIndex(
        (other) =>
          other.number.trim().toLowerCase() ===
          item.number.trim().toLowerCase()
      ) !== index
    );

    if (duplicate) {
      return Swal.fire(
        "Duplicate Licence",
        "Same licence number multiple times enter mat karo.",
        "warning"
      );
    }

    const confirm = await Swal.fire({
      title: exists ? "Update Licence Profile?" : "Save Licence Profile?",
      text: exists
        ? "Saari updated details save ho jayengi."
        : "Naya pharmacy licence profile create hoga.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: exists ? "Yes, Update" : "Yes, Save",
      cancelButtonText: "Review Again",
      confirmButtonColor: "#16a34a",
    });

    if (!confirm.isConfirmed) return;

    try {
      setSaving(true);

      const payload = {
        ...form,
        storeId,
        licences: validLicences,
        issueDate: form.issueDate || null,
        validFrom: form.validFrom || null,
        validTill: form.validTill || null,

        governmentVerification: {
          ...form.governmentVerification,
          verifiedAt:
            form.governmentVerification.verifiedAt || null,
        },
      };

      const response = await fetch(API, {
        method: exists ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Save failed");
      }

      setExists(true);

      await Swal.fire({
        title: "Success!",
        text: result.message || "Licence profile saved successfully.",
        icon: "success",
        confirmButtonColor: "#16a34a",
      });

      await fetchLicence();
    } catch (error) {
      console.error("SAVE LICENCE:", error);
      Swal.fire("Save Failed", error.message, "error");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = async () => {
    const result = await Swal.fire({
      title: "Reset Form?",
      text: "Unsaved changes remove ho jayenge.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Reset",
      confirmButtonColor: "#dc2626",
    });

    if (result.isConfirmed) {
      if (exists) {
        await fetchLicence();
      } else {
        setForm({
          ...emptyForm,
          licences: emptyForm.licences.map((item) => ({ ...item })),
          governmentVerification: {
            ...emptyGovernmentVerification,
          },
        });
      }
    }
  };

  // ==========================================
  // LOGIN
  // ==========================================

  if (!admin) {
    return (
      <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
        <h2 className="text-2xl font-extrabold text-red-600">
          Admin Login Required
        </h2>

        <Link
          href="/admin/login"
          className="mt-5 inline-block rounded-xl bg-green-600 px-6 py-3 font-bold text-white"
        >
          Admin Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />
          <p className="mt-4 font-semibold text-gray-600">
            Licence details loading...
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-12">

      {/* HEADER */}

      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-7">
        <div>
          <div className="text-sm font-bold uppercase tracking-wider text-green-600">
            Pharmacy Administration
          </div>

          <h1 className="mt-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            Drug Licence Management
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Complete store licence, certificates and UP FSDA verification.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={fetchLicence}
            className="rounded-xl border px-4 py-3 text-sm font-bold hover:bg-gray-50"
          >
            ↻ Reload
          </button>

          <Link
            href="/licence"
            target="_blank"
            className="rounded-xl bg-green-600 px-5 py-3 text-center text-sm font-bold text-white hover:bg-green-700"
          >
            Website Preview ↗
          </Link>
        </div>
      </div>

      {/* PROFILE STATUS */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border bg-white p-5">
          <p className="text-sm text-gray-500">Profile Status</p>
          <p className={`mt-2 text-xl font-extrabold ${exists ? "text-green-600" : "text-orange-500"}`}>
            {exists ? "Saved Profile" : "New Profile"}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <p className="text-sm text-gray-500">Licence Forms</p>
          <p className="mt-2 text-xl font-extrabold text-gray-900">
            {form.licences.length}
          </p>
        </div>

        <div className="rounded-2xl border bg-white p-5">
          <p className="text-sm text-gray-500">Government Verification</p>
          <p className="mt-2 text-xl font-extrabold text-gray-900">
            {form.governmentVerification.verificationStatus}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-green-200 bg-green-50 p-4">
        <p className="font-extrabold text-green-900">
          {exists ? "Licence profile available" : "Create new licence profile"}
        </p>
        <p className="mt-1 break-all text-xs text-green-800">
          Store ID: {storeId}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* STORE INFORMATION */}

        <Section
          title="🏪 Store Information"
          description="Medical store ki basic details"
        >
          <Field
            label="Store Name"
            value={form.storeName}
            onChange={(v) => updateField("storeName", v)}
            placeholder="Sharma Medical Store"
            required
          />

          <Field
            label="City"
            value={form.city}
            onChange={(v) => updateField("city", v)}
            placeholder="Lucknow"
            required
          />

          <Field
            label="Licence Holder"
            value={form.licenceHolder}
            onChange={(v) => updateField("licenceHolder", v)}
            placeholder="Rahul Kumar Sharma"
            required
          />

          <Field
            label="Father / Husband Name"
            value={form.fatherHusbandName}
            onChange={(v) => updateField("fatherHusbandName", v)}
            placeholder="Suresh Chandra Sharma"
          />

          <Field
            label="Licence Type"
            value={form.licenceType}
            onChange={(v) => updateField("licenceType", v)}
            placeholder="Retail Drug Licence"
          />
        </Section>

        {/* LICENCE DOCUMENTS */}

        <Section
          title="📄 Drug Licence Documents"
          description="Licence number aur certificate image/PDF Cloudinary par upload karo."
        >
          <div className="sm:col-span-2 space-y-4">

            {form.licences.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-gray-200 bg-gray-50 p-4"
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-extrabold text-gray-900">
                    Licence #{index + 1}
                  </h3>

                  <button
                    type="button"
                    onClick={() => removeLicence(index)}
                    className="rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600"
                  >
                    Remove
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                  <SelectField
                    label="Licence Form"
                    value={item.type}
                    onChange={(v) => updateLicence(index, "type", v)}
                    options={licenceTypes.map((type) => ({
                      label: type,
                      value: type,
                    }))}
                  />

                  <Field
                    label="Licence Number"
                    value={item.number}
                    onChange={(v) => updateLicence(index, "number", v)}
                    placeholder="UP3220B000123"
                    required
                  />

                  {/* CLOUDINARY UPLOAD */}

                  <div className="sm:col-span-2">
                    <label className="block text-sm font-bold text-gray-700">
                      Certificate Image / PDF
                    </label>

                    <div className="mt-2 rounded-2xl border-2 border-dashed border-green-300 bg-white p-5">

                      <input
                        id={`licence-upload-${index}`}
                        type="file"
                        accept="image/*,application/pdf"
                        className="hidden"
                        disabled={uploading[index]}
                        onChange={(e) => {
                          const file = e.target.files?.[0];

                          handleLicenceUpload(index, file);

                          e.target.value = "";
                        }}
                      />

                      <div className="text-center">

                        <div className="text-4xl">
                          {uploading[index] ? "⏳" : "📄"}
                        </div>

                        <p className="mt-2 font-bold text-gray-800">
                          {uploading[index]
                            ? "Uploading to Cloudinary..."
                            : "Upload Licence Certificate"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          JPG, PNG, WEBP or PDF • Maximum 10MB
                        </p>

                        <label
                          htmlFor={`licence-upload-${index}`}
                          className={`mt-4 inline-flex cursor-pointer rounded-xl px-5 py-3 text-sm font-bold text-white ${uploading[index]
                              ? "pointer-events-none bg-gray-400"
                              : "bg-green-600 hover:bg-green-700"
                            }`}
                        >
                          {uploading[index]
                            ? "Please Wait..."
                            : item.image
                              ? "Replace Certificate"
                              : "Choose File & Upload"}
                        </label>

                      </div>

                      {item.image && (
                        <div className="mt-5 rounded-xl border bg-gray-50 p-3">

                          {item.image.toLowerCase().includes(".pdf") ||
                            item.image.includes("/raw/upload/") ? (
                            <div className="flex items-center gap-3">
                              <div className="rounded-xl bg-red-100 p-4 text-2xl">
                                📕
                              </div>

                              <div className="min-w-0 flex-1">
                                <p className="font-bold text-gray-800">
                                  PDF Certificate
                                </p>

                                <a
                                  href={item.image}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="break-all text-xs text-blue-600 underline"
                                >
                                  Open PDF ↗
                                </a>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                              <img
                                src={item.image}
                                alt="Licence Certificate"
                                className="h-32 w-32 rounded-xl border bg-white object-contain"
                              />

                              <div className="min-w-0 flex-1">
                                <p className="font-bold text-green-700">
                                  ✓ Uploaded Successfully
                                </p>

                                <a
                                  href={item.image}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="mt-1 block break-all text-xs text-blue-600 underline"
                                >
                                  Open Certificate ↗
                                </a>
                              </div>
                            </div>
                          )}

                          <button
                            type="button"
                            onClick={() => removeLicenceImage(index)}
                            className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-bold text-red-600"
                          >
                            Remove Certificate URL
                          </button>

                        </div>
                      )}

                    </div>
                  </div>

                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addLicence}
              className="w-full rounded-xl border-2 border-dashed border-green-300 bg-green-50 px-4 py-4 font-extrabold text-green-700 hover:bg-green-100"
            >
              + Add Another Licence Form
            </button>

          </div>

          <Field
            label="Issue Date"
            type="date"
            value={form.issueDate}
            onChange={(v) => updateField("issueDate", v)}
          />

          <Field
            label="Valid From"
            type="date"
            value={form.validFrom}
            onChange={(v) => updateField("validFrom", v)}
          />

          <Field
            label="Valid Till"
            type="date"
            value={form.validTill}
            onChange={(v) => updateField("validTill", v)}
          />

          <SelectField
            label="Licence Status"
            value={form.status}
            onChange={(v) => updateField("status", v)}
            options={[
              { label: "Active", value: "Active" },
              { label: "Renewal Due", value: "Renewal Due" },
              { label: "Expired", value: "Expired" },
              { label: "Pending", value: "Pending" },
            ]}
          />

          <Field
            label="Issued By"
            value={form.issuedBy}
            onChange={(v) => updateField("issuedBy", v)}
          />

          <Field
            label="Licensing Authority"
            value={form.licensingAuthority}
            onChange={(v) => updateField("licensingAuthority", v)}
            placeholder="Assistant Commissioner (Drugs), Lucknow Division"
            full
          />
        </Section>

        {/* GOVERNMENT VERIFICATION */}

        <Section
          title="🏛️ UP Government Verification"
          description="Official UP FSDA verification details."
        >
          <Field
            label="Government Portal"
            value={form.governmentVerification.portal}
            onChange={(v) => updateGovernment("portal", v)}
          />

          <SelectField
            label="Government Verification Status"
            value={form.governmentVerification.verificationStatus}
            onChange={(v) => updateGovernment("verificationStatus", v)}
            options={[
              { label: "Not Checked", value: "Not Checked" },
              { label: "Verified", value: "Verified" },
              { label: "Not Found", value: "Not Found" },
              { label: "Mismatch", value: "Mismatch" },
            ]}
          />

          <Field
            label="Official Verification URL"
            value={form.governmentVerification.verificationUrl}
            onChange={(v) => updateGovernment("verificationUrl", v)}
            full
          />

          <Field
            label="Official Firm Name"
            value={form.governmentVerification.officialFirmName}
            onChange={(v) => updateGovernment("officialFirmName", v)}
          />

          <Field
            label="Official Registered Address"
            value={form.governmentVerification.officialAddress}
            onChange={(v) => updateGovernment("officialAddress", v)}
          />

          <Field
            label="Verification Reference Number"
            value={form.governmentVerification.verificationReference}
            onChange={(v) => updateGovernment("verificationReference", v)}
          />

          <Field
            label="Verification Date"
            type="date"
            value={form.governmentVerification.verifiedAt}
            onChange={(v) => updateGovernment("verifiedAt", v)}
          />

          <TextAreaField
            label="Government Verification Remarks"
            value={form.governmentVerification.remarks}
            onChange={(v) => updateGovernment("remarks", v)}
          />

          <div className="sm:col-span-2">
            <a
              href={form.governmentVerification.verificationUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-xl bg-blue-50 px-5 py-3 text-sm font-bold text-blue-700"
            >
              Open UP FSDA Verification Portal ↗
            </a>
          </div>
        </Section>

        {/* PREMISES */}

        <Section
          title="📍 Licensed Premises"
          description="Registered shop address and business details"
        >
          <TextAreaField
            label="Complete Licensed Address"
            value={form.licensedPremises}
            onChange={(v) => updateField("licensedPremises", v)}
          />

          <Field
            label="Shop Area"
            value={form.shopArea}
            onChange={(v) => updateField("shopArea", v)}
          />

          <Field
            label="GSTIN"
            value={form.gstin}
            onChange={(v) => updateField("gstin", v.toUpperCase())}
          />

          <Field
            label="PAN"
            value={form.pan}
            onChange={(v) => updateField("pan", v.toUpperCase())}
          />

          <Field
            label="FSSAI Number"
            value={form.fssaiNumber}
            onChange={(v) => updateField("fssaiNumber", v)}
          />
        </Section>

        {/* CONTACT */}

        <Section title="📞 Contact Details">
          <Field
            label="Mobile Number"
            value={form.mobile}
            onChange={(v) => updateField("mobile", v)}
          />

          <Field
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(v) => updateField("email", v)}
          />
        </Section>

        {/* TIMING */}

        <Section title="🕐 Store Working Hours">
          <Field
            label="Store Timing"
            value={form.timing}
            onChange={(v) => updateField("timing", v)}
          />

          <div className="sm:col-span-2">
            <label className="text-sm font-bold text-gray-700">
              Open Days
            </label>

            <div className="mt-3 flex flex-wrap gap-2">
              {weekdays.map((day) => {
                const active = form.openDays.includes(day);

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`rounded-xl border px-4 py-2 text-sm font-bold transition ${active
                        ? "border-green-600 bg-green-600 text-white"
                        : "border-gray-200 bg-white text-gray-600"
                      }`}
                  >
                    {active ? "✓ " : ""}
                    {day}
                  </button>
                );
              })}
            </div>
          </div>
        </Section>

        {/* ADMIN VERIFICATION */}

        <Section title="🔐 Admin Verification">
          <div className="sm:col-span-2 rounded-2xl border bg-gray-50 p-4">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={form.isVerified}
                onChange={(e) =>
                  updateField("isVerified", e.target.checked)
                }
                className="mt-1 h-5 w-5 accent-green-600"
              />

              <div>
                <p className="font-extrabold text-gray-900">
                  Admin has checked the licence documents
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  Ye internal admin verification hai, government verification nahi.
                </p>
              </div>
            </label>
          </div>

          <Field
            label="Public Licence QR URL"
            value={form.licenceQrUrl}
            onChange={(v) => updateField("licenceQrUrl", v)}
            full
          />

          <TextAreaField
            label="Additional Notes"
            value={form.note}
            onChange={(v) => updateField("note", v)}
          />
        </Section>

        {/* SAVE BUTTONS */}

        <div className="sticky bottom-3 z-20 flex flex-col gap-3 rounded-2xl border border-gray-200 bg-white/95 p-4 shadow-xl backdrop-blur sm:flex-row">
          <button
            type="submit"
            disabled={saving || Object.values(uploading).some(Boolean)}
            className="flex-1 rounded-xl bg-green-600 px-6 py-4 font-extrabold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving
              ? "Saving Profile..."
              : exists
                ? "✓ Update Complete Licence Profile"
                : "+ Save Complete Licence Profile"}
          </button>

          <button
            type="button"
            onClick={resetForm}
            disabled={saving}
            className="rounded-xl border border-gray-200 bg-gray-50 px-6 py-4 font-bold text-gray-700 hover:bg-gray-100"
          >
            Reset Form
          </button>
        </div>

      </form>

      <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-900">
        <b>Important:</b> Government verification status ko Verified
        tabhi select karein jab official UP FSDA record se licence
        details confirm ho chuki hon.
      </div>

    </div>
  );
}
