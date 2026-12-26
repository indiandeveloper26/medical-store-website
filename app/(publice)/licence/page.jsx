
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const API = "/api/public/licence";

export default function LicencePage() {
  const [licence, setLicence] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLicence = async () => {
      try {
        const res = await fetch(API, {
          cache: "no-store",
        });

        const result = await res.json();

        if (!res.ok || !result.success) {
          throw new Error(result.message || "Licence not found");
        }

        setLicence(result.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLicence();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not Available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f6fbf7]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-gray-600 mt-4 font-semibold">
            Loading Licence Details...
          </p>
        </div>
      </main>
    );
  }

  if (error || !licence) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f6fbf7] p-5">
        <div className="bg-white p-8 rounded-3xl text-center max-w-md w-full shadow">
          <div className="text-5xl">📄</div>
          <h2 className="text-xl font-bold mt-4">
            Licence Not Found
          </h2>
          <p className="text-gray-500 mt-2">
            {error || "No licence information available."}
          </p>
          <Link href="/" className="inline-block mt-5 bg-green-600 text-white px-6 py-3 rounded-xl font-bold">
            ← Back Home
          </Link>
        </div>
      </main>
    );
  }

  const l = licence;

  const details = [
    ["Store Name", l.storeName],
    ["City", l.city],
    ["Licence Holder", l.licenceHolder],
    ["Father / Husband Name", l.fatherHusbandName],
    ["Licence Type", l.licenceType],
    ["Licence Issue Date", formatDate(l.issueDate)],
    ["Valid From", formatDate(l.validFrom)],
    ["Valid Till", formatDate(l.validTill)],
    ["Licence Status", l.status],
    ["Issued By", l.issuedBy],
    ["Licensing Authority", l.licensingAuthority],
    ["Licensed Premises", l.licensedPremises],
    ["Shop Area", l.shopArea],
    ["GSTIN", l.gstin],
    ["PAN", l.pan],
    ["FSSAI No.", l.fssaiNumber],
    ["Mobile", l.mobile],
    ["Email", l.email],
    ["Timing", l.timing],
    ["Open Days", l.openDays?.join(", ")],
  ];

  const verification = l.governmentVerification || {};

  const qrTarget =
    typeof window !== "undefined"
      ? window.location.href
      : "";

  const qrImage = l.licenceQrUrl ||
    `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrTarget)}`;

  return (
    <main className="min-h-screen bg-[#f6fbf7] p-4 sm:p-6 lg:p-10">

      <div className="max-w-6xl mx-auto">

        <Link
          href="/"
          className="text-green-700 font-bold"
        >
          ← Home Par Wapas
        </Link>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden mt-5">

          {/* Header */}
          <div className="bg-green-700 text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between gap-4">

            <div>
              <p className="text-green-100 font-medium">
                Uttar Pradesh FSDA Compliance
              </p>

              <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
                Drug Licence Details
              </h1>

              <p className="mt-2 text-green-100">
                {l.storeName}, {l.city}
              </p>
            </div>

            <div className="bg-white text-green-800 h-fit px-4 py-2 rounded-full font-extrabold">
              ✓ {l.status}
            </div>

          </div>

          <div className="p-6 sm:p-8 grid lg:grid-cols-3 gap-8">

            {/* Licence Information */}
            <div className="lg:col-span-2">

              <h2 className="text-xl font-extrabold text-gray-900 mb-4">
                Pharmacy Information
              </h2>

              {details.map(([label, value]) => (
                <div
                  key={label}
                  className="grid sm:grid-cols-2 gap-1 py-3 border-b border-gray-100"
                >
                  <p className="text-gray-500 font-medium">
                    {label}
                  </p>

                  <p className="font-bold text-gray-900 break-words">
                    {value || "Not Available"}
                  </p>
                </div>
              ))}

              {/* All Drug Licences */}
              <div className="mt-8">

                <h2 className="text-xl font-extrabold text-gray-900 mb-4">
                  Drug Licence Certificates
                </h2>

                <div className="space-y-4">

                  {l.licences?.length > 0 ? (
                    l.licences.map((item, index) => (
                      <div
                        key={item._id || index}
                        className="border border-green-100 bg-green-50 rounded-2xl p-4"
                      >
                        <div className="flex flex-col sm:flex-row justify-between gap-3">

                          <div>
                            <p className="text-sm text-green-700 font-bold">
                              {item.type}
                            </p>

                            <h3 className="text-lg font-extrabold text-gray-900 mt-1">
                              {item.number}
                            </h3>
                          </div>

                          {item.image && (
                            <a
                              href={item.image}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-bold h-fit text-center"
                            >
                              View Certificate ↗
                            </a>
                          )}

                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">
                      No licence certificates available.
                    </p>
                  )}

                </div>
              </div>

              {/* Government Verification */}
              <div className="mt-8 border border-blue-100 bg-blue-50 rounded-2xl p-5">

                <h2 className="font-extrabold text-gray-900 text-lg">
                  Government Verification
                </h2>

                <div className="mt-4 space-y-3 text-sm">

                  <p>
                    <b>Portal:</b>{" "}
                    {verification.portal || "UP FSDA"}
                  </p>

                  <p>
                    <b>Verification Status:</b>{" "}
                    {verification.verificationStatus || "Not Checked"}
                  </p>

                  <p>
                    <b>Official Firm Name:</b>{" "}
                    {verification.officialFirmName || "Not Available"}
                  </p>

                  <p>
                    <b>Official Address:</b>{" "}
                    {verification.officialAddress || "Not Available"}
                  </p>

                  <p>
                    <b>Reference:</b>{" "}
                    {verification.verificationReference || "Not Available"}
                  </p>

                  <p>
                    <b>Verified At:</b>{" "}
                    {formatDate(verification.verifiedAt)}
                  </p>

                  <p>
                    <b>Remarks:</b>{" "}
                    {verification.remarks || "No remarks"}
                  </p>

                </div>

                {verification.verificationUrl && (
                  <a
                    href={verification.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-5 bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-bold"
                  >
                    Verify on Official Portal ↗
                  </a>
                )}

              </div>

              {l.note && (
                <p className="text-sm text-gray-500 mt-6">
                  Note: {l.note}
                </p>
              )}

            </div>

            {/* Sidebar */}
            <div className="space-y-5">

              {/* Verification Card */}
              <div className="bg-green-50 border border-green-200 rounded-3xl p-5 text-center">

                <div className="text-4xl">🏥</div>

                <h3 className="font-extrabold text-xl mt-3">
                  {l.storeName}
                </h3>

                <p className="text-gray-600 text-sm mt-2">
                  Licensed Retail Pharmacy
                </p>

                <div className="mt-4 bg-white rounded-xl p-3">
                  <p className="text-xs text-gray-500">
                    Internal Verification
                  </p>

                  <p className={`font-extrabold mt-1 ${l.isVerified ? "text-green-700" : "text-orange-600"}`}>
                    {l.isVerified ? "✓ Verified" : "Not Verified"}
                  </p>
                </div>

                <p className="text-xs text-gray-500 mt-3">
                  Government Status: {verification.verificationStatus || "Not Checked"}
                </p>

              </div>

              {/* Licence QR */}
              <div className="bg-gray-950 text-white rounded-3xl p-5 text-center">

                <img
                  src={qrImage}
                  alt="Licence QR Code"
                  className="w-40 h-40 object-contain bg-white p-2 rounded-2xl mx-auto"
                />

                <p className="font-bold mt-3">
                  Licence QR Code
                </p>

                <p className="text-gray-400 text-sm mt-2 break-all">
                  {qrTarget}
                </p>

              </div>

              {/* Call */}
              {l.mobile && (
                <a
                  href={`tel:${l.mobile}`}
                  className="block bg-green-600 hover:bg-green-700 text-white text-center py-4 rounded-2xl font-extrabold"
                >
                  Call: {l.mobile}
                </a>
              )}

              {/* Email */}
              {l.email && (
                <a
                  href={`mailto:${l.email}`}
                  className="block bg-gray-900 hover:bg-black text-white text-center py-4 rounded-2xl font-extrabold"
                >
                  Email Pharmacy
                </a>
              )}

            </div>

          </div>

        </div>

        <p className="text-center text-xs text-gray-500 mt-8">
          © {new Date().getFullYear()} {l.storeName}. All rights reserved.
        </p>

      </div>

    </main>
  );
}
