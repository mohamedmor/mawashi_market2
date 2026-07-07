import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cairo } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "سوق المواشي | بيع وشراء الأنعام",
  description:
    "منصة سوق المواشي لعرض وبيع الأنعام بالصور والأسعار والتواصل المباشر بين البائع والمشتري.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.className} min-h-screen bg-stone-50 text-stone-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
