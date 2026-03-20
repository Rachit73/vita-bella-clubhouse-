"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideWaves, LucideWine, LucideCpu, LucideDumbbell } from "lucide-react";

const amenities = [
  {
    title: "Monsoon Infinity Pool",
    description: "Overlooking the misty Sahyadri Ghats with temperature-controlled basalt waters.",
    icon: <LucideWaves className="text-terracotta" />,
    size: "col-span-2 row-span-2",
    bg: "bg-emerald/10",
    image: "/pool.jpg" // Placeholder hint
  },
  {
    title: "The Basalt Spa",
    description: "Ancient Maharashtrian wellness meets Italian luxury.",
    icon: <LucideWaves className="text-terracotta" />,
    size: "col-span-1 row-span-1",
    bg: "bg-basalt/5"
  },
  {
    title: "Vineyard Bistro",
    description: "Misal-infused Bruschettas and select Italian wines.",
    icon: <LucideWine className="text-terracotta" />,
    size: "col-span-1 row-span-2",
    bg: "bg-brass/10"
  },
  {
    title: "Tech-Lounge",
    description: "High-speed connectivity in a heritage setting.",
    icon: <LucideCpu className="text-terracotta" />,
    size: "col-span-1 row-span-1",
    bg: "bg-mist"
  },
  {
    title: "Yoga & Zen Studio",
    description: "Find your center amidst the emerald greens.",
    icon: <LucideDumbbell className="text-terracotta" />,
    size: "col-span-1 row-span-1",
    bg: "bg-cream"
  }
];

export default function BentoGrid() {
  return (
    <section id="amenities" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-serif text-white mb-4">World-Class Amenities</h2>
        <p className="text-white/40 max-w-2xl mx-auto font-sans tracking-wide">
          Designed to harmonize Italian coastal elegance with the rugged beauty of Maharashtra.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-6 auto-rows-[250px]">
        {amenities.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.8 }}
            viewport={{ once: true }}
            className={`${item.size} ${item.bg} glass rounded-3xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform cursor-pointer overflow-hidden relative group`}
          >
            <div>
              <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                {item.icon}
              </div>
              <h3 className="text-2xl font-serif text-white mb-2">{item.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{item.description}</p>
            </div>
            
            {item.title === "Monsoon Infinity Pool" && (
              <div className="absolute right-0 bottom-0 w-1/2 h-1/2 opacity-20 group-hover:opacity-40 transition-opacity">
                 {/* Vector art placeholder or glow */}
                 <div className="w-full h-full bg-gradient-to-tl from-terracotta to-transparent rounded-tl-[100px]" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
