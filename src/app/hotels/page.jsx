"use client";

import { useMemo, useState } from "react";
import { HOTELS } from "../data/hotels";
import HotelHero from "../../components/hotels/HotelHero";
import FeaturedDestinations from "../../components/hotels/FeaturedDestinations";
import HotelFilters from "../../components/hotels/HotelFilters";
import HotelGrid from "../../components/hotels/HotelGrid";
import PromotionalBanner from "../../components/hotels/PromotionalBanner";

export default function HotelsPage() {
  const [filters, setFilters] = useState({
    search: "",
    destination: "",
    rating: "",
    sort: "featured",
  });

  const hotels = useMemo(() => {
    const filtered = HOTELS.filter((hotel) => {
      const matchesSearch =
        hotel.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        hotel.location.toLowerCase().includes(filters.search.toLowerCase());
      const matchesDestination =
        !filters.destination ||
        hotel.location.toLowerCase().includes(filters.destination.toLowerCase());
      const matchesRating =
        !filters.rating || Number(hotel.rating) >= Number(filters.rating);
      return matchesSearch && matchesDestination && matchesRating;
    });

    if (filters.sort === "rating") {
      return [...filtered].sort((a, b) => Number(b.rating) - Number(a.rating));
    }
    if (filters.sort === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [filters]);

  return (
    <main className="min-h-screen bg-[#faf9f7]">
      <HotelHero />
      <div className="mx-auto max-w-7xl px-6 pt-44 md:pt-24">
        <FeaturedDestinations />
        <section id="hotels" className="pb-24">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#9b7f22]">
              Stay with us
            </p>
            <h2 className="font-serif text-4xl font-bold text-gray-900">All hotels</h2>
          </div>
          <HotelFilters filters={filters} onChange={setFilters} />
          <HotelGrid hotels={hotels} />
        </section>
        <PromotionalBanner />
      </div>
    </main>
  );
}
