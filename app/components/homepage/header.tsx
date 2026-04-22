"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import QuoteForm from "../QuoteForm";

type HeaderProps = {
  title: string;
  subtitle: string;
  showForm?: boolean;
  image?: string;
};

export default function Header({
  title,
  subtitle,
  showForm = true,
  image,
}: HeaderProps) {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
        alt="Luxury interior"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 grid md:grid-cols-2 gap-10 items-start">
        <div className="max-w-2xl">
          <motion.h1
            className="text-4xl font-bold leading-tight sm:text-5xl md:text-7xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {title}
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-base text-slate-200 sm:text-lg md:text-xl"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <motion.a
              href="/contact"
              className="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black shadow-lg shadow-black/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Free Consultation
            </motion.a>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/"
                className="block rounded-full border border-white/80 bg-white/10 px-8 py-3 text-center text-sm font-semibold backdrop-blur-sm"
              >
                Explore Designs
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* RIGHT SIDE FORM */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="flex justify-end mt-10 md:mt-0"
          >
            <div className="w-full max-w-md md:top-24">
              <QuoteForm />
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
