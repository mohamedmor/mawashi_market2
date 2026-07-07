"use client";

import { useState } from "react";
import { ANIMALS, TYPE_META, TypeKey } from "@/lib/constants";
import type { SessionUser } from "@/lib/session";

export default function AddListingForm({
  user,
  onSuccess,
}: {
  user: SessionUser;
  onSuccess: () => void;
}) {
  const [title, setTitle] = useState("");
  const [type, setType] = useState<TypeKey>("meat");
  const [animal, setAnimal] = useState(ANIMALS[0]);
  const [price, setPrice] = useState("");
  const [phone, setPhone] = useState(user.phone ?? "");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setError("حجم الصورة كبير (الحد الأقصى 3 ميجا)");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!title.trim() || !price || !phone.trim()) {
      setError("من فضلك أكمل: الاسم، السعر، رقم الهاتف");
      return;
    }
    setLoading(true);
    const res = await fetch("/api/listings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title.trim(),
        type,
        animal,
        price: Number(price),
        phone: phone.trim(),
        sellerName: user.name,
        location: location.trim(),
        description: description.trim(),
        image,
      }),
    });
    setLoading(false);
    if (res.ok) {
      setTitle("");
      setPrice("");
      setLocation("");
      setDescription("");
      setImage("");
      onSuccess();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "تعذّر إضافة الإعلان");
    }
  }

  return (
    <form
      onSubmit={submit}
      className="mx-auto max-w-2xl rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-lg font-extrabold text-stone-800">
        إضافة موشية للبيع
      </h2>

      {/* Image */}
      <div className="mt-4">
        <label className="mb-1 block text-sm font-semibold text-stone-700">
          صورة الموشية
        </label>
        <div className="flex items-center gap-4">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-stone-300 bg-stone-50 text-3xl">
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={image}
                alt="preview"
                className="h-full w-full object-cover"
              />
            ) : (
              "📷"
            )}
          </div>
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="block text-sm text-stone-600 file:mr-3 file:rounded-lg file:border-0 file:bg-green-700 file:px-4 file:py-2 file:font-semibold file:text-white hover:file:bg-green-800"
            />
            {image && (
              <button
                type="button"
                onClick={() => setImage("")}
                className="mt-2 text-xs text-red-600 hover:underline"
              >
                إزالة الصورة
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="اسم الإعلان *">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="مثال: عجل بلدي وزن 300 كيلو"
            className="fld"
          />
        </Field>
        <Field label="السعر (جنيه) *">
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0"
            className="fld"
          />
        </Field>

        <Field label="النوع *">
          <select
            value={type}
            onChange={(e) => setType(e.target.value as TypeKey)}
            className="fld"
          >
            {TYPE_META.map((t) => (
              <option key={t.key} value={t.key}>
                {t.emoji} {t.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="الحيوان">
          <select
            value={animal}
            onChange={(e) => setAnimal(e.target.value)}
            className="fld"
          >
            {ANIMALS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </Field>

        <Field label="رقم التواصل *">
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01xxxxxxxxx"
            className="fld"
          />
        </Field>
        <Field label="المنطقة">
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="مثال: المنوفية"
            className="fld"
          />
        </Field>
      </div>

      <Field label="الوصف">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          placeholder="تفاصيل إضافية عن الموشية..."
          className="fld resize-none"
        />
      </Field>

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 w-full rounded-xl bg-green-700 py-3 font-bold text-white transition hover:bg-green-800 disabled:opacity-60"
      >
        {loading ? "جاري النشر..." : "نشر الإعلان"}
      </button>

      <style jsx>{`
        .fld {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid #d6d3d1;
          padding: 0.6rem 0.8rem;
          font-size: 0.9rem;
          outline: none;
          background: white;
        }
        .fld:focus {
          border-color: #15803d;
          box-shadow: 0 0 0 3px rgba(21, 128, 61, 0.15);
        }
      `}</style>
    </form>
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
    <label className="mt-4 block first:mt-0">
      <span className="mb-1 block text-sm font-semibold text-stone-700">
        {label}
      </span>
      {children}
    </label>
  );
}
