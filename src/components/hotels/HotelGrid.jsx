import HotelCard from "./HotelCard";

export default function HotelGrid({ hotels }) {
  if (!hotels.length) {
    return (
      <div className="rounded-2xl border border-gray-100 bg-white py-16 text-center">
        <p className="font-serif text-2xl text-gray-900">No hotels found</p>
        <p className="mt-2 text-sm text-gray-500">Try changing your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
}
