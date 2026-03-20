"use client";

import React from "react";
import { motion } from "framer-motion";
import { LucideCalendar, LucideMountain, LucideSparkles, LucideUtensils, LucideMessageSquare } from "lucide-react";

const services = [
  {
    title: "Private Banquets",
    description: "Orchestrate grand weddings and corporate galas in our 500-capacity basalt hall.",
    icon: <LucideCalendar className="text-brass" />,
    details: "Full catering & decor support"
  },
  {
    title: "Sahyadri Heritage Tours",
    description: "Explore the misty Western Ghats with our expert local naturalists.",
    icon: <LucideMountain className="text-brass" />,
    details: "Customized luxury treks"
  },
  {
    title: "The Basalt Spa",
    description: "Rejuvenate with ancient volcanic stone therapies and Mediterranean rituals.",
    icon: <LucideSparkles className="text-brass" />,
    details: "Holistic wellness sanctuary"
  },
  {
    title: "The Vineyard Bistro",
    description: "Savor the fusion of Italian elegance and Maharashtrian spice.",
    icon: <LucideUtensils className="text-brass" />,
    details: "Curated wine pairings"
  },
  {
    title: "24/7 Concierge",
    description: "Your personal Aarya assistant is always a WhatsApp message away.",
    icon: <LucideMessageSquare className="text-brass" />,
    details: "Instant management access"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-sans uppercase tracking-[0.4em] text-brass text-sm font-bold block mb-4"
          >
            Our Services
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif text-white mb-6"
          >
            Tailored for the <span className="italic">Connoisseur</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white/40 max-w-2xl mx-auto font-sans tracking-wide"
          >
            From extreme adventure to ultimate relaxation, our services are meticulously 
            crafted to elevate your lifestyle.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass p-10 rounded-[2.5rem] border-white/5 hover:border-brass/20 transition-all group relative"
            >
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brass transition-colors duration-500">
                <div className="group-hover:text-basalt transition-colors duration-500">
                  {React.cloneElement(service.icon as React.ReactElement, { size: 28 })}
                </div>
              </div>
              <h3 className="text-2xl font-serif text-white mb-4">{service.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed mb-8">{service.description}</p>
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-widest text-brass font-bold">{service.details}</span>
                <div className="w-2 h-2 bg-brass rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
