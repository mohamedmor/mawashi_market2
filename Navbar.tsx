"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "@/lib/useUser";

export default function Navbar() {
  const { user, logout } = useUser();
  const pathname = usePathname();

  const links = [
    { href: "/", label: "الرئيسية" },
    { href: "/browse", label: "تصفّح المواشي" },
    { href: "/sell", label: "لوحة البائع" },
    { href: "/orders", label: "طلباتي" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-brand-dark">
          <span className="text-2xl">🐄</span>
          <span className="text-lg font-extrabold">سوق المواشي</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-green-700 text-white"
                    : "text-stone-600 hover:bg-green-50 hover:text-green-800"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-2">
              <span className="hidden text-sm text-stone-600 sm:inline">
                {user.name}
                <span className="mr-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">
                  {user.role === "seller" ? "بائع" : "مشتري"}
                </span>
              </span>
              <button
                onClick={logout}
                className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-100"
              >
                خروج
              </button>
            </div>
          ) : (
            <Link
              href="/"
              className="rounded-full bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800"
            >
              تسجيل الدخول
            </Link>
          )}
        </div>
      </nav>

      {/* روابط للموبايل */}
      <div className="flex gap-1 overflow-x-auto border-t border-stone-100 px-3 py-2 md:hidden">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${
                active ? "bg-green-700 text-white" : "bg-stone-100 text-stone-600"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
