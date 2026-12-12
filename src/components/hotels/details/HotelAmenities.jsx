export default function HotelAmenities({ hotel }) {
  return (
    <section>
      <h2 className="font-serif text-2xl font-semibold text-gray-900">
        Hotel amenities
      </h2>
      <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        {hotel.amenities?.map((amenity) => (
          <li
            key={amenity}
            className="flex items-center gap-2 text-sm text-gray-700"
          >
            <span aria-hidden="true" className="text-[#9b7f22]">✦</span>
            {amenity}
          </li>
        ))}
      </ul>
    </section>
  );
}
