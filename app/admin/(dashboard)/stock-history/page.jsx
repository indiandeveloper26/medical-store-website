
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Swal from "sweetalert2";

export default function Page() {
  const [list, setList] = useState([]);
  const [stats, setStats] = useState({
    totalMedicines: 0,
    inStock: 0,
    outOfStock: 0,
    lowStock: 0,
  });

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH REAL DATA
  const fetchStockHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("/api/stock-history", {
        method: "GET",
        credentials: "include",
        cache: "no-store",
      });

      const result = await res.json();

      if (!res.ok || !result.success) {
        throw new Error(result.message || "Stock data fetch failed");
      }

      setList(result.data || []);
      setStats(result.stats || {
        totalMedicines: 0,
        inStock: 0,
        outOfStock: 0,
        lowStock: 0,
      });
    } catch (err) {
      console.error("STOCK HISTORY ERROR:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStockHistory();
  }, []);

  // SEARCH + FILTER
  const filtered = useMemo(() => {
    return list.filter((item) => {
      const medicineName = item.name || "";
      const brand = item.brand || "";
      const batch = item.batchNumber || "";

      const matchSearch =
        medicineName.toLowerCase().includes(search.toLowerCase()) ||
        brand.toLowerCase().includes(search.toLowerCase()) ||
        batch.toLowerCase().includes(search.toLowerCase());

      const quantity = Number(item.quantity || 0);

      let matchFilter = true;

      if (filter === "In Stock") {
        matchFilter = quantity > 0 && item.status === "Active";
      } else if (filter === "Out of Stock") {
        matchFilter = quantity <= 0 || item.status === "Inactive";
      } else if (filter === "Low Stock") {
        matchFilter =
          quantity > 0 &&
          quantity <= Number(item.minStock || 0);
      }

      return matchSearch && matchFilter;
    });
  }, [list, search, filter]);

  // STATUS STYLE
  const getStockStatus = (item) => {
    const quantity = Number(item.quantity || 0);

    if (item.status === "Inactive" || quantity <= 0) {
      return {
        label: "Out of Stock",
        icon: "✕",
        style: "bg-red-100 text-red-700",
      };
    }

    if (quantity <= Number(item.minStock || 0)) {
      return {
        label: "Low Stock",
        icon: "⚠",
        style: "bg-yellow-100 text-yellow-800",
      };
    }

    return {
      label: "In Stock",
      icon: "✓",
      style: "bg-green-100 text-green-800",
    };
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    const parsed = new Date(date);

    if (isNaN(parsed.getTime())) return "Date unavailable";

    return parsed.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            Stock History
          </h1>
          <p className="text-gray-500 mt-1">
            Medicines ka current stock aur inventory status
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={fetchStockHistory}
            disabled={loading}
            className="bg-white border px-5 py-3 rounded-xl font-bold hover:bg-gray-50"
          >
            ↻ Refresh
          </button>

          <Link
            href="/admin/medicines"
            className="bg-green-600 text-white px-5 py-3 rounded-xl font-extrabold hover:bg-green-700"
          >
            + Medicines
          </Link>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">

        {[
          {
            icon: "📋",
            number: stats.totalMedicines,
            label: "Total Medicines",
            color: "text-gray-900",
          },
          {
            icon: "✓",
            number: stats.inStock,
            label: "In Stock",
            color: "text-green-700",
          },
          {
            icon: "✕",
            number: stats.outOfStock,
            label: "Out of Stock",
            color: "text-red-600",
          },
          {
            icon: "⚠",
            number: stats.lowStock,
            label: "Low Stock",
            color: "text-yellow-700",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white rounded-3xl shadow-sm p-5 border border-gray-100"
          >
            <p className="text-3xl">{item.icon}</p>
            <p className={`text-3xl font-extrabold mt-2 ${item.color}`}>
              {item.number}
            </p>
            <p className="text-gray-500 font-medium text-sm mt-1">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* SEARCH + FILTER */}
      <div className="bg-white rounded-3xl shadow-sm p-4 border border-gray-100">

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Medicine, brand ya batch number search karein..."
          className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
        />

        <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
          {[
            "All",
            "In Stock",
            "Out of Stock",
            "Low Stock",
          ].map((f) => {
            const count =
              f === "All"
                ? stats.totalMedicines
                : f === "In Stock"
                  ? stats.inStock
                  : f === "Out of Stock"
                    ? stats.outOfStock
                    : stats.lowStock;

            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={
                  filter === f
                    ? "bg-green-600 text-white px-4 py-2.5 rounded-full font-bold shrink-0"
                    : "bg-gray-100 text-gray-700 px-4 py-2.5 rounded-full font-semibold shrink-0 hover:bg-gray-200"
                }
              >
                {f} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* RESULT COUNT */}
      <div className="flex justify-between items-center">
        <p className="text-gray-500 font-medium">
          {filtered.length} medicines dikh rahi hain
        </p>
      </div>

      {/* LOADING */}
      {loading && (
        <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
          <div className="animate-spin w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full mx-auto" />
          <p className="text-gray-500 mt-4 font-semibold">
            Stock data load ho raha hai...
          </p>
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="bg-red-50 border border-red-200 rounded-3xl p-6 text-center">
          <p className="text-red-600 font-bold">
            {error}
          </p>
          <button
            onClick={fetchStockHistory}
            className="mt-4 bg-red-600 text-white px-5 py-2 rounded-xl font-bold"
          >
            Retry
          </button>
        </div>
      )}

      {/* MEDICINE LIST */}
      {!loading && !error && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

          {filtered.map((item, index) => {
            const status = getStockStatus(item);

            return (
              <div
                key={item._id}
                className={`p-4 sm:p-5 flex gap-4 ${index !== filtered.length - 1
                    ? "border-b border-gray-100"
                    : ""
                  }`}
              >
                {/* ICON */}
                <div className="shrink-0">
                  <div
                    className={`w-11 h-11 rounded-full grid place-items-center font-extrabold ${status.style}`}
                  >
                    {status.icon}
                  </div>
                </div>

                {/* DETAILS */}
                <div className="flex-1 min-w-0">

                  <div className="flex flex-col sm:flex-row sm:justify-between gap-2">

                    <div className="min-w-0">
                      <p className="font-extrabold text-gray-900 truncate">
                        {item.name || "Unnamed Medicine"}
                      </p>

                      <p className="text-sm text-gray-500 mt-0.5">
                        {item.brand || "No brand specified"}
                      </p>
                    </div>

                    <span
                      className={`h-fit px-3 py-1 rounded-full text-xs font-extrabold shrink-0 w-fit ${status.style}`}
                    >
                      {status.label}
                    </span>
                  </div>

                  {/* QUANTITY */}
                  <div className="flex flex-wrap items-center gap-2 mt-3">

                    <span className="bg-gray-100 text-xs font-bold px-3 py-1.5 rounded-full">
                      📦 Quantity: {item.quantity ?? 0}
                    </span>

                    <span className="bg-gray-100 text-xs font-semibold px-3 py-1.5 rounded-full">
                      ⚠ Min Stock: {item.minStock ?? 0}
                    </span>

                    {item.batchNumber && (
                      <span className="bg-gray-100 text-xs font-semibold px-3 py-1.5 rounded-full">
                        Batch: {item.batchNumber}
                      </span>
                    )}

                    {item.expiryDate && (
                      <span className="bg-gray-100 text-xs font-semibold px-3 py-1.5 rounded-full">
                        📅 Expiry: {formatDate(item.expiryDate).split(",")[0]}
                      </span>
                    )}
                  </div>

                  {/* UPDATED DATE */}
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                    <span className="text-xs text-gray-500">
                      🕐 Last Updated: {formatDate(item.updatedAt || item.createdAt)}
                    </span>
                  </div>

                </div>
              </div>
            );
          })}

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div className="p-12 text-center">
              <p className="text-5xl">📋</p>
              <h3 className="font-extrabold text-xl mt-3">
                Medicine nahi mili
              </h3>
              <p className="text-gray-500 mt-1">
                Search ya filter badal kar dekhein.
              </p>
            </div>
          )}
        </div>
      )}

      {/* NOTE */}
      <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 text-sm text-blue-900">
        <b>Note:</b> Yeh data MongoDB se real-time fetch hota hai.
        Medicine ka stock update karne par latest quantity aur
        updated date yahan dikhegi.
      </div>

    </div>
  );
}
