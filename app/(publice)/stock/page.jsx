// "use client";
// import { useState } from "react";
// import Link from "next/link";
// import { storeData, medicines } from "../../lib/data";

// export default function page() {
//   const s = storeData;
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All");
//   const [onlyStock, setOnlyStock] = useState(false);

//   const categories = ["All", ...new Set(medicines.map((m) => m.category))];

//   const filtered = medicines.filter((m) => {
//     const matchSearch =
//       m.name.toLowerCase().includes(search.toLowerCase()) ||
//       m.brand.toLowerCase().includes(search.toLowerCase()) ||
//       m.company.toLowerCase().includes(search.toLowerCase());
//     const matchCategory = category === "All" || m.category === category;
//     const matchStock = !onlyStock || m.stock;
//     return matchSearch && matchCategory && matchStock;
//   });

//   const inStock = medicines.filter((m) => m.stock).length;
//   const outStock = medicines.length - inStock;

//   return (
//     <main className="min-h-screen bg-[#f6fbf7]">
//       {/* Hero */}
//       <section className="bg-green-700 text-white">
//         <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-12">
//           <Link href="/" className="text-green-100 font-bold">← Home Par Wapas</Link>
//           <h1 className="text-4xl sm:text-5xl font-extrabold mt-5">Medicine Stock</h1>
//           <p className="text-green-100 text-lg mt-2">
//             {s.storeName}, {s.city} | Licence: {s.licence.form20}
//           </p>
//           <p className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-semibold mt-4">
//             Last Updated: {s.stockUpdated}
//           </p>
//         </div>
//       </section>

//       {/* Numbers */}
//       <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6">
//         <div className="bg-white rounded-3xl shadow-lg grid grid-cols-3 overflow-hidden text-center">
//           <div className="p-5 border">
//             <p className="text-2xl sm:text-3xl font-extrabold">{medicines.length}</p>
//             <p className="text-xs sm:text-sm text-gray-500 font-medium">Total Dawai</p>
//           </div>
//           <div className="p-5 border">
//             <p className="text-2xl sm:text-3xl font-extrabold text-green-700">{inStock}</p>
//             <p className="text-xs sm:text-sm text-gray-500 font-medium">In Stock</p>
//           </div>
//           <div className="p-5 border">
//             <p className="text-2xl sm:text-3xl font-extrabold text-red-600">{outStock}</p>
//             <p className="text-xs sm:text-sm text-gray-500 font-medium">Out of Stock</p>
//           </div>
//         </div>
//       </section>

//       {/* Search + Filter */}
//       <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
//         <div className="bg-white rounded-3xl shadow-sm p-4 sm:p-5">
//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="🔍 Dawai ka naam, brand ya company search karein..."
//             className="w-full border rounded-xl px-4 py-3.5 outline-none focus:ring-2 ring-green-500 text-base"
//           />
//           <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
//             {categories.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => setCategory(cat)}
//                 className={
//                   category === cat
//                     ? "bg-green-600 text-white px-4 py-2 rounded-full font-bold shrink-0"
//                     : "bg-gray-100 px-4 py-2 rounded-full font-semibold shrink-0"
//                 }
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>
//           <label className="flex items-center gap-2 mt-4 font-medium cursor-pointer">
//             <input
//               type="checkbox"
//               checked={onlyStock}
//               onChange={(e) => setOnlyStock(e.target.checked)}
//               className="w-5 h-5 accent-green-600"
//             />
//             Sirf In Stock wali dawai dikhao
//           </label>
//         </div>
//       </section>

//       {/* List */}
//       <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
//         <p className="text-gray-500 font-medium mb-4">
//           {filtered.length} dawai mili {category !== "All" && "— " + category + " me"}
//         </p>

