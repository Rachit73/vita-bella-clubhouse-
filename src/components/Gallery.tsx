"use client";

import React from "react";
import { motion } from "framer-motion";

const images = [
  { url: "/pool.jpg", title: "Monsoon Infinity Pool", size: "md:col-span-2 md:row-span-2" },
  { url: "/spa.jpg", title: "Basalt Spa", size: "md:col-span-1 md:row-span-1" },
  { url: "/dining.jpg", title: "Vineyard Bistro", size: "md:col-span-1 md:row-span-2" },
  { url: "/heritage.jpg", title: "Heritage Lounge", size: "md:col-span-1 md:row-span-1" },
  { url: "/mountains.jpg", title: "Sahyadri Views", size: "md:col-span-2 md:row-span-1" },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-sans uppercase tracking-[0.4em] text-brass text-sm font-bold block mb-4"
            >
              Visual Feast
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-serif text-white uppercase tracking-tighter"
            >
              The <span className="text-brass">Aesthetics</span> of Luxury
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/30 font-sans max-w-sm text-right hidden md:block"
          >
            A curation of moments where nature and architecture dance in perfect harmony.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {images.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`${img.size} relative group overflow-hidden rounded-[2rem] border border-white/5 shadow-2xl`}
            >
              {/* Image Placeholder with Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/10 group-hover:scale-110 transition-transform duration-700 ease-out" />
              <div className="absolute inset-0 bg-brass/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                 <span className="text-white/20 font-serif text-4xl group-hover:text-brass/40 transition-colors uppercase tracking-widest">{img.title.split(' ')[0]}</span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-brass font-bold text-xs uppercase tracking-[0.3em] mb-2">Exclusive Space</p>
                <h3 className="text-white text-2xl font-serif">{img.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
