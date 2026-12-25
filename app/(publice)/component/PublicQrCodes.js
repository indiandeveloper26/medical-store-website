import { storeData, qrCodes } from "../../lib/data";

export default function PublicQrCodes() {
  const publicQr = qrCodes.filter((q) => q.showPublic);

  return (
    <section className="bg-gray-950 text-white py-14">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center">
          <p className="text-green-400 font-extrabold text-sm">SCAN KAREIN</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-2">QR Code Scan Karo, Kaam Asan</h2>
          <p className="text-gray-400 mt-2">
            {storeData.storeName} | Mobile camera se scan karo
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {publicQr.map((q) => (
            <div key={q.id} className="bg-white text-gray-900 rounded-3xl p-6 text-center">
              <img
                src={"https://api.qrserver.com/v1/create-qr-code/?size=400x400&margin=10&data=" + encodeURIComponent(q.value)}
                alt={q.title}
                className="w-44 h-44 mx-auto"
              />
              <h3 className="font-extrabold text-lg mt-4">{q.title}</h3>
              <p className="text-gray-500 text-sm mt-1">{q.note}</p>
              <a href={q.value} target="_blank"
                className="inline-block bg-green-600 text-white px-6 py-2.5 rounded-full font-bold text-sm mt-4">
                Bina Scan Kholo
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}