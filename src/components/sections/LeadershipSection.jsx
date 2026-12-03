"use client";

import { motion } from "framer-motion";

const leaders = [
  {
    name: "Alexandra Vance",
    role: "Founder & CEO",
    roleColor: "text-[#cca63b]",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Julian St. James",
    role: "Chief Operations",
    roleColor: "text-purple-500",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Marcus Thorne",
    role: "Head of Strategy",
    roleColor: "text-teal-500",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
  },
];

// Different directions
const directions = [
  { x: -100, y: 0 }, // left
  { x: 100, y: 0 },  // right
  { x: 0, y: 100 },  // bottom
];

export default function LeadershipSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <p className="text-[#cca63b] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
          Leadership
        </p>

        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-16">
          Guided by Visionaries
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {leaders.map((leader, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, ...directions[i] }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: i * 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-full h-64 overflow-hidden rounded-sm mb-5">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="font-semibold text-gray-900 text-lg">
                {leader.name}
              </h3>

              <p
                className={`text-xs uppercase tracking-widest font-semibold mt-1 ${leader.roleColor}`}
              >
                {leader.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}