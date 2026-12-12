import SearchBar from "../search/SearchBar";

export default function HotelHero() {
  return (
    <section className="relative h-[420px] md:h-[520px]">
      <img
        src="/images/hoteHhero.png"
        alt="Luxury hotel overlooking the coast"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-7xl px-6">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#d9bc70]">
            Exceptional stays
          </p>
          <h1 className="max-w-2xl font-serif text-5xl font-bold leading-tight text-white md:text-7xl">
            Discover your perfect escape
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/85">
            Explore hand-picked hotels and unforgettable destinations around the world.
          </p>
        </div>
      </div>
      <SearchBar />
    </section>
  );
}
