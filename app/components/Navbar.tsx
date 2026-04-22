"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { BiSolidPhoneCall } from "react-icons/bi";

const navLinks = [
  { name: "Home", href: "/" },
  {
    name: "What We Do",
    href: "/services",
    dropdown: [
      { name: "Interior Design", href: "/services/interior-design" },
      { name: "Renovation", href: "/services/renovation" },
      { name: "Custom Interior", href: "/services/Custom-interiorpage" },
    ],
  },
  {
    name: "Gallery",
    href: "/gallery",
    dropdown: [
      { name: "Living Room", href: "/gallery/living-room" },
      { name: "Kitchen", href: "/gallery/kitchen" },
      { name: "Bedroom", href: "/gallery/bedroom" },
    ],
  },
  {
    name: "Location",
    href: "/location",
    dropdown: [
      { name: "Mumbai", href: "/location/mumbai" },
      { name: "Delhi", href: "/location/delhi" },
      { name: "Bangalore", href: "/location/bangalore" },
      { name: "Hyderabad", href: "/location/hyderabad" },
      { name: "Pune", href: "/location/pune" },
      { name: "Kolkata", href: "/location/kolkata" },
      { name: "Chennai", href: "/location/chennai" },
      { name: "Lucknow", href: "/location/lucknow" },
      { name: "Ahmedabad", href: "/location/ahmedabad" },
      { name: "Nagpur", href: "/location/nagpur" },
      { name: "Jaipur", href: "/location/jaipur" },
      { name: "Surat", href: "/location/surat" },
    ],
  },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* LOGO */}
        <h1 className="text-xl font-bold text-black">InteriorWala</h1>

        {/* LINKS */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => setActiveDropdown(link.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <motion.div whileHover={{ y: -2 }}>
                <Link
                  href={link.href}
                  className="text-base font-semibold text-slate-800 hover:text-black"
                >
                  {link.name}
                </Link>
              </motion.div>

              {/* UNDERLINE */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-fuchsia-700 transition-all duration-300 group-hover:w-full"></span>

              {/* DROPDOWN */}
              {link.dropdown && activeDropdown === link.name && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-8 left-0 bg-white shadow-lg rounded-lg p-6 space-y-3 min-w-[200px]"
                >
                  {link.dropdown.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="block text-lg text-gray-800 hover:text-black"
                    >
                      {item.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* RIGHT SIDE BUTTONS */}
        <div className="hidden md:flex items-center gap-3">
          {/* CALL BUTTON */}
          <a
            href="tel:+919021939801"
            className="flex items-center gap-2 rounded-full border border-slate-400 px-4 py-2 text-sm font-semibold text-black shadow hover:bg-gray-200 transition"
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-full">
              <BiSolidPhoneCall className="text-red-500 text-lg" />
            </span>
            Call Now
          </a>

          {/* GET FREE QUOTE */}
          <button
            onClick={() => {
              window.dispatchEvent(new Event("openModal"));
            }}
            className="bg-red-500 text-white px-5 py-2 rounded-full font-semibold hover:bg-red-600 transition"
          >
            GET FREE QUOTE
          </button>
        </div>
      </nav>
    </header>
  );
}
