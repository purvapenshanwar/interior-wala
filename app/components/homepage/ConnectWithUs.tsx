"use client";

import { motion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

export default function ConnectWithUs() {
  return (
    <section className="bg-gray-100 py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          Connect with us
        </h2>

        {/* SUBTEXT */}
        <p className="mt-4 text-gray-500 text-base md:text-lg">
          Reach out on WhatsApp or give us a call for the best home design
          experience.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* CALL BUTTON */}
          <motion.a
            href="tel:+919021939372" // replace with your number
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 bg-blue-500 text-white px-8 py-4 rounded-full font-semibold shadow-md hover:shadow-lg transition"
          >
            <FaPhoneAlt />
            CALL NOW
          </motion.a>

          {/* WHATSAPP BUTTON */}
          <motion.a
            href="https://wa.me/919021939372" // 👉 replace with your number
            target="_blank"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 bg-blue-500 text-white px-8 py-4 rounded-full font-semibold shadow-md hover:shadow-lg transition"
          >
            <FaWhatsapp className="text-green-300 size-6 " />
            WHATSAPP
          </motion.a>
        </div>
      </div>
    </section>
  );
}
