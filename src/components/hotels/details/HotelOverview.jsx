export default function HotelOverview({ hotel }) {
  const description =
    hotel.about?.full ?? hotel.about?.short ?? hotel.about;

  return (
    <section>
      <h2 className="font-serif text-2xl font-semibold text-gray-900">
        About this hotel
      </h2>
      <p className="mt-3 whitespace-pre-line text-sm leading-6 text-gray-600">
        {description}
      </p>
      {hotel.address && (
        <p className="mt-4 text-sm text-gray-500">
          <span className="font-semibold text-gray-700">Address:</span>{" "}
          {hotel.address}
        </p>
      )}
      {(hotel.checkIn || hotel.checkOut) && (
        <p className="mt-2 text-sm text-gray-500">
          Check-in {hotel.checkIn} · Check-out {hotel.checkOut}
        </p>
      )}
    </section>
  );
}
