"use client";

import { useMemo, useState } from "react";
import RoomGrid from "./RoomGrid";
import RoomToolbar, { getRoomCategory } from "./RoomToolbar";

export default function RoomSection({
  rooms,
  hotelImage,
  selectedRoomId,
  onSelectRoom,
}) {
  const [filters, setFilters] = useState({
    category: "All Rooms",
    guests: "",
    sort: "price-low",
  });

  const visibleRooms = useMemo(() => {
    const filtered = rooms.filter((room) => {
      const matchesCategory =
        filters.category === "All Rooms" ||
        getRoomCategory(room.type) === filters.category;
      const matchesGuests =
        !filters.guests || room.capacity >= Number(filters.guests);
      return matchesCategory && matchesGuests;
    });

    return [...filtered].sort((a, b) =>
      filters.sort === "price-high" ? b.price - a.price : a.price - b.price,
    );
  }, [rooms, filters]);

  return (
    <section className="scroll-mt-24 border-b border-gray-200 py-10" id="rooms">
      <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-3xl font-semibold text-gray-900">
            Available rooms
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Discover comfortable rooms and suites for your stay.
          </p>
        </div>
        <span className="text-sm text-gray-500">
          {visibleRooms.length} room{visibleRooms.length === 1 ? "" : "s"}
        </span>
      </div>
      <RoomToolbar rooms={rooms} filters={filters} onChange={setFilters} />
      <div className="mt-5">
        <RoomGrid
          rooms={visibleRooms}
          hotelImage={hotelImage}
          selectedRoomId={selectedRoomId}
          onSelectRoom={onSelectRoom}
        />
      </div>
    </section>
  );
}
