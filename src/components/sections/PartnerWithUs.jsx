"use client";

import { useState } from "react";
import Link from "next/link";


const benefits = [
  "Curated selection of elite properties",
  "Dedicated account management",
  "High-conversion luxury booking engine",
];

export default function PartnerWithUs() {

  const handleSubmit = () => {
    console.log("Application submitted");
  };

  return (
    <section id="partner" className="py-24 bg-[#1a1a2e]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Left: CTA Text */}
          <div className="text-white">
            <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight mb-6">
              Begin Your Journey With Us
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Complete the application form and our partnership team will reach out within 48 hours to discuss how we can elevate your property.
            </p>

            <ul className="flex flex-col gap-4">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-[#cca63b]">✦</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Form */}
          <div className="bg-white rounded-xl p-8 shadow-2xl">
            <div className=" gap-4 mb-4 flex text-center">
              <Link
                href="partner/registration"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-md transition duration-300"
              >
                Get Started
              </Link>
            </div>

            <p className="text-center text-xs text-gray-400 mt-3">
              We'll reach out within 48 hours to discuss your partnership.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}