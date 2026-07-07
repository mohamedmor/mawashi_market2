"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ListingCard from "./ListingCard";
import OrderModal from "./OrderModal";
import { ANIMALS, TYPE_META, TypeKey } from "@/lib/constants";
import { useUser } from "@/lib/useUser";
import type { Listing } from "@/db/schema";

export default function BrowseClient() {
  const params = useSearchParams();
  const { user } = useUser();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState<TypeKey | "">(
    (params.get("type") as TypeKey) || ""
  );
  const [animal, setAnimal] = useState("");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"new" | "low" | "high">("new");
  const [selected, setSelected] = useState<Listing | null>(null);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const sp = new URLSearchParams();
    if (type) sp.set("type", type);
    if (animal) sp.set("animal", animal);
    if (q) sp.set("q", q);
    const res = await fetch(`/api/listings?${sp.toString()}`);
    const data: Listing[] = await res.json();
    setListings(data);
    setLoading(false);
  }, [type, animal, q]);

  useEffect(() => {
    load();
  }, [load]);

  const sorted = [...listings].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return 0;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-extrabold text-stone-800">تصفّح المواشي</h1>
      <p className="mt-1 text-stone-500">اختر ما يناسبك وأرسل طلبك مباشرة</p>

      {/* Filters */}
      <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setType("")}
            className={chip(type === "")}
          >
            الكل
          </button>
          {TYPE_META.map((t) => (
            <button
              key={t.key}
              onClick={() => setType(t.key)}
              className={chip(type === t.key)}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="🔍 ابحث بالاسم..."
            className="rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
          />
          <select
            value={animal}
            onChange={(e) => setAnimal(e.target.value)}
            className="rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-green-600"
          >
            <option value="">كل الحيوانات</option>
            {ANIMALS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as "new" | "low" | "high")}
            className="rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-green-600"
          >
            <option value="new">الأحدث</option>
            <option value="low">الأرخص سعراً</option>
            <option value="high">الأغلى سعراً</option>
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="mt-6">
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-72 animate-pulse rounded-2xl bg-stone-100"
              />
            ))}
          </div>
        ) : sorted.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <div className="text-5xl">🔍</div>
            <p className="mt-3 font-bold text-stone-700">
              لا توجد نتائج مطابقة
            </p>
            <p className="mt-1 text-sm text-stone-500">جرّب تغيير الفلاتر</p>
          </div>
        ) : (
          <>
            <p className="mb-4 text-sm text-stone-500">
              {sorted.length} عرض متاح
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {sorted.map((l) => (
                  <ListingCard
                    key={l.id}
                    listing={l}
                    onOrder={
                      user && l.sellerName === user.name ? undefined : (x) => setSelected(x)
                    }
                  />
                ))}
            </div>
          </>
        )}
      </div>

      {selected && (
        <OrderModal
          listing={selected}
          user={user}
          onClose={() => setSelected(null)}
          onSuccess={() => {
            setSelected(null);
            setToast("✅ تم إرسال طلبك بنجاح! سيتواصل معك البائع");
            setTimeout(() => setToast(""), 4000);
          }}
        />
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-green-800 px-5 py-3 text-sm font-bold text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

function chip(active: boolean) {
  return `rounded-full px-4 py-1.5 text-sm font-semibold transition ${
    active
      ? "bg-green-700 text-white"
      : "bg-stone-100 text-stone-600 hover:bg-green-50"
  }`;
}
