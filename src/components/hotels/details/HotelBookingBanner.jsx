import Link from "next/link";

export default function HotelBookingBanner({ hotel }) {
  return (
    <section
      className="relative mb-8 flex min-h-44 items-center justify-between gap-6 overflow-hidden rounded-2xl bg-cover bg-center px-6 py-8 text-white sm:px-10"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(20, 18, 35, .92), rgba(20, 18, 35, .45)), url("${hotel.image}")`,
      }}
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2bd70]">
          Your next extraordinary escape starts here
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
          Experience luxury at {hotel.name}
        </h2>
        <p className="mt-2 text-sm text-white/80">
          Unforgettable stays. Timeless memories.
        </p>
      </div>
      <Link
        href="#booking"
        className="shrink-0 rounded-lg bg-[#cca63b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#b59230]"
      >
        Book your stay →
      </Link>
    </section>
  );
}
