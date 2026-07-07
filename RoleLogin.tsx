"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/lib/useUser";
import type { Role } from "@/lib/session";

export default function RoleLogin() {
  const { user, login, logout } = useUser();
  const router = useRouter();
  const [role, setRole] = useState<Role>("buyer");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  if (user) {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center">
        <p className="text-lg font-bold text-green-900">
          أهلاً {user.name} 👋
        </p>
        <p className="mt-1 text-sm text-green-700">
          أنت مسجّل الآن كـ {user.role === "seller" ? "بائع" : "مشتري"}
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {user.role === "seller" ? (
            <button
              onClick={() => router.push("/sell")}
              className="rounded-xl bg-green-700 px-5 py-2.5 font-bold text-white hover:bg-green-800"
            >
              اذهب للوحة البائع
            </button>
          ) : (
            <button
              onClick={() => router.push("/browse")}
              className="rounded-xl bg-green-700 px-5 py-2.5 font-bold text-white hover:bg-green-800"
            >
              تصفّح المواشي
            </button>
          )}
          <button
            onClick={logout}
            className="rounded-xl border border-stone-300 px-5 py-2.5 font-semibold text-stone-600 hover:bg-stone-100"
          >
            تسجيل خروج
          </button>
        </div>
      </div>
    );
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim()) {
      setError("من فضلك أدخل الاسم ورقم الهاتف");
      return;
    }
    login({ name: name.trim(), phone: phone.trim(), role });
    router.push(role === "seller" ? "/sell" : "/browse");
  }

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h3 className="text-center text-lg font-extrabold text-stone-800">
        ابدأ الآن — اختر نوع حسابك
      </h3>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <RoleButton
          active={role === "buyer"}
          onClick={() => setRole("buyer")}
          emoji="🛒"
          title="مشتري"
          desc="تصفّح واطلب"
        />
        <RoleButton
          active={role === "seller"}
          onClick={() => setRole("seller")}
          emoji="🧑‍🌾"
          title="بائع"
          desc="اعرض مواشيك"
        />
      </div>

      <form onSubmit={submit} className="mt-4 space-y-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="الاسم"
          className="w-full rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
        />
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="رقم الهاتف"
          className="w-full rounded-xl border border-stone-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          className="w-full rounded-xl bg-green-700 py-3 font-bold text-white transition hover:bg-green-800"
        >
          دخول كـ {role === "seller" ? "بائع" : "مشتري"}
        </button>
      </form>
    </div>
  );
}

function RoleButton({
  active,
  onClick,
  emoji,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  emoji: string;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border-2 p-4 text-center transition ${
        active
          ? "border-green-600 bg-green-50"
          : "border-stone-200 bg-white hover:border-green-300"
      }`}
    >
      <div className="text-3xl">{emoji}</div>
      <div className="mt-1 font-bold text-stone-800">{title}</div>
      <div className="text-xs text-stone-500">{desc}</div>
    </button>
  );
}
