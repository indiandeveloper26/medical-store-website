import Link from "next/link";
import { storeData } from "../../lib/data";


export default function page() {
  const s = storeData;
  const l = s.licence;
  const p = s.pharmacist;

  const details = [
    ["Store Name", s.storeName],
    ["Licence Holder", l.holderName],
    ["Father / Husband Name", l.fatherName],
    ["Licence Type", l.licenceType],
    ["Form 20 Licence No.", l.form20],
    ["Form 21 Licence No.", l.form21],
    ["Form 20C Licence No.", l.form20C],
    ["Licence Issue Date", l.issueDate],
    ["Valid From", l.validFrom],
    ["Valid Till", l.validTill],
    ["Licence Status", l.status],
    ["Issued By", l.issuedBy],
    ["Licensing Authority", l.licensingAuthority],
    ["Licensed Premises", l.premises],
    ["Shop Area", l.area],
    ["GSTIN", l.gstin],
    ["PAN", l.pan],
    ["FSSAI No.", l.fssai],
    ["Mobile", s.mobile],
    ["Email", s.email],
    ["Timing", s.timing],
    ["Open Days", s.openDays],
  ];

  return (
    <main className="min-h-screen bg-[#f6fbf7] p-4 sm:p-6 lg:p-10">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="text-green-700 font-bold">← Home Par Wapas</Link>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden mt-5">
          <div className="bg-green-700 text-white p-6 sm:p-8 flex flex-col sm:flex-row justify-between gap-4">
            <div>
              <p className="text-green-100 font-medium">Uttar Pradesh FSDA Compliance</p>
              <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">Drug Licence Details</h1>
              <p className="mt-2 text-green-100">{s.storeName}, {s.city}</p>
            </div>
            <div className="bg-white text-green-800 h-fit px-4 py-2 rounded-full font-extrabold">✓ {l.status}</div>
          </div>

          <div className="p-6 sm:p-8 grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              {details.map(([label, value]) => (
                <div key={label} className="grid sm:grid-cols-2 gap-1 py-3 border-b">
                  <p className="text-gray-500 font-medium">{label}</p>
                  <p className="font-bold break-words">{value}</p>
                </div>
              ))}
              <p className="text-sm text-gray-500 mt-5">
                Note: Ye dummy data hai demo ke liye. Real store ke liye licence par likha hua naam, number aur address hi dalna hai.
              </p>
            </div>

            <div className="space-y-5">
              <div className="bg-green-50 border border-green-200 rounded-3xl p-5 text-center">
                <img src={p.photo} alt={p.name} className="w-28 h-28 rounded-full object-cover mx-auto" />
                <h3 className="font-extrabold text-xl mt-3">{p.name}</h3>
                <p className="text-gray-600">{p.qualification} | {p.experience} Experience</p>
                <div className="text-left text-sm mt-4 space-y-2">
                  <p><b>Reg. No:</b> {p.registrationNo}</p>
                  <p><b>Council:</b> {p.council}</p>
                  <p><b>Reg. Valid Till:</b> {p.regValidTill}</p>
                  <p><b>Pharmacist Timing:</b> {p.timing}</p>
                </div>
              </div>

              <div className="bg-gray-950 text-white rounded-3xl p-5 text-center">
                <img
                  src={"https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=" + encodeURIComponent(s.qrLink)}
                  alt="QR"
                  className="w-32 h-32 bg-white p-2 rounded-2xl mx-auto"
                />
                <p className="font-bold mt-3">Licence QR Code</p>
                <p className="text-gray-400 text-sm break-all">{s.qrLink}</p>
              </div>

              <a href={"tel:" + s.mobile} className="block bg-green-600 text-white text-center py-4 rounded-2xl font-extrabold">
                Call: {s.mobile}
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}