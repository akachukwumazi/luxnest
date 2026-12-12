"use client";

import Link from "next/link";
import { useState } from "react";

export default function HotelCard({ hotel }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const price = hotel.price ?? 500;
  const slug =
    hotel.slug ??
    hotel.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={() => setIsFavorite((favorite) => !favorite)}
          aria-label={
            isFavorite
              ? `Remove ${hotel.name} from favorites`
              : `Add ${hotel.name} to favorites`
          }
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-gray-500 shadow-sm transition hover:text-purple-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
        >
          <svg
            aria-hidden="true"
            className={`h-5 w-5 ${isFavorite ? "fill-purple-600 text-purple-600" : "fill-none"}`}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"
            />
          </svg>
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate font-serif text-lg font-bold text-gray-900">
              {hotel.name}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              <svg
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M12 21s7-5.3 7-12a7 7 0 1 0-14 0c0 6.7 7 12 7 12Z"
                />
                <circle cx="12" cy="9" r="2.2" strokeWidth="1.8" />
              </svg>
              <span className="truncate">{hotel.location}</span>
            </p>
          </div>
          <p className="shrink-0 text-right text-sm font-bold text-[#9b7f22]">
            ${price}
            <span className="block text-xs font-normal text-gray-400">/night</span>
          </p>
        </div>

        {hotel.amenities?.length > 0 && (
          <ul aria-label="Hotel amenities" className="my-3 flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((amenity) => (
              <li
                key={amenity}
                className="rounded-full bg-purple-50 px-2.5 py-1 text-[11px] font-medium text-purple-700"
              >
                {amenity}
              </li>
            ))}
            {hotel.amenities.length > 3 && (
              <li className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600">
                +{hotel.amenities.length - 3} more
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-3">
          <p className="flex items-center gap-1 text-xs text-gray-500">
            <span aria-hidden="true" className="text-yellow-500">★</span>
            <span className="font-semibold text-gray-800">{hotel.rating}</span>
            {hotel.reviews != null && <span>({hotel.reviews} reviews)</span>}
          </p>
          <Link
            href={`/hotels/${slug}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#cca63b] px-3 py-1.5 text-xs font-semibold text-[#9b7f22] transition hover:bg-[#cca63b] hover:text-white"
          >
            View details
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
