export default function StorySection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left: Image */}
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80"
            alt="Luxury hotel room"
            className="w-full h-[480px] object-cover rounded-sm grayscale"
          />
          {/* Small offset decorative image */}
          <div className="absolute -bottom-6 -right-6 w-36 h-36 border-4 border-white shadow-lg overflow-hidden hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=200&q=80"
              alt="Hotel detail"
              className="w-full h-full object-cover grayscale"
            />
          </div>
        </div>

        {/* Right: Text */}
        <div>
          <p className="text-[#cca63b] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            Est. 2012
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-6">
            The LuxNest Story
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            Born from a passion for unparalleled hospitality, LuxNest began in 2012 with a single mission: to redefine how the world's most discerning travelers discover their next sanctuary.
          </p>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            What started as a boutique collection of European hideaways has grown into a global authority on luxury travel. We don't just facilitate bookings; we curate experiences that linger in the memory long after the return journey.
          </p>
          <p className="text-gray-700 text-sm italic leading-relaxed border-l-2 border-[#cca63b] pl-4">
            "Curating the Unforgettable" is not just our motto — it is our promise to every guest who trusts us with their most precious resource: their time.
          </p>
        </div>
      </div>
    </section>
  );
}