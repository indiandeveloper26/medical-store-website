
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API = "/api/public/pharmacist";

export default function PharmacistPage() {
  const [pharmacists, setPharmacists] = useState([]);
  const [main, setMain] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPharmacists = async () => {
      try {
        const res = await fetch(API, {
          cache: "no-store",
        });

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load pharmacists"
          );
        }

        setPharmacists(result.data || []);
        setMain(result.mainPharmacist || null);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPharmacists();
  }, []);

  const formatTime = (time) => {
    if (!time) return "Not Available";
    return time;
  };

  const getTiming = (p) => {
    return `${formatTime(p.dutyStart)} - ${formatTime(p.dutyEnd)}`;
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f6fbf7]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="mt-4 text-gray-600 font-semibold">
            Loading Pharmacists...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f6fbf7] p-5">
        <div className="bg-white p-8 rounded-3xl shadow text-center">
          <h2 className="text-xl font-bold">
            Unable to Load Pharmacists
          </h2>
          <p className="text-gray-500 mt-2">{error}</p>
          <Link
            href="/"
            className="inline-block mt-5 bg-green-600 text-white px-6 py-3 rounded-xl font-bold"
          >
            Back Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6fbf7] p-4 sm:p-6 lg:p-10">

      <div className="max-w-6xl mx-auto">

        <Link href="/" className="text-green-700 font-bold">
          ← Home Par Wapas
        </Link>

        {/* Header */}
        <div className="bg-green-700 text-white rounded-3xl p-6 sm:p-8 mt-5">

          <p className="text-green-100 font-medium">
            Uttar Pradesh FSDA Compliance
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
            Registered Pharmacist
          </h1>

          <p className="mt-2 text-green-100">
            Registered pharmacy professionals
          </p>

          <div className="flex flex-wrap gap-3 mt-5">
            <span className="bg-white/10 px-4 py-2 rounded-xl text-sm font-bold">
              Total: {pharmacists.length}
            </span>

            <span className="bg-white/10 px-4 py-2 rounded-xl text-sm font-bold">
              Active: {pharmacists.filter(p => p.status === "Active").length}
            </span>
          </div>

        </div>

        {/* Main Pharmacist */}
        {main && (
          <div className="bg-white rounded-3xl shadow-sm p-6 sm:p-8 mt-5 grid md:grid-cols-3 gap-8">

            <div className="text-center">

              <img
                src={
                  main.photo ||
                  "https://placehold.co/400x400?text=Pharmacist"
                }
                alt={main.name}
                className="w-44 h-44 rounded-3xl object-cover mx-auto shadow-lg"
              />

              <span className="inline-block bg-green-600 text-white text-sm font-bold px-4 py-1 rounded-full mt-4">
                ✓ Main Pharmacist
              </span>

              <h2 className="text-2xl font-extrabold mt-3">
                {main.name}
              </h2>

              <p className="text-gray-500">
                {main.qualification} | {main.experience} Years Experience
              </p>

              <span className={`inline-block mt-3 px-4 py-1 rounded-full text-xs font-bold ${main.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700"
                }`}>
                {main.status}
              </span>

            </div>

            <div className="md:col-span-2">

              <h3 className="text-xl font-extrabold mb-3">
                Pharmacist Details
              </h3>

              {[
                ["Naam", main.name],
                ["Qualification", main.qualification],
                ["Registration No.", main.registrationNumber],
                ["Experience", `${main.experience} Years`],
                ["Duty Start", main.dutyStart],
                ["Duty End", main.dutyEnd],
                ["Store Timing", getTiming(main)],
                ["Mobile", main.phone],
                ["Email", main.email || "Not Available"],
                ["Status", main.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="grid sm:grid-cols-2 gap-1 py-2.5 border-b border-gray-100"
                >
                  <p className="text-gray-500 font-medium">
                    {label}
                  </p>

                  <p className="font-bold break-words">
                    {value || "Not Available"}
                  </p>
                </div>
              ))}

              <div className="flex flex-wrap gap-3 mt-5">

                <a
                  href={`tel:${main.phone}`}
                  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-bold"
                >
                  Call Karein
                </a>

                <Link
                  href="/licence"
                  className="bg-white border border-green-600 text-green-700 px-6 py-3 rounded-xl font-bold"
                >
                  Licence Dekhein
                </Link>

              </div>

            </div>

          </div>
        )}

        {/* All Pharmacists */}
        <h3 className="text-2xl font-extrabold mt-10 mb-4">
          Store Ke Saare Pharmacist
        </h3>

        {pharmacists.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center">
            <div className="text-5xl">👨‍⚕️</div>
            <h3 className="text-xl font-bold mt-4">
              No Pharmacist Available
            </h3>
            <p className="text-gray-500 mt-2">
              Pharmacist information will appear here.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {pharmacists.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-3xl shadow-sm p-5"
              >

                <div className="text-center">

                  <img
                    src={
                      p.photo ||
                      "https://placehold.co/400x400?text=Pharmacist"
                    }
                    alt={p.name}
                    className="w-28 h-28 rounded-full object-cover mx-auto"
                  />

                  <h4 className="font-extrabold text-xl mt-3">
                    {p.name}
                  </h4>

                  <p className="text-gray-500">
                    {p.qualification} | {p.experience} Years
                  </p>

                  <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full mt-3 ${p.status === "Active"
                      ? "bg-green-100 text-green-800"
                      : p.status === "On Leave"
                        ? "bg-orange-100 text-orange-800"
                        : "bg-gray-100 text-gray-700"
                    }`}>
                    {p.status}
                  </span>

                </div>

                <div className="text-left text-sm mt-4 space-y-2 bg-gray-50 rounded-2xl p-4">

                  <p>
                    <b>Reg. No:</b>{" "}
                    {p.registrationNumber}
                  </p>

                  <p>
                    <b>Experience:</b>{" "}
                    {p.experience} Years
                  </p>

                  <p>
                    <b>Duty:</b>{" "}
                    {getTiming(p)}
                  </p>

                  <p>
                    <b>Mobile:</b>{" "}
                    {p.phone}
                  </p>

                  {p.email && (
                    <p className="break-all">
                      <b>Email:</b> {p.email}
                    </p>
                  )}

                </div>

                <a
                  href={`tel:${p.phone}`}
                  className="block bg-green-600 hover:bg-green-700 text-white text-center py-3 rounded-xl font-bold mt-4"
                >
                  Call Pharmacist
                </a>

              </div>
            ))}

          </div>
        )}

        <p className="text-center text-sm text-gray-500 mt-8">
          Pharmacist information is provided by the pharmacy.
          Registration details should be verified with the relevant Pharmacy Council.
        </p>

      </div>
    </main>
  );
}
