"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hotelsOpen, setHotelsOpen] = useState(false);

  const pathname = usePathname(); // gets current route
  const hideNavbar = pathname?.toLowerCase().includes("registration");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (hideNavbar) {
    return null;
  }

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Partner with us", href: "/partner" },
    { label: "Hotels", href: "/hotels" },
  ];

  const hotels = ["The Grand Lux", "Oceanview Retreat", "Mountain Escape"];

  const isActiveLink = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace("#", "")); // handles anchors too
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white text-gray-900 shadow-md py-4"
          : "bg-transparent text-white py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="font-serif text-2xl font-bold flex items-center gap-2"
          >
            <span className="text-purple-600 text-[1.1rem]">◆</span>
            LuxNest
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex flex-1 justify-center items-center gap-8 text-sm font-medium relative">
          {navLinks.map(({ label, href }, index) => (
            <Link
              key={index}
              href={href}
              className={`transition hover:text-purple-600 hover:-translate-y-0.5 ${
                isActiveLink(href) ? "text-purple-600 font-semibold" : ""
              }`}
            >
              {label}
            </Link>
          ))}

          {/* Hotels Dropdown using group hover */}
          {/* <div className="relative group">
            <button
              className={`flex items-center gap-1 transition hover:text-purple-600 hover:-translate-y-0.5 ${
                pathname.startsWith("/hotels")
                  ? "text-purple-600 font-semibold"
                  : ""
              }`}
            >
              Hotels
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button> */}

            {/* Dropdown Menu */}
            {/* <div className="absolute top-full left-0 mt-2 w-48 bg-white text-gray-900 rounded-md shadow-lg overflow-hidden opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
              {hotels.map((hotel, index) => (
                <Link
                  key={index}
                  href={`/hotels/${hotel.toLowerCase().replace(/\s+/g, "-")}`}
                  className="block px-4 py-2 hover:bg-purple-50 transition"
                >
                  {hotel}
                </Link>
              ))}
            </div>
          </div> */}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-4 text-sm font-medium">
          <button className="transition hover:text-purple-600">Log In</button>
          <button className="bg-[#cca63b] hover:bg-[#b59230] text-white px-6 py-2.5 rounded-md transition duration-300 font-semibold shadow-sm">
            Book Now
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center">
          <button className="p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? (
              // X icon when open
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              // Hamburger icon when closed
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white text-gray-900 shadow-lg px-6 pb-6 pt-4 flex flex-col gap-4 text-sm font-medium">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              href={link.href}
              className={`hover:text-purple-600 transition ${
                isActiveLink(link.href) ? "text-purple-600 font-semibold" : ""
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          {/* Hotels accordion on mobile */}
          <div>
            <button
              className={`flex items-center gap-1 hover:text-purple-600 transition w-full ${
                pathname.startsWith("/hotels")
                  ? "text-purple-600 font-semibold"
                  : ""
              }`}
              onClick={() => setHotelsOpen(!hotelsOpen)}
            >
              Hotels
              <svg
                className={`w-4 h-4 transition-transform duration-200 ${
                  hotelsOpen ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {hotelsOpen && (
              <div className="mt-2 ml-4 flex flex-col gap-2">
                {hotels.map((hotel, index) => (
                  <Link
                    key={index}
                    href={`/hotels/${hotel.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-gray-600 hover:text-purple-600 transition"
                    onClick={() => setMobileOpen(false)}
                  >
                    {hotel}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Auth buttons */}
          <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">
            <button className="text-left hover:text-purple-600 transition">
              Log In
            </button>
            <button className="bg-[#cca63b] hover:bg-[#b59230] text-white px-6 py-2.5 rounded-md transition duration-300 font-semibold shadow-sm w-full">
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
