"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-[#41303e] text-white">
      {/* TOP */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* BRAND */}
        <div>
          <h2 className="text-xl font-bold">InteriorWala</h2>
          <p className="text-sm text-gray-400 mt-3">
            Designing beautiful homes.
          </p>
        </div>

        {/* COMPANY */}
        <div>
          <h3 className="mb-3 font-semibold">Company</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            {["About Us", "Careers", "Press"].map((item) => (
              <motion.li key={item} whileHover={{ x: 5 }}>
                <Link href="/">{item}</Link>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h3 className="mb-3 font-semibold">Services</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            {["Interior Design", "Renovation", "Consultation"].map((item) => (
              <motion.li key={item} whileHover={{ x: 5 }}>
                <Link href="/">{item}</Link>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="mb-3 font-semibold">Support</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            {["Help Center", "Privacy Policy", "Terms"].map((item) => (
              <motion.li key={item} whileHover={{ x: 5 }}>
                <Link href="/">{item}</Link>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-800 text-center py-4 text-sm text-gray-400">
        © 2026 MyBrand. All rights reserved.
      </div>
    </footer>
  );
}
