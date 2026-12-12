import RoomFilters from "./RoomFilters";

const getRoomCategory = (type) => {
  const normalizedType = type.toLowerCase();
  if (normalizedType.includes("deluxe")) return "Deluxe";
  if (/suite|penthouse|residence/.test(normalizedType)) return "Suites";
  if (normalizedType.includes("villa")) return "Villas";
  return "Other";
};

export { getRoomCategory };

export default function RoomToolbar({ rooms, filters, onChange }) {
  const categories = ["All Rooms"];

  rooms.forEach((room) => {
    const category = getRoomCategory(room.type);
    if (!categories.includes(category)) {
      categories.push(category);
    }
  });

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onChange({ ...filters, category })}
            aria-pressed={filters.category === category}
            className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
              filters.category === category
                ? "border-gray-900 bg-gray-900 text-white"
                : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <RoomFilters filters={filters} onChange={onChange} rooms={rooms} />
    </div>
  );
}
