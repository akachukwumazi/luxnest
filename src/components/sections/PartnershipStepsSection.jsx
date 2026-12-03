const steps = [
  {
    number: "01",
    title: "Submit Application",
    description:
      "Share your property details and portfolio through our digital application portal.",
  },
  {
    number: "02",
    title: "Property Curation & Audit",
    description:
      "Our experts review your property to ensure it meets our strict luxury standards and service levels.",
  },
  {
    number: "03",
    title: "Go Live & Start Booking",
    description:
      "Upon approval, your property goes live to our global audience of luxury travelers.",
  },
];

export default function PartnershipStepsSection() {
  return (
    <section className="py-24 bg-[#f5f3ff]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
          A Partnership Built for Success
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-16">
          Our simple three-step process to joining our elite collection.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <div key={i} className="flex flex-col items-center text-center px-4">
              <div className="w-16 h-16 rounded-full border-2 border-[#cca63b] text-[#cca63b] flex items-center justify-center font-bold text-lg mb-6">
                {step.number}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-3">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}