"use client";

import { useState } from "react";
import Link from "next/link";

export default function HotelDetailsHero({ hotel }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [shareLabel, setShareLabel] = useState("Share");

  const shareHotel = () => {
    if (!navigator.clipboard?.writeText) {
      console.error("Hotel link sharing is unavailable in this browser.");
      return;
    }

    navigator.clipboard.writeText(window.location.href).then(
      () => setShareLabel("Link copied"),
      (error) => console.error("Could not copy hotel link", error),
    );
  };

  return (
    <section className="relative flex min-h-[480px] items-end overflow-hidden md:min-h-[560px]">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#101827]/85 via-[#101827]/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-8 pt-32 text-white md:flex-row md:items-end md:justify-between md:pb-10">
        <div className="max-w-2xl">
          <Link
            href="/hotels"
            className="mb-5 inline-block text-sm text-white/80 transition hover:text-white"
          >
            ← All hotels
          </Link>
          <p className="mb-2 flex items-center gap-2 text-sm text-white/85">
            <span aria-hidden="true" className="text-[#cca63b]">⌖</span>
            {hotel.location}
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">
            {hotel.name}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-white/90">
            <span className="tracking-wider text-[#e2bd70]">
              {"★".repeat(Math.round(Number(hotel.rating)))}
            </span>
            <span className="font-semibold">{hotel.rating}</span>
            <span>({hotel.reviews} reviews)</span>
          </p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/85 md:text-base">
            {hotel.about?.short ?? hotel.about}
          </p>
        </div>

        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => setIsFavorite((favorite) => !favorite)}
            aria-pressed={isFavorite}
            className="rounded-full border border-white/60 bg-black/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
          >
            <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>{" "}
            {isFavorite ? "Added to Favorites" : "Add to Favorites"}
          </button>
          <button
            type="button"
            onClick={shareHotel}
            className="rounded-full border border-white/60 bg-black/10 px-4 py-2 text-sm text-white transition hover:bg-white/15"
          >
            {shareLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
