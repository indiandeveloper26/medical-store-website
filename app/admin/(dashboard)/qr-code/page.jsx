
"use client";

import { useEffect, useMemo, useState } from "react";
import { storeData } from "../../../lib/data";

const API_URL = "/api/admin/qr";

const emptyForm = {
  title: "",
  type: "Website",
  value: "",
  note: "",
  showPublic: true,
};

const qrImage = (value, size = 400) =>
  "https://api.qrserver.com/v1/create-qr-code/?size=" +
  size +
  "x" +
  size +
  "&margin=10&data=" +
  encodeURIComponent(value || "");

const formatDate = (date) => {
  if (!date) return "--";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function Page() {
  const s = storeData;

  const [list, setList] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selected, setSelected] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [togglingId, setTogglingId] = useState(null);
  const [error, setError] = useState("");

  // ==========================================
  // API RESPONSE
  // ==========================================

  const getResponse = async (res) => {
    const text = await res.text();

    let result;

    try {
      result = text ? JSON.parse(text) : {};
    } catch {
      throw new Error("Server ne invalid response diya.");
    }

    if (!res.ok || !result.success) {
      throw new Error(
        result.message || `Request failed: ${res.status}`
      );
    }

    return result;
  };

  // ==========================================
  // DATABASE DATA TO FRONTEND FORMAT
  // ==========================================

  const formatQR = (item) => ({
    id: item._id,
    _id: item._id,
    title: item.title || "",
    type: item.type === "Custom" ? "Other" : item.type,
    value: item.value || "",
    note: item.description || "",
    showPublic: Boolean(item.isPublic),
    date: formatDate(item.createdAt),
    createdAt: item.createdAt,
  });

  // ==========================================
  // GET ALL QR
  // ==========================================

  const fetchQR = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(API_URL, {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await getResponse(res);

      const qrList = (result.data || []).map(formatQR);

      setList(qrList);

      setSelected((previous) => {
        if (!qrList.length) return null;

        if (previous) {
          return (
            qrList.find((item) => item.id === previous.id) ||
            qrList[0]
          );
        }

        return qrList[0];
      });
    } catch (err) {
      console.error("FETCH QR ERROR:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQR();
  }, []);

  // ==========================================
  // STATS
  // ==========================================

  const stats = useMemo(
    () => ({
      total: list.length,
      public: list.filter((q) => q.showPublic).length,
      private: list.filter((q) => !q.showPublic).length,
    }),
    [list]
  );

  // ==========================================
  // FORM FIELD
  // ==========================================

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // ==========================================
  // CREATE / UPDATE
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (!form.title.trim() || !form.value.trim()) {
      alert("QR ka naam aur link required hai.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        title: form.title.trim(),
        type: form.type === "Other" ? "Custom" : form.type,
        value: form.value.trim(),
        description: form.note.trim(),
        isPublic: Boolean(form.showPublic),
      };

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

      const savedQR = formatQR(result.data);

      if (editId) {
        setList((previous) =>
          previous.map((item) =>
            item.id === editId ? savedQR : item
          )
        );

        setSelected(savedQR);
        alert("QR code update ho gaya.");
      } else {
        setList((previous) => [savedQR, ...previous]);
        setSelected(savedQR);
        alert("Naya QR code ban gaya.");
      }

      setForm({ ...emptyForm });
      setEditId(null);
      setShowForm(false);
    } catch (err) {
      console.error("SAVE QR ERROR:", err);
      alert(err.message || "QR save nahi hua.");
    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // EDIT
  // ==========================================

  const handleEdit = (item) => {
    setForm({
      title: item.title,
      type: item.type,
      value: item.value,
      note: item.note,
      showPublic: item.showPublic,
    });

    setEditId(item.id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // DELETE
  // ==========================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Ye QR code permanently delete kar dein?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);

      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        credentials: "include",
        cache: "no-store",
      });

      await getResponse(res);

      setList((previous) => {
        const updated = previous.filter(
          (item) => item.id !== id
        );

        setSelected((current) => {
          if (current?.id !== id) return current;
          return updated[0] || null;
        });

        return updated;
      });

      alert("QR code delete ho gaya.");
    } catch (err) {
      console.error("DELETE QR ERROR:", err);
      alert(err.message || "Delete failed.");
    } finally {
      setDeletingId(null);
    }
  };

  // ==========================================
  // PUBLIC ON / OFF
  // ==========================================

  const togglePublic = async (item) => {
    try {
      setTogglingId(item.id);

      const newStatus = !item.showPublic;

      const res = await fetch(`${API_URL}/${item.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        cache: "no-store",
        body: JSON.stringify({
          isPublic: newStatus,
        }),
      });

      const result = await getResponse(res);

      const updatedQR = formatQR(result.data);

      setList((previous) =>
        previous.map((q) =>
          q.id === item.id ? updatedQR : q
        )
      );

      setSelected((previous) =>
        previous?.id === item.id ? updatedQR : previous
      );
    } catch (err) {
      console.error("TOGGLE PUBLIC ERROR:", err);
      alert(err.message || "Public status update nahi hua.");
    } finally {
      setTogglingId(null);
    }
  };

  // ==========================================
  // QUICK QR
  // ==========================================

  const quickQr = (type) => {
    const values = {
      Website: s.website,
      WhatsApp: "https://wa.me/91" + s.mobile,
      Call: "tel:+91" + s.mobile,
      "UPI Payment":
        "upi://pay?pa=" +
        s.mobile +
        "@upi&pn=" +
        encodeURIComponent(s.storeName),
      Location:
        "https://maps.google.com/?q=" +
        encodeURIComponent(s.storeName + " " + s.city),
      Licence: s.website + "/licence",
      Stock: s.website + "/stock",
    };

    setForm({
      ...emptyForm,
      type,
      value: values[type] || "",
      title: type + " QR",
      note: `Scan karke ${type.toLowerCase()} open karein.`,
    });

    setEditId(null);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ==========================================
  // CANCEL
  // ==========================================

  const cancelForm = () => {
    setForm({ ...emptyForm });
    setEditId(null);
    setShowForm(false);
  };

  // ==========================================
  // DOWNLOAD QR
  // ==========================================

  const downloadQR = (item) => {
    if (!item) return;

    const link = document.createElement("a");

    link.href = qrImage(item.value, 1000);
    link.download =
      item.title.replace(/[^a-z0-9]/gi, "-") + "-QR.png";

    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // ==========================================
  // PRINT QR
  // ==========================================

  const printQR = (item) => {
    if (!item) return;

    const image = qrImage(item.value, 800);

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Browser ne print window block kar di. Popups allow karein.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>${item.title}</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              text-align: center;
              padding: 30px;
            }
            img {
              width: 350px;
              max-width: 90%;
            }
            h2 { margin-bottom: 8px; }
            p { word-break: break-all; }
            @media print {
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <h2>${item.title}</h2>
          <img src="${image}" />
          <p>${item.value}</p>
          <button onclick="window.print()">Print QR</button>
        </body>
      </html>
    `);

    printWindow.document.close();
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
            QR Code Generate Karein
          </h1>

          <p className="text-gray-500">
            {s.storeName} | QR banao, print karo, website par dikhao
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(true);
            setEditId(null);
            setForm({ ...emptyForm });
          }}
          className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold h-fit"
        >
          + QR Code Banao
        </button>
      </div>

      {/* STATS */}

      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          ["🔳", stats.total, "Total QR", "text-gray-900"],
          ["🌐", stats.public, "Public Par Dikhega", "text-green-700"],
          ["🔒", stats.private, "Sirf Admin", "text-red-600"],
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

      {/* QUICK QR */}

      <div className="bg-white rounded-3xl shadow-sm p-5 mt-5">
        <h3 className="font-extrabold">⚡ Jaldi QR Banao</h3>

        <p className="text-sm text-gray-500 mt-1">
          Button dabao, link apne aap bhar jayega.
        </p>

        <div className="flex flex-wrap gap-2 mt-4">
          {[
            "Website",
            "WhatsApp",
            "Call",
            "UPI Payment",
            "Location",
            "Licence",
            "Stock",
          ].map((type) => (
            <button
              key={type}
              onClick={() => quickQr(type)}
              className="bg-green-100 text-green-800 px-4 py-2.5 rounded-full font-bold text-sm"
            >
              {type} QR
            </button>
          ))}
        </div>
      </div>

      {/* ERROR */}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-4 mt-5">
          <p className="font-bold">QR Load Error</p>
          <p className="text-sm mt-1">{error}</p>

          <button
            onClick={fetchQR}
            className="underline font-bold mt-2"
          >
            Retry
          </button>
        </div>
      )}

      {/* ADD / EDIT FORM */}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5"
        >
          <h2 className="text-2xl font-extrabold">
            {editId ? "QR Code Update Karein" : "Naya QR Code Banao"}
          </h2>

          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4 h-fit">
              <div>
                <label className="font-semibold text-sm">
                  QR Ka Naam *
                </label>

                <input
                  required
                  value={form.title}
                  onChange={(e) =>
                    updateField("title", e.target.value)
                  }
                  placeholder="Jaise: Store Website QR"
                  className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
                />
              </div>

              <div>
                <label className="font-semibold text-sm">
                  QR Type
                </label>

                <select
                  value={form.type}
                  onChange={(e) =>
                    updateField("type", e.target.value)
                  }
                  className="w-full border rounded-xl px-4 py-3 mt-1 bg-white outline-none focus:ring-2 ring-green-500"
                >
                  {[
                    "Website",
                    "WhatsApp",
                    "Call",
                    "UPI Payment",
                    "Location",
                    "Licence",
                    "Stock",
                    "Other",
                  ].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-sm">
                  Link / Number *
                </label>

                <input
                  required
                  value={form.value}
                  onChange={(e) =>
                    updateField("value", e.target.value)
                  }
                  placeholder="https://example.com"
                  className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
                />

                <p className="text-xs text-gray-500 mt-1">
                  Scan karne par yehi open hoga.
                </p>
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-sm">
                  Note
                </label>

                <input
                  value={form.note}
                  onChange={(e) =>
                    updateField("note", e.target.value)
                  }
                  placeholder="Jaise: Scan karke website khulegi"
                  className="w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500"
                />
              </div>

              <label className="sm:col-span-2 flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.showPublic}
                  onChange={(e) =>
                    updateField("showPublic", e.target.checked)
                  }
                  className="w-5 h-5 accent-green-600"
                />

                <span className="font-semibold text-sm">
                  Public website par dikhao

                  <span className="block text-gray-500 font-normal">
                    Band karne par sirf admin mein dikhega.
                  </span>
                </span>
              </label>
            </div>

            {/* LIVE PREVIEW */}

            <div className="bg-gray-50 rounded-3xl p-5 text-center h-fit">
              <p className="text-xs font-extrabold text-gray-500">
                LIVE PREVIEW
              </p>

              {form.value ? (
                <img
                  src={qrImage(form.value)}
                  alt="QR Preview"
                  className="w-48 h-48 mx-auto mt-4 rounded-2xl bg-white p-2 border"
                />
              ) : (
                <div className="w-48 h-48 mx-auto mt-4 rounded-2xl bg-white border grid place-items-center text-6xl">
                  🔳
                </div>
              )}

              <p className="font-extrabold mt-4">
                {form.title || "QR Ka Naam"}
              </p>

              <p className="text-sm text-gray-500 break-all">
                {form.value || "Link dalte hi QR ban jayega"}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-green-600 text-white py-4 rounded-xl font-extrabold disabled:opacity-50"
            >
              {saving
                ? "Please Wait..."
                : editId
                  ? "Update Karein"
                  : "QR Code Add Karein"}
            </button>

            <button
              type="button"
              onClick={cancelForm}
              disabled={saving}
              className="bg-gray-100 px-8 py-4 rounded-xl font-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* QR PREVIEW AND LIST */}

      {loading ? (
        <div className="bg-white rounded-3xl p-12 mt-5 text-center">
          <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto" />

          <p className="text-gray-500 mt-3">
            QR codes load ho rahe hain...
          </p>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-5 mt-5 items-start">
          {/* SELECTED QR */}

          {selected && (
            <div className="bg-gray-950 text-white rounded-3xl p-6 text-center">
              <div className="bg-white rounded-3xl p-5">
                <p className="text-green-700 font-extrabold text-sm">
                  + {s.storeName}
                </p>

                <img
                  src={qrImage(selected.value, 600)}
                  alt={selected.title}
                  className="w-full max-w-64 aspect-square mx-auto mt-3"
                />

                <p className="text-gray-900 font-extrabold text-lg mt-3">
                  {selected.title}
                </p>

                <p className="text-gray-500 text-sm">
                  {selected.note}
                </p>

                <p className="text-gray-400 text-xs mt-2 break-all">
                  {selected.value}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-4">
                <button
                  onClick={() => downloadQR(selected)}
                  className="bg-green-600 py-3 rounded-xl font-extrabold text-sm"
                >
                  ⬇️ Download
                </button>

                <button
                  onClick={() => printQR(selected)}
                  className="bg-white/10 py-3 rounded-xl font-extrabold text-sm"
                >
                  🖨️ Print
                </button>
              </div>

              <p className="text-gray-400 text-xs mt-3">
                Download karke counter par chipka do.
              </p>
            </div>
          )}

          {/* QR LIST */}

          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {list.map((q) => (
              <div
                key={q.id}
                className={
                  "bg-white rounded-3xl shadow-sm p-5 " +
                  (selected?.id === q.id
                    ? "ring-2 ring-green-600"
                    : "")
                }
              >
                <div className="flex gap-4">
                  <img
                    src={qrImage(q.value, 200)}
                    alt={q.title}
                    className="w-24 h-24 rounded-2xl border shrink-0 cursor-pointer"
                    onClick={() => setSelected(q)}
                  />

                  <div className="min-w-0">
                    <h3 className="font-extrabold leading-snug">
                      {q.title}
                    </h3>

                    <span className="inline-block bg-green-100 text-green-800 text-xs font-extrabold px-2.5 py-1 rounded-full mt-1.5">
                      {q.type}
                    </span>

                    <p className="text-xs text-gray-500 mt-2 break-all line-clamp-2">
                      {q.value}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mt-3">
                  {q.note}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  📅 {q.date}
                </p>

                <button
                  onClick={() => togglePublic(q)}
                  disabled={togglingId === q.id}
                  className={
                    q.showPublic
                      ? "w-full bg-green-100 text-green-800 py-2.5 rounded-xl font-bold text-sm mt-4 disabled:opacity-50"
                      : "w-full bg-gray-100 text-gray-600 py-2.5 rounded-xl font-bold text-sm mt-4 disabled:opacity-50"
                  }
                >
                  {togglingId === q.id
                    ? "Updating..."
                    : q.showPublic
                      ? "🌐 Public Par Dikh Raha Hai"
                      : "🔒 Public Par Band Hai"}
                </button>

                <div className="grid grid-cols-3 gap-2 mt-2">
                  <button
                    onClick={() => setSelected(q)}
                    className="bg-gray-100 py-2.5 rounded-xl font-bold text-sm"
                  >
                    Dekho
                  </button>

                  <button
                    onClick={() => handleEdit(q)}
                    className="bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm"
                  >
                    Update
                  </button>

                  <button
                    onClick={() => handleDelete(q.id)}
                    disabled={deletingId === q.id}
                    className="bg-red-100 text-red-700 py-2.5 rounded-xl font-bold text-sm disabled:opacity-50"
                  >
                    {deletingId === q.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}

            {list.length === 0 && (
              <div className="sm:col-span-2 bg-white rounded-3xl p-10 text-center">
                <p className="text-5xl">🔳</p>

                <h3 className="font-extrabold text-xl mt-3">
                  Abhi koi QR code nahi hai
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Naya QR Code banane ke liye upar button dabayein.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FOOTER NOTE */}

      <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-6 text-sm">
        <b>Note:</b> QR details MongoDB mein save hoti hain.
        Public ON karne par QR record public API se available hoga.
        Private QR sirf admin dashboard mein dikhega.
      </div>
    </div>
  );
}
