"use client";

export default function HotelFilters({ filters, onChange }) {
  const update = (event) => {
    onChange({ ...filters, [event.target.name]: event.target.value });
  };

  return (
    <div className="mb-8 grid grid-cols-1 gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm md:grid-cols-4">
      <input
        name="search"
        value={filters.search}
        onChange={update}
        placeholder="Search hotels"
        className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#cca63b]"
      />
      <select
        name="destination"
        value={filters.destination}
        onChange={update}
        className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#cca63b]"
      >
        <option value="">All destinations</option>
        <option value="Maldives">Maldives</option>
        <option value="Monaco">Monaco</option>
        <option value="Dubai">Dubai</option>
        <option value="Paris">Paris</option>
      </select>
      <select
        name="rating"
        value={filters.rating}
        onChange={update}
        className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#cca63b]"
      >
        <option value="">Any rating</option>
        <option value="4.8">4.8+ rating</option>
        <option value="4.9">4.9+ rating</option>
        <option value="5.0">5.0 rating</option>
      </select>
      <select
        name="sort"
        value={filters.sort}
        onChange={update}
        className="rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#cca63b]"
      >
        <option value="featured">Featured</option>
        <option value="rating">Highest rated</option>
        <option value="name">Name</option>
      </select>
    </div>
  );
}
