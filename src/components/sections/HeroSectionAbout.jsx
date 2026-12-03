export default function HeroSection() {
  return (
    <section className="relative w-full h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1950&q=80')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/45" />

      {/* Centered italic gold title */}
      <div className="relative z-10 text-center px-4">
        <h1 className="text-white text-4xl md:text-6xl font-serif italic"
          style={{ color: "#cca63b", textShadow: "0 2px 24px rgba(0,0,0,0.5)" }}>
          Our Legacy of Excellence
        </h1>
      </div>
    </section>
  );
}