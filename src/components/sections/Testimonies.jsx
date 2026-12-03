export default function TestimonialSection() {
  return (
    <section className="py-0 mb-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl">
          {/* Image Side */}
          <div
            className="h-72 md:h-auto bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80')" }}
          />

          {/* Quote Side */}
          <div className="bg-[#1a1a2e] text-white flex flex-col justify-center px-10 py-14">
            <span className="text-purple-400 text-5xl font-serif leading-none mb-4">"</span>
            <blockquote className="text-lg md:text-xl font-serif leading-relaxed text-gray-100 mb-8">
              Partnering with BookMe has transformed our booking profile. We've seen a 40% increase in high-tier suite reservations and our guests are exactly the profile we've always aimed to attract. The integration was effortless.
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-sm font-bold">
                JD
              </div>
              <div>
                <p className="font-semibold text-white text-sm">Julian Devereaux</p>
                <p className="text-purple-400 text-xs">General Manager, Azure Bay Resort</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}