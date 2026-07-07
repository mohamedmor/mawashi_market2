"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { typeEmoji, typeLabel } from "@/lib/constants";
import { formatPrice, useUser } from "@/lib/useUser";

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
  sellerName: string;
  sellerPhone: string;
}

export default function OrdersClient() {
  const { user, ready } = useUser();
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const res = await fetch(
      `/api/orders?buyer=${encodeURIComponent(user.name)}`
    );
    setOrders(await res.json());
    setLoading(false);
  }, [user]);

  useEffect(() => {
    load();
  }, [load]);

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
        <div className="text-5xl">🛒</div>
        <h1 className="mt-4 text-xl font-extrabold text-stone-800">
          سجّل دخولك لعرض طلباتك
        </h1>
        <Link
          href="/"
          className="mt-5 inline-block rounded-xl bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800"
        >
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-extrabold text-stone-800">طلباتي</h1>
      <p className="mt-1 text-stone-500">تابع حالة الطلبات التي أرسلتها</p>

      <div className="mt-6">
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="h-24 animate-pulse rounded-2xl bg-stone-100"
              />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <div className="text-5xl">📭</div>
            <p className="mt-3 font-bold text-stone-700">
              لم ترسل أي طلبات بعد
            </p>
            <Link
              href="/browse"
              className="mt-4 inline-block rounded-xl bg-green-700 px-5 py-2.5 font-bold text-white hover:bg-green-800"
            >
              تصفّح المواشي
            </Link>
          </div>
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
                  <p className="font-bold text-stone-800">{o.listingTitle}</p>
                  <p className="text-xs text-stone-500">
                    {typeLabel(o.listingType)} • {formatPrice(o.listingPrice)}{" "}
                    جنيه
                  </p>
                  <p className="mt-1 text-sm text-stone-600">
                    البائع: {o.sellerName}
                    {o.status === "accepted" && (
                      <>
                        {" — 📞 "}
                        <a
                          href={`tel:${o.sellerPhone}`}
                          className="font-semibold text-green-700"
                        >
                          {o.sellerPhone}
                        </a>
                      </>
                    )}
                  </p>
                </div>
                <StatusBadge status={o.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { t: string; c: string }> = {
    pending: { t: "قيد المراجعة", c: "bg-amber-100 text-amber-800" },
    accepted: { t: "تم القبول ✓", c: "bg-green-100 text-green-800" },
    rejected: { t: "مرفوض", c: "bg-red-100 text-red-700" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${s.c}`}>
      {s.t}
    </span>
  );
}
