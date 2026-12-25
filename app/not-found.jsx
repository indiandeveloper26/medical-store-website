import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-900 grid place-items-center px-4 py-10">
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-green-300/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-white/20 rounded-full blur-2xl" />

      <div className="relative w-full max-w-md text-center bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl shadow-2xl shadow-green-950/30 p-6 sm:p-10">
        <div className="mx-auto w-16 h-16 rounded-2xl bg-green-600 text-white grid place-items-center text-4xl font-extrabold shadow-lg shadow-green-600/40">
          +
        </div>

        <h1 className="text-7xl font-extrabold mt-5 text-green-700">404</h1>
        <h2 className="text-2xl font-extrabold mt-2 text-gray-900">
          Page Nahi Mila
        </h2>
        <p className="text-gray-600 mt-2">
          Jo page aap dhund rahe ho, wo yaha nahi hai.
          Ho sakta hai link galat ho ya page hata diya gaya ho.
        </p>

        <div className="mt-7">
          <Link
            href="/"
            className="block w-full bg-green-600 hover:bg-green-700 active:scale-[0.99] text-white py-4 rounded-xl font-extrabold shadow-lg shadow-green-600/30 transition"
          >
            Home Page Par Jao
          </Link>
        </div>

        <p className="text-sm text-gray-500 mt-5">
          Dawai chahiye to store par call kar lein, hum madad karenge.
        </p>
      </div>
    </main>
  );
}