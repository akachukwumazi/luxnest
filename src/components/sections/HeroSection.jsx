import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image — via Unsplash (Roberto Nickson, free to use) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1950&q=80')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <p className="text-[#cca63b] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
          Partnership Opportunities
        </p>
        <h1 className="text-white text-4xl md:text-6xl font-serif font-bold leading-tight max-w-xl mb-6">
          Elevate Your Property to a Global Stage
        </h1>
        <p className="text-gray-300 text-sm md:text-base max-w-sm mb-8 leading-relaxed">
          Join the world's most exclusive collection of luxury hotels and resorts. Showcase your unique hospitality to a global audience of discerning travelers.
        </p>
        <Link
          href="partner/registration"
          className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-md transition duration-300"
        >
          Begin Partnership
        </Link>
      </div>
    </section>
  );
}