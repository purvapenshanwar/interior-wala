"use client";

import InteriorCard from "./Interiorcard";

const interiors = [
  {
    title: "Modular Kitchen",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  },
  {
    title: "Wardrobe",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0",
  },
  {
    title: "Living Room",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6",
  },
  {
    title: "Bedroom",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
];

export default function CustomInterior() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* HEADING */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 text-center">
          Custom Interiors for Every Space
        </h2>

        <p className="text-center text-gray-500 mt-3">
          Explore tailored interior solutions designed for your lifestyle.
        </p>

        {/* GRID */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {interiors.map((item, index) => (
            <InteriorCard key={index} title={item.title} image={item.image} />
          ))}
        </div>
      </div>
    </section>
  );
}
