const stats = [
  { value: "500+", label: "Luxury Hotels" },
  { value: "45", label: "Countries" },
  { value: "1M+", label: "Happy Guests" },
];

export default function StatsSection() {
  return (
    <section className="bg-[#1a1a2e] py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-3 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i}>
              <p className="text-[#cca63b] text-4xl md:text-5xl font-serif font-bold mb-2">
                {stat.value}
              </p>
              <p className="text-gray-400 text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}