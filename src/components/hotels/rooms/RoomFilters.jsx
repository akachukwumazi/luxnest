export default function RoomFilters({ filters, onChange, rooms }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <label className="sr-only" htmlFor="room-sort">
        Sort rooms
      </label>
      <select
        id="room-sort"
        value={filters.sort}
        onChange={(event) => onChange({ ...filters, sort: event.target.value })}
        className="rounded-full border border-gray-200 bg-white px-3 py-2 text-gray-700 outline-none focus:border-[#cca63b]"
      >
        <option value="price-low">Price (Low to High)</option>
        <option value="price-high">Price (High to Low)</option>
      </select>

      <label className="sr-only" htmlFor="room-guests">
        Filter by guest capacity
      </label>
      <select
        id="room-guests"
        value={filters.guests}
        onChange={(event) =>
          onChange({ ...filters, guests: event.target.value })
        }
        className="rounded-full border border-gray-200 bg-white px-3 py-2 text-gray-700 outline-none focus:border-[#cca63b]"
      >
        <option value="">Any guests</option>
        {Array.from(
          { length: Math.max(...rooms.map((room) => room.capacity), 1) },
          (_, index) => index + 1,
        ).map((count) => (
          <option key={count} value={count}>
            {count}+ guests
          </option>
        ))}
      </select>
    </div>
  );
}
