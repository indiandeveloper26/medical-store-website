"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Page() {
    const router = useRouter();
    const [form, setForm] = useState({
        name: "",
        storeName: "",
        mobile: "",
        email: "",
        password: "",
    });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (form.mobile.length !== 10) {
            setError("Mobile number 10 digit ka hona chahiye");
            return;
        }
        if (form.password.length < 6) {
            setError("Password kam se kam 6 akshar ka rakho");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Signup nahi ho paya, fir try karo");
                setLoading(false);
                return;
            }

            router.push("/admin/dashboard");
            router.refresh();
        } catch {
            setError("Server se connect nahi ho paya");
            setLoading(false);
        }
    };

    const inputClass =
        "w-full bg-white/70 border border-white rounded-xl px-4 py-3 mt-1 outline-none placeholder:text-gray-400 focus:bg-white focus:ring-2 ring-green-500";

    return (
        <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-900 grid place-items-center px-4 py-10">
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

                <h1 className="text-3xl font-extrabold mt-4 text-gray-900">Account Banao</h1>
                <p className="text-gray-600 mt-1">
                    Medical store ki website chalane ke liye signup karo.
                </p>

                {error && (
                    <p className="bg-red-50 border border-red-200 text-red-700 font-semibold rounded-xl px-4 py-3 mt-4">
                        {error}
                    </p>
                )}

                <div className="space-y-4 mt-6">
                    <div>
                        <label className="font-semibold text-sm text-gray-700">Poora Naam *</label>
                        <input
                            required
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Jaise: Rahul Sharma"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="font-semibold text-sm text-gray-700">Store Ka Naam</label>
                        <input
                            name="storeName"
                            value={form.storeName}
                            onChange={handleChange}
                            placeholder="Jaise: Sharma Medical Store"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="font-semibold text-sm text-gray-700">Mobile Number *</label>
                        <input
                            required
                            name="mobile"
                            value={form.mobile}
                            maxLength={10}
                            inputMode="numeric"
                            onChange={(e) =>
                                setForm({ ...form, mobile: e.target.value.replace(/\D/g, "") })
                            }
                            placeholder="10 digit mobile"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="font-semibold text-sm text-gray-700">Email *</label>
                        <input
                            required
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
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
                                name="password"
                                value={form.password}
                                onChange={handleChange}
                                placeholder="Kam se kam 6 akshar"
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
                    {loading ? "Account ban raha hai..." : "Signup Karein"}
                </button>

                <p className="text-center text-gray-600 mt-4">
                    Pehle se account hai?{" "}
                    <Link href="/login" className="text-green-700 font-extrabold">
                        Login Karein
                    </Link>
                </p>
            </form>
        </main>
    );
}