//         {filtered.length === 0 ? (
//           <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
//             <p className="text-5xl">💊</p>
//             <h3 className="text-xl font-extrabold mt-3">Ye dawai list me nahi mili</h3>
//             <p className="text-gray-500 mt-1">Call karke puchein, store par ho sakti hai.</p>
//             <a href={"tel:" + s.mobile} className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl font-bold mt-5">
//               Call: {s.mobile}
//             </a>
//           </div>
//         ) : (
//           <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
//             {filtered.map((m, i) => (
//               <div key={i} className="bg-white rounded-3xl shadow-sm p-5 flex flex-col">
//                 <div className="flex justify-between gap-3">
//                   <div className="w-12 h-12 rounded-2xl bg-green-100 grid place-items-center text-2xl shrink-0">💊</div>
//                   <span className={m.stock
//                     ? "h-fit bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-extrabold"
//                     : "h-fit bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-extrabold"}>
//                     {m.stock ? "✓ In Stock" : "✕ Out of Stock"}
//                   </span>
//                 </div>
//                 <h3 className="font-extrabold text-lg mt-4 leading-snug">{m.name}</h3>
//                 <p className="text-gray-500 text-sm mt-1">
//                   Brand: <b className="text-gray-800">{m.brand}</b>
//                 </p>
//                 <p className="text-gray-500 text-sm">
//                   Company: <b className="text-gray-800">{m.company}</b>
//                 </p>
//                 <span className="inline-block w-fit bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full mt-3">
//                   {m.category}
//                 </span>
//                 <div className="grid grid-cols-2 gap-2 mt-5 pt-4 border-t">
//                   <a href={"tel:" + s.mobile} className="bg-green-600 text-white text-center py-2.5 rounded-xl font-bold text-sm">
//                     Call Karein
//                   </a>
//                   <a
//                     href={"https://wa.me/" + s.whatsapp + "?text=" + encodeURIComponent("Namaste, mujhe " + m.name + " (" + m.brand + ") chahiye. Kya ye available hai?")}
//                     target="_blank"
//                     className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
//                   >
//                     WhatsApp
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-8 text-sm">
//           <b>Note:</b> Stock har hafte update hota hai, last update {s.stockUpdated}. 
//           Aane se pehle call karke confirm kar lein. Prescription wali dawai bina valid prescription ke nahi di jayegi.
//           Normal retail store par price dikhana zaroori nahi hai, isiliye yaha price nahi hai.
//         </div>
//       </section>
//     </main>
//   );
// }


















"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { storeData } from "../../lib/data";

const API = "/api/public/stackpub/allstock";

const categories = [
  "All",
  "Fever",
  "Antibiotic",
  "Allergy",
  "Acidity",
  "Diabetes",
  "BP",
  "Cholesterol",
  "Pain Relief",
  "ORS",
  "Vitamin",
  "Cough",
];

