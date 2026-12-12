import Link from "next/link";

export default function PromotionalBanner() {
  return (
    <section className="relative isolate mb-20 overflow-hidden rounded-2xl border border-[#d6b66f]/40">
      <img
        src="/images/promotion-banner.svg"
        alt="Luxury beachfront villas at sunset"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#171128]/75 via-[#171128]/45 to-transparent" />

      <div className="flex min-h-64 items-center px-6 py-10 sm:px-10 md:min-h-72 md:px-14">
        <div className="max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#e2bd70]">
            Your next extraordinary escape starts here
          </p>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Experience unmatched luxury
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-white/85 sm:text-base">
            Discover exclusive stays and create unforgettable memories.
          </p>
          <Link
            href="#hotels"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e2bd70] px-5 py-2.5 text-sm font-semibold text-[#f2d28e] transition hover:bg-[#e2bd70] hover:text-[#21172e]"
          >
            Explore our stays
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
