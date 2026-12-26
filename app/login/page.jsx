// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";

// export default function LoginPage() {
//   const router = useRouter();
//   const [form, setForm] = useState({ email: "", password: "" });
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     const res = await fetch("/api/auth/login", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(form),
//     });
//     const data = await res.json();
//     setLoading(false);

//     if (!res.ok) {
//       setError(data.message);
//       return;
//     }
//     router.push("/admin/dashboard");
//     router.refresh();
//   };

//   const inputClass = "w-full border rounded-xl px-4 py-3 mt-1 outline-none focus:ring-2 ring-green-500";

//   return (
//     <main className="min-h-screen bg-[#f6fbf7] grid place-items-center px-4 py-10">
//       <form onSubmit={handleSubmit} className="w-full max-w-md bg-white rounded-3xl shadow-sm p-6 sm:p-8">
//         <div className="w-14 h-14 rounded-2xl bg-green-600 text-white grid place-items-center text-3xl font-extrabold">+</div>
//         <h1 className="text-3xl font-extrabold mt-4">Admin Login</h1>
//         <p className="text-gray-500 mt-1">Apne email aur password se login karo.</p>

//         {error && <p className="bg-red-100 text-red-700 font-semibold rounded-xl px-4 py-3 mt-4">{error}</p>}

//         <div className="space-y-4 mt-6">
//           <div>
//             <label className="font-semibold text-sm">Email *</label>
//             <input required type="email" value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//               placeholder="Jaise: rahul@gmail.com" className={inputClass} />
//           </div>
//           <div>
//             <label className="font-semibold text-sm">Password *</label>
//             <input required type="password" value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//               placeholder="Apna password" className={inputClass} />
//           </div>
//         </div>

//         <button disabled={loading} className="w-full bg-green-600 text-white py-4 rounded-xl font-extrabold mt-6 disabled:opacity-60">
//           {loading ? "Login ho raha hai..." : "Login Karein"}
//         </button>
//         <p className="text-center text-gray-500 mt-4">
//           Account nahi hai? <Link href="/signup" className="text-green-700 font-extrabold">Signup Karein</Link>
//         </p>
//       </form>
//     </main>
//   );
// }








"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useAuthStore from "../lib/store/auth";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);





  const setAdmin = useAuthStore((state) => state.setAdmin);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();



      console.log('data ', data)

      if (!res.ok) {
        setError(data.message || "Login nahi ho paya");
        return;
      }

      if (!data.user?.id) {
        throw new Error("Admin ID response mein nahi mili.");
      }

      // Save login admin in Zustand
      setAdmin(data.user);

      router.push("/admin/dashboard");
      router.refresh();

    } catch (error) {
      setError(error.message || "Server se connect nahi ho paya");
    } finally {
      setLoading(false);
    }
  };









  const inputClass =
    "w-full bg-white/70 border border-white rounded-xl px-4 py-3 mt-1 outline-none placeholder:text-gray-400 focus:bg-white focus:ring-2 ring-green-500";

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-900 grid place-items-center px-4 py-10">
      {/* Peeche ke ghare */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-green-300/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-20 w-96 h-96 bg-emerald-300/30 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-white/20 rounded-full blur-2xl" />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/60 rounded-3xl shadow-2xl shadow-green-950/30 p-6 sm:p-8"
      >
        <div className="w-14 h-14 rounded-2xl bg-green-600 text-white grid place-items-center text-3xl font-extrabold shadow-lg shadow-green-600/40">
          +
        </div>

        <h1 className="text-3xl font-extrabold mt-4 text-gray-900">Admin Login</h1>
        <p className="text-gray-600 mt-1">
          Apne email aur password se login karo.
        </p>

        {error && (
          <p className="bg-red-50 border border-red-200 text-red-700 font-semibold rounded-xl px-4 py-3 mt-4">
            {error}
          </p>
        )}

        <div className="space-y-4 mt-6">
          <div>
            <label className="font-semibold text-sm text-gray-700">Email *</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Jaise: rahul@gmail.com"
              className={inputClass}
            />
          </div>

          <div>
            <label className="font-semibold text-sm text-gray-700">Password *</label>
            <div className="relative">
              <input
                required
                type={showPass ? "text" : "password"}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Apna password"
                className={inputClass + " pr-20"}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 text-sm font-bold text-green-700"
              >
                {showPass ? "Chhupao" : "Dikhao"}
              </button>
            </div>
          </div>
        </div>

        <button
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 active:scale-[0.99] text-white py-4 rounded-xl font-extrabold mt-6 shadow-lg shadow-green-600/30 disabled:opacity-60 transition"
        >
          {loading ? "Login ho raha hai..." : "Login Karein"}
        </button>

        <p className="text-center text-gray-600 mt-4">
          Account nahi hai?{" "}
          <Link href="/signup" className="text-green-700 font-extrabold">
            Signup Karein
          </Link>
        </p>
      </form>
    </main>
  );
}