export default function Page() {
  const s = storeData;

  // Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [onlyStock, setOnlyStock] = useState(false);

  // Medicines
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [filteredTotal, setFilteredTotal] = useState(0);

  // Statistics
  const [stats, setStats] = useState({
    totalMedicines: 0,
    inStock: 0,
    outOfStock: 0,
  });

  const observerRef = useRef(null);
  const loadingRef = useRef(false);
  const pageRef = useRef(1);
  const hasMoreRef = useRef(false);
  const controllerRef = useRef(null);

  // Search debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Build API URL
  const getApiUrl = useCallback(
    (pageNumber) => {
      const params = new URLSearchParams({
        page: String(pageNumber),
        limit: "10",
        search: debouncedSearch,
        category,
        inStock: String(onlyStock),
      });

      return `${API}?${params.toString()}`;
    },
    [debouncedSearch, category, onlyStock]
  );

  // Load first page whenever filters change
  useEffect(() => {
    let cancelled = false;

    // Cancel previous request
    controllerRef.current?.abort();

    const controller = new AbortController();
    controllerRef.current = controller;

    loadingRef.current = true;
    pageRef.current = 1;
    hasMoreRef.current = false;

    setLoading(true);
    setLoadingMore(false);
    setError("");
    setMedicines([]);
    setPage(1);
    setHasMore(false);
    setFilteredTotal(0);

    const fetchFirstPage = async () => {
      try {
        const response = await fetch(getApiUrl(1), {
          signal: controller.signal,
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Medicine load nahi ho saki"
          );
        }

        if (cancelled) return;

        setMedicines(result.medicines || []);

        setStats({
          totalMedicines: result.stats?.totalMedicines || 0,
          inStock: result.stats?.inStock || 0,
          outOfStock: result.stats?.outOfStock || 0,
        });

        setFilteredTotal(result.pagination?.total || 0);

        const next = result.pagination?.hasNextPage || false;

        setHasMore(next);
        hasMoreRef.current = next;

        pageRef.current = 1;
        setPage(1);

      } catch (err) {
        if (err.name !== "AbortError" && !cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          loadingRef.current = false;
          setLoading(false);
        }
      }
    };

    fetchFirstPage();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [getApiUrl]);

  // Load next 10 medicines
  const loadMore = useCallback(async () => {
    if (loadingRef.current || !hasMoreRef.current) return;

    loadingRef.current = true;
    setLoadingMore(true);
    setError("");

    const nextPage = pageRef.current + 1;

    const controller = new AbortController();
    controllerRef.current = controller;

    try {
      const response = await fetch(getApiUrl(nextPage), {
        signal: controller.signal,
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Next medicines load nahi hui"
        );
      }

      setMedicines((prev) => {
        const existingIds = new Set(
          prev.map((item) => String(item._id))
        );

        const newMedicines = (result.medicines || []).filter(
          (item) => !existingIds.has(String(item._id))
        );

        return [...prev, ...newMedicines];
      });

      pageRef.current = nextPage;
      setPage(nextPage);

      const next = result.pagination?.hasNextPage || false;

      hasMoreRef.current = next;
      setHasMore(next);

    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message);
      }
    } finally {
      loadingRef.current = false;
      setLoadingMore(false);
    }
  }, [getApiUrl]);

  // Infinite scroll observer
  const lastMedicineRef = useCallback(
    (node) => {
      if (loading || loadingMore) return;

      if (observerRef.current) {
        observerRef.current.disconnect();
      }

      if (!node || !hasMore) return;

      observerRef.current = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            loadMore();
          }
        },
        {
          root: null,
          rootMargin: "300px",
          threshold: 0,
        }
      );

      observerRef.current.observe(node);
    },
    [loading, loadingMore, hasMore, loadMore]
  );

  useEffect(() => {
    return () => {
      observerRef.current?.disconnect();
      controllerRef.current?.abort();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f6fbf7]">

      {/* Hero */}
      <section className="bg-green-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-12">

          <Link href="/" className="text-green-100 font-bold">
            ← Home Par Wapas
          </Link>

          <h1 className="text-4xl sm:text-5xl font-extrabold mt-5">
            Medicine Stock
          </h1>

          <p className="text-green-100 text-lg mt-2">
            {s.storeName}, {s.city} | Licence: {s.licence.form20}
          </p>

          <p className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm font-semibold mt-4">
            Last Updated: {s.stockUpdated}
          </p>

        </div>
      </section>

      {/* Statistics */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-6 relative">
        <div className="bg-white rounded-3xl shadow-lg grid grid-cols-3 overflow-hidden text-center">

          <div className="p-4 sm:p-5 border">
            <p className="text-2xl sm:text-3xl font-extrabold">
              {stats.totalMedicines}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Total Dawai
            </p>
          </div>

          <div className="p-4 sm:p-5 border">
            <p className="text-2xl sm:text-3xl font-extrabold text-green-700">
              {stats.inStock}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              In Stock
            </p>
          </div>

          <div className="p-4 sm:p-5 border">
            <p className="text-2xl sm:text-3xl font-extrabold text-red-600">
              {stats.outOfStock}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 font-medium">
              Out of Stock
            </p>
          </div>

        </div>
      </section>

      {/* Search and Filters */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8">
        <div className="bg-white rounded-3xl shadow-sm p-4 sm:p-5">

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Dawai ka naam, brand ya company search karein..."
            className="w-full border rounded-xl px-4 py-3.5 outline-none focus:ring-2 ring-green-500 text-base"
          />

          {/* Categories */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={
                  category === cat
                    ? "bg-green-600 text-white px-4 py-2 rounded-full font-bold shrink-0"
                    : "bg-gray-100 text-gray-700 px-4 py-2 rounded-full font-semibold shrink-0"
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Stock Filter */}
          <label className="flex items-center gap-2 mt-4 font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={onlyStock}
              onChange={(e) => setOnlyStock(e.target.checked)}
              className="w-5 h-5 accent-green-600"
            />
            Sirf In Stock wali dawai dikhao
          </label>

        </div>
      </section>

      {/* Medicine List */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

        <p className="text-gray-500 font-medium mb-4">
          {filteredTotal} dawai mili
          {category !== "All" && ` — ${category} me`}
          {` | ${medicines.length} loaded`}
        </p>

        {/* Initial Loading */}
        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-3xl p-5 h-64 animate-pulse"
              >
                <div className="w-12 h-12 bg-gray-200 rounded-2xl" />
                <div className="h-5 bg-gray-200 rounded mt-5 w-3/4" />
                <div className="h-4 bg-gray-200 rounded mt-3 w-1/2" />
                <div className="h-4 bg-gray-200 rounded mt-3 w-2/3" />
                <div className="h-10 bg-gray-200 rounded-xl mt-8" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-red-50 border border-red-200 rounded-3xl p-8 text-center">
            <p className="text-red-700 font-bold">{error}</p>
            <button
              onClick={() => {
                setSearch((prev) => prev + " ");
                setTimeout(() => {
                  setSearch((prev) => prev.trim());
                }, 0);
              }}
              className="bg-red-600 text-white px-5 py-2 rounded-xl mt-4"
            >
              Retry
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && medicines.length === 0 && (
          <div className="bg-white rounded-3xl p-10 text-center shadow-sm">

            <p className="text-5xl">💊</p>

            <h3 className="text-xl font-extrabold mt-3">
              Ye dawai list me nahi mili
            </h3>

            <p className="text-gray-500 mt-1">
              Call karke puchein, store par ho sakti hai.
            </p>

            <a
              href={"tel:" + s.mobile}
              className="inline-block bg-green-600 text-white px-6 py-3 rounded-xl font-bold mt-5"
            >
              Call: {s.mobile}
            </a>

          </div>
        )}

        {/* Medicine Cards */}
        {!loading && medicines.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {medicines.map((m, i) => (
              <div
                key={m._id}
                ref={i === medicines.length - 1 ? lastMedicineRef : null}
                className="bg-white rounded-3xl shadow-sm p-5 flex flex-col"
              >

                <div className="flex justify-between gap-3">

                  <div className="w-12 h-12 rounded-2xl bg-green-100 grid place-items-center text-2xl shrink-0">
                    {m.image ? (
                      <img
                        src={m.image}
                        alt={m.name}
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    ) : (
                      "💊"
                    )}
                  </div>

                  <span
                    className={
                      m.inStock
                        ? "h-fit bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-extrabold"
                        : "h-fit bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-extrabold"
                    }
                  >
                    {m.inStock ? "✓ In Stock" : "✕ Out of Stock"}
                  </span>

                </div>

                <h3 className="font-extrabold text-lg mt-4 leading-snug">
                  {m.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  Brand: <b className="text-gray-800">{m.brand || "N/A"}</b>
                </p>

                <p className="text-gray-500 text-sm">
                  Company: <b className="text-gray-800">{m.company || "N/A"}</b>
                </p>

                {m.strength && (
                  <p className="text-gray-500 text-sm mt-1">
                    Strength: <b className="text-gray-800">{m.strength}</b>
                  </p>
                )}

                <span className="inline-block w-fit bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full mt-3">
                  {m.category}
                </span>

                <div className="grid grid-cols-2 gap-2 mt-auto pt-5">

                  <a
                    href={"tel:" + s.mobile}
                    className="bg-green-600 text-white text-center py-2.5 rounded-xl font-bold text-sm"
                  >
                    Call Karein
                  </a>

                  <a
                    href={
                      "https://wa.me/" +
                      s.whatsapp +
                      "?text=" +
                      encodeURIComponent(
                        "Namaste, mujhe " +
                        m.name +
                        " (" +
                        m.brand +
                        ") chahiye. Kya ye available hai?"
                      )
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-100 text-green-800 text-center py-2.5 rounded-xl font-bold text-sm"
                  >
                    WhatsApp
                  </a>

                </div>

              </div>
            ))}

          </div>
        )}

        {/* Infinite Scroll Loader */}
        {!loading && loadingMore && (
          <div className="flex flex-col items-center py-8 gap-3">
            <div className="w-9 h-9 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-500 font-medium">
              Aur dawai load ho rahi hain...
            </p>
          </div>
        )}

        {/* Retry next page */}
        {!loading && !loadingMore && error && medicines.length > 0 && (
          <div className="text-center mt-6">
            <button
              onClick={loadMore}
              className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold"
            >
              Dobara Load Karein
            </button>
          </div>
        )}

        {/* End of List */}
        {!loading && !loadingMore && !hasMore && medicines.length > 0 && (
          <div className="text-center py-8">
            <p className="text-green-700 font-bold">
              ✓ Aapne saari medicines dekh li hain.
            </p>
            <p className="text-gray-400 text-sm mt-1">
              Total {filteredTotal} medicines
            </p>
          </div>
        )}

        {/* Stock Note */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-3xl p-5 mt-8 text-sm">
          <b>Note:</b> Stock har hafte update hota hai, last update{" "}
          {s.stockUpdated}. Aane se pehle call karke confirm kar lein.
          Prescription wali dawai bina valid prescription ke nahi di jayegi.
          Normal retail store par price dikhana zaroori nahi hai, isiliye
          yaha price nahi hai.
        </div>

      </section>
    </main>
  );
}
