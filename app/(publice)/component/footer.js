import Link from "next/link";
import { storeData, qrCodes } from "../../lib/data";
import VER from "../../lib/ver";

export default function Footer() {
  const s = storeData;

  // Admin me jo QR Public ON hai, uska pehla wala footer me dikhega
  const mainQr = qrCodes.find((q) => q.showPublic);

  const qrImage = (value, size = 200) =>
    "https://api.qrserver.com/v1/create-qr-code/?size=" +
    size + "x" + size +
    "&margin=10&data=" + encodeURIComponent(value);

  return (
    <footer className="bg-gray-950 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {/* Store */}
        <div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-green-600 grid place-items-center text-2xl font-extrabold shrink-0">
              +
            </div>
            <div className="min-w-0">
              <h4 className="font-extrabold text-lg leading-tight truncate">{s.storeName}</h4>
              <p className="text-green-400 text-xs font-semibold">{s.tagline}</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm mt-4">📍 {s.address}</p>
          <p className="text-gray-400 text-sm mt-1">📞 +91 {s.mobile}</p>
          <p className="text-gray-400 text-sm mt-1">✉️ {s.email}</p>
        </div>

        {/* Quick Link */}
        <div>
          <h4 className="font-extrabold">Quick Link</h4>
          <div className="mt-4 space-y-2.5 text-gray-400 text-sm">
            <Link href="/" className="block hover:text-green-400">Home</Link>
            <Link href="/stock" className="block hover:text-green-400">Medicine Stock</Link>
            <Link href="/licence" className="block hover:text-green-400">Licence Details</Link>
            <Link href="/pharmacist" className="block hover:text-green-400">Our Pharmacist</Link>
            <Link href="/contact" className="block hover:text-green-400">Contact / Enquiry</Link>
          </div>
        </div>

        {/* Licence + Timing */}
        <div>
          <h4 className="font-extrabold">Licence Aur Timing</h4>
          <div className="mt-4 space-y-2.5 text-gray-400 text-sm">
            <p>📄 Form 20: <span className="text-white font-semibold">{s.licence.form20}</span></p>
            <p>📄 Form 21: <span className="text-white font-semibold">{s.licence.form21}</span></p>
            <p>✓ Valid Till: <span className="text-white font-semibold">{s.licence.validTill}</span></p>
            <p>👨‍⚕️ {s.pharmacist.name}, {s.pharmacist.qualification}</p>
            <p>🪪 Reg. No: {s.pharmacist.registrationNo}</p>
            <p>🕐 {s.timing}</p>
          </div>
        </div>

        {/* QR Code */}
        <div className="flex lg:justify-end">
          {mainQr ? (
            <div className="flex gap-4 items-center">
              <img
                src={qrImage(mainQr.value)}
                alt={mainQr.title}
                className="w-28 h-28 bg-white p-2 rounded-2xl shrink-0"
              />
              <div>
                <p className="text-sm text-gray-400">Counter par</p>
                <p className="font-extrabold">QR Scan Karein</p>
                <p className="text-sm text-gray-400 mt-1">{mainQr.title}</p>
                <a
                  href={mainQr.value}
                  target="_blank"
                  className="inline-block text-green-400 text-sm font-bold mt-2"
                >
                  Bina Scan Kholo →
                </a>
              </div>
            </div>
          ) : (
            <p className="text-gray-400 text-sm">QR code jald aa raha hai.</p>
          )}
        </div>
      </div>

      {/* Neeche Wali Line */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between gap-2 text-sm text-gray-500">
          <p>© 2026 {s.storeName}, {s.city}. Sab haq surakshit.</p>
          <p>Prescription wali dawai bina prescription nahi milegi.</p>
           <span className="text-[10px] font-bold text-gray-400">
                                      {VER || ""}
                                    </span>
        </div>
      </div>
    </footer>
  );
}