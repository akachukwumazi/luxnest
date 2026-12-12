"use client";

import { useState } from "react";

export default function HotelGallery({ hotel }) {
  const [activeImage, setActiveImage] = useState(null);
  const images = (hotel.images?.length ? hotel.images : [hotel.image]).slice(
    0,
    5,
  );

  const fallbackImage = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = hotel.image;
  };

  return (
    <>
      <section
        aria-label={`${hotel.name} photo gallery`}
        className="mt-4 grid grid-cols-2 gap-2 overflow-hidden rounded-2xl md:grid-cols-5"
      >
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveImage(image)}
            className={`group relative h-36 overflow-hidden bg-gray-200 first:col-span-2 md:h-48 md:first:row-span-2 ${
              index === 0 ? "md:h-[392px]" : ""
            }`}
            aria-label={`Open hotel photo ${index + 1}`}
          >
            <img
              src={image}
              alt={`${hotel.name} view ${index + 1}`}
              onError={fallbackImage}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            {index === 0 && (
              <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white">
                View Gallery
              </span>
            )}
          </button>
        ))}
      </section>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${hotel.name} photo`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-6"
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="Close gallery"
            className="absolute right-6 top-6 rounded-full bg-white px-4 py-2 text-sm font-semibold text-gray-900"
          >
            Close
          </button>
          <img
            src={activeImage}
            alt={hotel.name}
            onError={fallbackImage}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
          />
        </div>
      )}
    </>
  );
}
