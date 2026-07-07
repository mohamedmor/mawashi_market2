"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import ListingCard from "./ListingCard";
import AddListingForm from "./AddListingForm";
import { TYPE_META, TypeKey, typeEmoji, typeLabel } from "@/lib/constants";
import { formatPrice, useUser } from "@/lib/useUser";
import type { Listing } from "@/db/schema";

interface OrderRow {
  id: number;
  listingId: number;
  buyerName: string;
  buyerPhone: string;
  message: string;
  status: string;
  createdAt: string;
  listingTitle: string;
  listingImage: string;
  listingPrice: number;
  listingType: string;
}

export default function SellClient() {
  const { user, ready } = useUser();
  const [tab, setTab] = useState<"listings" | "orders" | "add">("listings");
  const [listings, setListings] = useState<Listing[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [toast, setToast] = useState("");
  const [myQuery, setMyQuery] = useState("");
  const [myType, setMyType] = useState<TypeKey | "">("");
  const [mySort, setMySort] = useState<"new" | "low" | "high">("new");

  const loadListings = useCallback(async () => {
    if (!user) return;
    const res = await fetch(
      `/api/listings?seller=${encodeURIComponent(user.name)}`
    );
    setListings(await res.json());
  }, [user]);

  const loadOrders = useCallback(async () => {
    if (!user) return;
    const res = await fetch(
      `/api/orders?seller=${encodeURIComponent(user.name)}`
    );
    setOrders(await res.json());
  }, [user]);

  useEffect(() => {
    loadListings();
    loadOrders();
  }, [loadListings, loadOrders]);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  async function deleteListing(l: Listing) {
    if (!confirm(`حذف الإعلان "${l.title}"؟`)) return;
    await fetch(`/api/listings/${l.id}`, { method: "DELETE" });
    flash("🗑️ تم حذف الإعلان");
    loadListings();
    loadOrders();
  }

  async function updateOrder(id: number, status: string) {
    await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    loadOrders();
  }

  if (!ready) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16 text-center text-stone-500">
        جاري التحميل...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center">
        <div className="text-5xl">🧑‍🌾</div>
        <h1 className="mt-4 text-xl font-extrabold text-stone-800">
          سجّل دخولك للوصول للوحة البائع
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          تحتاج لتسجيل الدخول لإضافة وإدارة مواشيك.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block rounded-xl bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800"
        >
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  const isSeller = user.role === "seller";
  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const totalValue = listings.reduce((sum, l) => sum + l.price, 0);

  const myListings = listings
    .filter((l) => (myType ? l.type === myType : true))
    .filter((l) =>
      myQuery.trim()
        ? (l.title + " " + l.animal + " " + l.location)
            .toLowerCase()
            .includes(myQuery.trim().toLowerCase())
        : true
    )
    .sort((a, b) => {
      if (mySort === "low") return a.price - b.price;
      if (mySort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-stone-800">
            لوحة البائع
          </h1>
          <p className="mt-1 text-stone-500">مرحباً {user.name} 👋</p>
        </div>
        {!isSeller && (
          <span className="rounded-xl bg-amber-50 px-4 py-2 text-sm text-amber-800">
            حسابك حالياً مشتري — يمكنك الإضافة كبائع أيضاً
          </span>
        )}
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        <Stat label="مواشيي" value={listings.length} emoji="🐄" />
        <Stat label="إجمالي الطلبات" value={orders.length} emoji="📥" />
        <Stat label="طلبات جديدة" value={pendingCount} emoji="🔔" />
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2 border-b border-stone-200">
        <TabBtn active={tab === "listings"} onClick={() => setTab("listings")}>
          إعلاناتي
        </TabBtn>
        <TabBtn active={tab === "orders"} onClick={() => setTab("orders")}>
          الطلبات الواردة{" "}
          {pendingCount > 0 && (
            <span className="mr-1 rounded-full bg-red-500 px-1.5 text-xs text-white">
              {pendingCount}
            </span>
          )}
        </TabBtn>
        <TabBtn active={tab === "add"} onClick={() => setTab("add")}>
          + إضافة موشية
        </TabBtn>
      </div>

      <div className="mt-6">
        {tab === "add" && (
          <AddListingForm
            user={user}
            onSuccess={() => {
              flash("✅ تمت إضافة الإعلان بنجاح");
              setTab("listings");
              loadListings();
            }}
          />
        )}

        {tab === "listings" && (
          <>
            {listings.length === 0 ? (
              <Empty
                emoji="🐑"
                title="لم تُضِف أي مواشي بعد"
                action={
                  <button
                    onClick={() => setTab("add")}
                    className="mt-4 rounded-xl bg-green-700 px-5 py-2.5 font-bold text-white hover:bg-green-800"
                  >
                    أضف أول موشية
                  </button>
                }
              />
            ) : (
              <>
                {/* ملخص القيمة */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-green-200 bg-green-50 px-4 py-3">
                  <p className="text-sm font-semibold text-green-900">
                    💰 إجمالي قيمة مواشيك المعروضة:{" "}
                    <span className="font-extrabold">
                      {formatPrice(totalValue)} جنيه
                    </span>
                  </p>
                  <button
                    onClick={() => setTab("add")}
                    className="rounded-xl bg-green-700 px-4 py-2 text-sm font-bold text-white hover:bg-green-800"
                  >
                    + إضافة موشية
                  </button>
                </div>

                {/* أدوات التصفّح */}
                <div className="mb-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setMyType("")}
                      className={chip(myType === "")}
                    >
                      الكل
                    </button>
                    {TYPE_META.map((t) => (
                      <button
                        key={t.key}
                        onClick={() => setMyType(t.key)}
                        className={chip(myType === t.key)}
                      >
                        {t.emoji} {t.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <input
                      value={myQuery}
                      onChange={(e) => setMyQuery(e.target.value)}
                      placeholder="🔍 ابحث في منتجاتك..."
                      className="rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
                    />
                    <select
                      value={mySort}
                      onChange={(e) =>
                        setMySort(e.target.value as "new" | "low" | "high")
                      }
                      className="rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-green-600"
                    >
                      <option value="new">الأحدث</option>
                      <option value="low">الأرخص سعراً</option>
                      <option value="high">الأغلى سعراً</option>
                    </select>
                  </div>
                </div>

                {myListings.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                    <div className="text-4xl">🔍</div>
                    <p className="mt-3 font-bold text-stone-700">
                      لا توجد منتجات مطابقة
                    </p>
                    <p className="mt-1 text-sm text-stone-500">
                      جرّب تغيير البحث أو الفلتر
                    </p>
                  </div>
                ) : (
                  <>
                    <p className="mb-3 text-sm text-stone-500">
                      عرض {myListings.length} من {listings.length} منتج
                    </p>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                      {myListings.map((l) => (
                        <ListingCard
                          key={l.id}
                          listing={l}
                          onDelete={deleteListing}
                        />
                      ))}
                    </div>
                  </>
                )}
              </>
            )}
          </>
        )}

        {tab === "orders" && (
          <>
            {orders.length === 0 ? (
              <Empty emoji="📭" title="لا توجد طلبات بعد" />
            ) : (
              <div className="space-y-3">
                {orders.map((o) => (
                  <div
                    key={o.id}
                    className="flex flex-wrap items-center gap-4 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-green-50 text-3xl">
                      {o.listingImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={o.listingImage}
                          alt={o.listingTitle}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        typeEmoji(o.listingType)
                      )}
                    </div>
                    <div className="min-w-[140px] flex-1">
                      <p className="font-bold text-stone-800">
                        {o.listingTitle}
                      </p>
                      <p className="text-xs text-stone-500">
                        {typeLabel(o.listingType)} •{" "}
                        {formatPrice(o.listingPrice)} جنيه
                      </p>
                      <p className="mt-1 text-sm text-stone-700">
                        👤 {o.buyerName} — 📞{" "}
                        <a
                          href={`tel:${o.buyerPhone}`}
                          className="font-semibold text-green-700"
                        >
                          {o.buyerPhone}
                        </a>
                      </p>
                      {o.message && (
                        <p className="mt-1 rounded-lg bg-stone-50 px-2 py-1 text-xs text-stone-600">
                          💬 {o.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <StatusBadge status={o.status} />
                      {o.status === "pending" && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateOrder(o.id, "accepted")}
                            className="rounded-lg bg-green-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-green-800"
                          >
                            قبول
                          </button>
                          <button
                            onClick={() => updateOrder(o.id, "rejected")}
                            className="rounded-lg border border-red-300 px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
                          >
                            رفض
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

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

function Stat({
  label,
  value,
  emoji,
}: {
  label: string;
  value: number;
  emoji: string;
}) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-4 text-center shadow-sm">
      <div className="text-2xl">{emoji}</div>
      <div className="mt-1 text-2xl font-extrabold text-green-700">{value}</div>
      <div className="text-xs text-stone-500">{label}</div>
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`-mb-px border-b-2 px-4 py-2.5 text-sm font-bold transition ${
        active
          ? "border-green-700 text-green-700"
          : "border-transparent text-stone-500 hover:text-stone-700"
      }`}
    >
      {children}
    </button>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { t: string; c: string }> = {
    pending: { t: "قيد الانتظار", c: "bg-amber-100 text-amber-800" },
    accepted: { t: "مقبول", c: "bg-green-100 text-green-800" },
    rejected: { t: "مرفوض", c: "bg-red-100 text-red-700" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${s.c}`}>
      {s.t}
    </span>
  );
}

function Empty({
  emoji,
  title,
  action,
}: {
  emoji: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
      <div className="text-5xl">{emoji}</div>
      <p className="mt-3 font-bold text-stone-700">{title}</p>
      {action}
    </div>
  );
}
