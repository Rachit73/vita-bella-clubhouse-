"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import BentoGrid from "@/components/BentoGrid";
import AaryaChat from "@/components/AaryaChat";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reveal-on-Scroll effect for text and sections
    const reveals = document.querySelectorAll(".reveal-text");
    reveals.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Custom "Monsoon Mist" particle animation logic (simplified for implementation)
    // In a full build, this would involve a canvas with particle simulation
  }, []);

  return (
    <div ref={mainRef} className="relative bg-background">
      <Nav />
      
      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: Intro/Heritage */}
        <section className="py-32 px-6 max-w-5xl mx-auto text-center">
          <span className="font-sans uppercase tracking-[0.4em] text-brass text-sm font-bold block mb-4">
            The Heritage
          </span>
          <h2 className="reveal-text text-5xl md:text-7xl font-serif text-white leading-tight mb-12">
            The Beautiful Life, Rooted in the Heart of Maharashtra.
          </h2>
          <p className="reveal-text text-xl text-white/50 leading-relaxed font-sans max-w-3xl mx-auto">
            Vita Bella is more than a clubhouse; it is a sanctuary where Italian elegance meets the rugged, 
            mist-covered landscapes of the Western Ghats. Discover a lifestyle defined by basalt stone textures, 
            monsoon emerald greens, and the warmth of Mediterranean brass accents.
          </p>
        </section>

        {/* Section 3: Amenities Bento Grid */}
        <BentoGrid />

        {/* Section 4: Membership Preview */}
        <section id="membership" className="py-32 px-6 bg-[#080808] text-white overflow-hidden relative border-t border-white/5">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-brass/5 -skew-x-12 translate-x-1/2" />
           <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
              <div className="reveal-text">
                <h2 className="text-5xl md:text-6xl font-serif mb-8 text-white">Curated Tiers of Excellence</h2>
                <p className="text-white/40 text-lg mb-10 max-w-lg">
                  Choose from Gold, Platinum, or Elite tiers, each offering exclusive access 
                  to our private vineyards, basalt spas, and the Sahyadri Infinity Pool.
                </p>
                <div className="flex flex-wrap gap-4">
                  {["Gold", "Platinum", "Elite"].map(tier => (
                    <div key={tier} className="px-6 py-2 border border-white/10 rounded-full text-sm font-bold hover:bg-brass hover:text-basalt hover:border-brass transition-all cursor-default">
                      {tier}
                    </div>
                  ))}
                </div>
              </div>
              <div className="reveal-text glass p-12 rounded-[3rem] border-white/5 bg-white/5">
                 <h3 className="text-3xl font-serif mb-6 text-brass">Privilege Awaits</h3>
                 <p className="text-sm text-white/20 mb-8 font-sans">
                   Membership is by invitation only. Join our waitlist and let Aarya, our AI Concierge, guide you through the process.
                 </p>
                 <button className="w-full bg-brass text-basalt py-4 rounded-full font-bold text-lg hover:bg-white transition-colors">
                   Request an Invitation
                 </button>
              </div>
           </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="py-20 px-6 max-w-7xl mx-auto border-t border-white/5">
           <div className="flex flex-col md:flex-row justify-between items-start gap-12">
              <div className="max-w-md">
                 <div className="font-serif text-3xl font-bold mb-6 text-white uppercase tracking-tighter">
                   Vita <span className="text-brass">Bella</span>
                 </div>
                 <p className="text-white/30 text-sm leading-relaxed">
                   Maharashtra's premiere luxury social and wellness club. 
                   Inspired by the Mediterranean, crafted for the Sahyadri.
                 </p>
              </div>
              <div className="grid grid-cols-2 gap-16">
                 <div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-white mb-6">Discover</h4>
                    <div className="flex flex-col gap-3 text-sm text-white/40">
                       <a href="#" className="hover:text-brass transition-colors">The Pool</a>
                       <a href="#" className="hover:text-brass transition-colors">The Spa</a>
                       <a href="#" className="hover:text-brass transition-colors">The Bistro</a>
                    </div>
                 </div>
                 <div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-white mb-6">Contact</h4>
                    <div className="flex flex-col gap-3 text-sm text-white/40 italic font-serif">
                       <span>Nashik-Igatpuri Road</span>
                       <span>Maharashtra, India</span>
                       <span>concierge@vitabella.club</span>
                    </div>
                 </div>
              </div>
           </div>
           <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between text-[10px] uppercase tracking-[0.2em] text-white/20 font-bold">
              <span>© 2026 Vita Bella Clubhouse</span>
              <div className="flex gap-6 mt-4 md:mt-0">
                 <a href="#">Privacy Policy</a>
                 <a href="#">Club Rules</a>
              </div>
           </div>
        </footer>
      </main>

      {/* AI AI Concierge UI */}
      <AaryaChat />
    </div>
  );
}
