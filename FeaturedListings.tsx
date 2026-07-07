"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ListingCard from "./ListingCard";
import type { Listing } from "@/db/schema";

export default function FeaturedListings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/listings")
      .then((r) => r.json())
      .then((data: Listing[]) => setListings(data.slice(0, 8)))
      .catch(() => setListings([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-72 animate-pulse rounded-2xl border border-stone-200 bg-stone-100"
          />
        ))}
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
        <div className="text-4xl">🐑</div>
        <p className="mt-3 font-bold text-stone-700">لا توجد عروض بعد</p>
        <p className="mt-1 text-sm text-stone-500">
          كن أول بائع وأضف مواشيك الآن
        </p>
        <Link
          href="/sell"
          className="mt-4 inline-block rounded-xl bg-green-700 px-5 py-2.5 font-bold text-white hover:bg-green-800"
        >
          أضف إعلان
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}
