"use client";

import { typeEmoji, typeLabel } from "@/lib/constants";
import { formatPrice } from "@/lib/useUser";
import type { Listing } from "@/db/schema";

export default function ListingCard({
  listing,
  onOrder,
  onDelete,
}: {
  listing: Listing;
  onOrder?: (l: Listing) => void;
  onDelete?: (l: Listing) => void;
}) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        {listing.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={listing.image}
            alt={listing.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-50 to-amber-50 text-6xl">
            {typeEmoji(listing.type)}
          </div>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-green-700/95 px-3 py-1 text-xs font-bold text-white shadow">
          {typeEmoji(listing.type)} {typeLabel(listing.type)}
        </span>
        {listing.animal && listing.animal !== "عام" && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-stone-700 shadow">
            {listing.animal}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 text-base font-bold text-stone-800">
          {listing.title}
        </h3>
        {listing.location && (
          <p className="mt-1 text-xs text-stone-500">📍 {listing.location}</p>
        )}
        {listing.description && (
          <p className="mt-2 line-clamp-2 text-sm text-stone-600">
            {listing.description}
          </p>
        )}

        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-xl font-extrabold text-green-700">
            {formatPrice(listing.price)}
          </span>
          <span className="text-sm text-stone-500">جنيه</span>
        </div>

        <div className="mt-1 text-xs text-stone-500">
          البائع: <span className="font-semibold text-stone-700">{listing.sellerName}</span>
        </div>

        <div className="mt-4 flex gap-2">
          {onOrder === undefined ? (
            <span className="flex-1 rounded-xl bg-amber-100 px-3 py-2 text-center text-sm font-bold text-amber-800">
              🏷️ منتجك
            </span>
          ) : onOrder ? (
            <button
              onClick={() => onOrder(listing)}
              className="flex-1 rounded-xl bg-green-700 px-3 py-2 text-sm font-bold text-white transition hover:bg-green-800"
            >
              اطلب الآن
            </button>
          ) : null}
          <a
            href={`tel:${listing.phone}`}
            className="rounded-xl border border-green-700 px-3 py-2 text-sm font-bold text-green-700 transition hover:bg-green-50"
          >
            📞 اتصال
          </a>
          {onDelete && (
            <button
              onClick={() => onDelete(listing)}
              className="rounded-xl border border-red-300 px-3 py-2 text-sm font-bold text-red-600 transition hover:bg-red-50"
            >
              حذف
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
