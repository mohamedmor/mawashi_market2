"use client";

import { useEffect, useState } from "react";
import { typeEmoji, typeLabel } from "@/lib/constants";
import { formatPrice } from "@/lib/useUser";
import type { Listing } from "@/db/schema";
import type { SessionUser } from "@/lib/session";

export default function OrderModal({
  listing,
  user,
  onClose,
  onSuccess,
}: {
  listing: Listing;
  user: SessionUser | null;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("من فضلك أدخل الاسم ورقم الهاتف");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        listingId: listing.id,
        buyerName: name.trim(),
        buyerPhone: phone.trim(),
        message: message.trim(),
      }),
    });
    setLoading(false);
    if (res.ok) {
      onSuccess();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "حدث خطأ، حاول مرة أخرى");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between">
          <h2 className="text-lg font-extrabold text-stone-800">تأكيد الطلب</h2>
          <button
            onClick={onClose}
            className="rounded-full bg-stone-100 px-2.5 py-1 text-stone-500 hover:bg-stone-200"
          >
            ✕
          </button>
        </div>

        <div className="mb-4 flex gap-3 rounded-xl bg-stone-50 p-3">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-green-50 text-3xl">
            {listing.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={listing.image}
                alt={listing.title}
                className="h-full w-full object-cover"
              />
            ) : (
              typeEmoji(listing.type)
            )}
          </div>
          <div className="flex-1">
            <p className="font-bold text-stone-800">{listing.title}</p>
            <p className="text-xs text-stone-500">
              {typeLabel(listing.type)} • {listing.animal}
            </p>
            <p className="mt-1 font-extrabold text-green-700">
              {formatPrice(listing.price)} جنيه
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-3">
          <Field label="الاسم">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
              placeholder="اسمك"
            />
          </Field>
          <Field label="رقم الهاتف">
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input"
              placeholder="01xxxxxxxxx"
            />
          </Field>
          <Field label="رسالة للبائع (اختياري)">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="input resize-none"
              placeholder="مثال: أرغب في المعاينة يوم الجمعة"
            />
          </Field>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-green-700 py-3 font-bold text-white transition hover:bg-green-800 disabled:opacity-60"
          >
            {loading ? "جاري الإرسال..." : "إرسال الطلب"}
          </button>
        </form>

        <style jsx>{`
          .input {
            width: 100%;
            border-radius: 0.75rem;
            border: 1px solid #d6d3d1;
            padding: 0.6rem 0.8rem;
            font-size: 0.9rem;
            outline: none;
          }
          .input:focus {
            border-color: #15803d;
            box-shadow: 0 0 0 3px rgba(21, 128, 61, 0.15);
          }
        `}</style>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-stone-700">
        {label}
      </span>
      {children}
    </label>
  );
}
