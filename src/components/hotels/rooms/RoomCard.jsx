"use client";

import { useState } from "react";

export default function RoomCard({
  room,
  hotelImage,
  isSelected,
  onSelect,
}) {
  const [isFavorite, setIsFavorite] = useState(false);
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: room.currency || "USD",
    maximumFractionDigits: 0,
  }).format(room.price);

  const fallbackImage = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = hotelImage;
  };

  return (
    <article
      className={`overflow-hidden rounded-xl border bg-white transition ${
        isSelected
          ? "border-[#cca63b] shadow-md"
          : "border-gray-100 shadow-sm hover:shadow-md"
      }`}
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
        <img
          src={room.image || hotelImage}
          alt={room.name}
          onError={fallbackImage}
          className="h-full w-full object-cover"
        />
        <button
          type="button"
          onClick={() => setIsFavorite((favorite) => !favorite)}
          aria-label={
            isFavorite
              ? `Remove ${room.name} from favorites`
              : `Add ${room.name} to favorites`
          }
          aria-pressed={isFavorite}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-lg text-purple-600 shadow-sm"
        >
          {isFavorite ? "♥" : "♡"}
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs text-gray-500">{room.type}</p>
        <h3 className="mt-1 font-serif text-lg font-semibold text-gray-900">
          {room.name}
        </h3>
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
          <span>{room.capacity} guests</span>
          <span>{room.bed}</span>
          <span>{room.size}</span>
        </div>
        <p className="mt-3 min-h-10 text-xs leading-5 text-gray-600">
          {room.description}
        </p>
        {room.amenities?.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {room.amenities.slice(0, 3).map((amenity) => (
              <li
                key={amenity}
                className="rounded-full bg-purple-50 px-2.5 py-1 text-[10px] text-purple-700"
              >
                {amenity}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-3">
          <p className="font-serif font-semibold text-gray-900">
            {price}
            <span className="ml-1 text-xs font-normal text-gray-500">/ night</span>
          </p>
          <button
            type="button"
            onClick={onSelect}
            aria-pressed={isSelected}
            className="shrink-0 rounded-lg bg-[#cca63b] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#b59230]"
          >
            {isSelected ? "Selected" : "Select room"} →
          </button>
        </div>
      </div>
    </article>
  );
}
