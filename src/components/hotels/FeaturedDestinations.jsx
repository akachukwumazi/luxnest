const destinations = [
  { name: "Maldives", image: "/images/hotel-1.png" },
  { name: "Monaco", image: "/images/hotel-2.png" },
  { name: "Dubai", image: "/images/hotel-3.png" },
  { name: "Paris", image: "/images/hotel-4.png" },
];

export default function FeaturedDestinations() {
  return (
    <section className="py-20">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#9b7f22]">
          Explore
        </p>
        <h2 className="font-serif text-4xl font-bold text-gray-900">Featured destinations</h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {destinations.map((destination) => (
          <article key={destination.name} className="group relative h-72 overflow-hidden rounded-2xl">
            <img
              src={destination.image}
              alt={destination.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <h3 className="absolute bottom-5 left-5 font-serif text-2xl font-bold text-white">
              {destination.name}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
