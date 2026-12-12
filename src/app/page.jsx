"use client";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/search/SearchBar";
import FeaturedHotels from "../components/FeaturedHotels";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";



export default function Home() {
  return (
    <main className="min-h-screen bg-white font-sans text-gray-900">
      {/* <Navbar /> */}
      <Hero />
      <SearchBar />
      <FeaturedHotels />
      <Features />
      <Testimonials />
      {/* <Footer /> */}
    </main>
  );
}
