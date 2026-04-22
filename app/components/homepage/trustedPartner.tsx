"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "Jaquar", logo: "/logos/jaguar.png" },
  { name: "Saint-Gobain", logo: "/logos/saint-gobain.png" },
  { name: "Century Ply", logo: "/logos/century.png" },
  { name: "Bosch", logo: "/logos/bosch.png" },
  { name: "Siemens", logo: "/logos/siemens.png" },
  { name: "Hettich", logo: "/logos/hettich.png" },
  { name: "Greenlam", logo: "/logos/greenlam.png" },
  { name: "Samsung", logo: "/logos/samsung.png" },
];

export default function TrustedPartners() {
  return (
    <section className="bg-white py-15 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl font-bold text-[#3b2f35]"
        >
          Our trusted partners
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mt-3 text-lg text-gray-600"
        >
          Winning collaborations that produce winning designs.
        </motion.p>

        {/* Logos Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {partners.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -5, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl p-6 flex items-center justify-center transition-all"
            >
              <img
                src={item.logo}
                alt={item.name}
                className="h-8 object-contain grayscale hover:grayscale-0 transition duration-300"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
