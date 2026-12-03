"use client";

const testimonials = [
  {
    id: 1,
    name: "Sarah Cunningham",
    location: "London, UK",
    text: "The level of service at The Grand Oasis was unlike anything I've ever experienced. BookMe made the entire process effortless.",
    initials: "SC",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 2,
    name: "Michael Jenkins",
    location: "New York, USA",
    text: "Royal Azure in Monaco was simply stunning. The concierge recommended by BookMe was incredibly helpful.",
    initials: "MJ",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    name: "Anya Volkov",
    location: "Zurich, CH",
    text: "Truly curated luxury. You don't just book a room; you book a lifelong memory. Highly recommended for elite travelers.",
    initials: "AV",
    color: "bg-purple-100 text-purple-700",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#F4F2F7] px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-gray-900 mb-4">Whispers of Satisfaction</h2>
          <p className="text-purple-600/80 text-lg">
            Read what our distinguished members have to say about their stays.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div 
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
            >
              {/* Stars */}
              <div className="flex text-yellow-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              
              {/* Review Text */}
              <p className="font-serif italic text-gray-800 text-lg leading-relaxed flex-grow mb-8 font-medium">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4 mt-auto">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold font-sans text-sm ${testimonial.color}`}>
                  {testimonial.initials}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm">{testimonial.name}</h4>
                  <p className="text-gray-400 text-xs">{testimonial.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
