const features = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 24 24"><path fill="currentColor" d="M8.906 16.5h2.17q-.075.49-.076 1c0 1.653.617 3.162 1.633 4.309q-.313.189-.631.19c-1.197 0-2.401-2.094-3.038-5.204zm-.23-1.5h2.822a6.52 6.52 0 0 1 3.996-3.685A26 26 0 0 0 15.426 10H8.577l-.033.489A26 26 0 0 0 8.676 15m8.824-4c1.733 0 3.308.678 4.473 1.784a10.2 10.2 0 0 0-.17-2.784h-4.87l.039.657l.014.363q.255-.02.514-.02M3.067 16.501h4.306c.365 2.082.983 3.854 1.792 5.093a10.03 10.03 0 0 1-5.951-4.814zm-.867-6.5h4.87a28 28 0 0 0 .033 4.42l.057.58H2.458a10.05 10.05 0 0 1-.258-5m12.746-7.424l-.108-.17A10.03 10.03 0 0 1 21.374 8.5h-4.591c-.316-2.416-.957-4.492-1.837-5.923m-5.903-.133l.122-.037c-.88 1.35-1.535 3.329-1.883 5.654l-.061.44H2.63a10.03 10.03 0 0 1 6.413-6.057m2.959-.442c1.318 0 2.645 2.542 3.214 6.183l.046.315H8.741c.54-3.809 1.904-6.498 3.26-6.498M12 17.5a5.5 5.5 0 1 0 11 0a5.5 5.5 0 0 0-11 0m8.5-3.5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h1a2.5 2.5 0 0 0-2-1c-.833 0-1.572.407-2.027 1.036a.5.5 0 0 1-.81-.586A3.5 3.5 0 0 1 17.5 14c.98 0 1.865.403 2.5 1.05v-.55a.5.5 0 0 1 .5-.5M15 19.95v.55a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-1c.456.608 1.183 1 2 1c.766 0 1.452-.344 1.911-.888a.5.5 0 0 1 .764.645A3.5 3.5 0 0 1 17.5 21a3.5 3.5 0 0 1-2.5-1.05"/></svg>,
    title: "Global Visibility",
    description:
      "Gain exclusive access to high net-worth travelers and global luxury travel curators who seek nothing but the best.",
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" d="M22 22H2"/><path d="M21 22v-7.5a1.5 1.5 0 0 0-1.5-1.5h-3a1.5 1.5 0 0 0-1.5 1.5V22m0 0V5c0-1.414 0-2.121-.44-2.56C14.122 2 13.415 2 12 2s-2.121 0-2.56.44C9 2.878 9 3.585 9 5v17m0 0V9.5A1.5 1.5 0 0 0 7.5 8h-3A1.5 1.5 0 0 0 3 9.5V22"/></g></svg>,
    title: "Advanced Analytics",
    description:
      "Optimize your revenue with data-driven performance insights, competitive benchmarking, and real-time demand forecasting.",
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 50 50"><path fill="none" stroke="#306cfe" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M30.917 30.875A7.77 7.77 0 1 0 30.5 19.5l-11 11a7.77 7.77 0 1 1-.417-11.375"/></svg>,
    title: "Seamless Integration",
    description:
      "Easily connect your existing property management system (PMS) to our platform for effortless inventory and rate management.",
  },
];

export default function WhyPartnerSection() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-4">
          Why Partner With BookMe?
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-16">
          We provide the tools, exposure, and elite audience needed to take your luxury property to the next level.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center px-4">
              <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center text-2xl mb-5">
                {feature.icon}
              </div>
              <h3 className="font-semibold text-gray-900 text-lg mb-3">{feature.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}