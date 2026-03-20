"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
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
  }, []);

  return (
    <div ref={mainRef} className="relative bg-background overflow-hidden">
      <Nav />
      
      <main>
        {/* Section 1: Hero & About Us */}
        <section id="about">
           <Hero />
           <div className="py-32 px-6 max-w-5xl mx-auto text-center border-b border-white/5">
              <span className="font-sans uppercase tracking-[0.4em] text-brass text-sm font-bold block mb-4">
                The Heritage
              </span>
              <h2 className="reveal-text text-5xl md:text-7xl font-serif text-white leading-tight mb-12">
                The Beautiful Life, <span className="text-brass italic">Vita Bella.</span>
              </h2>
              <p className="reveal-text text-xl text-white/50 leading-relaxed font-sans max-w-3xl mx-auto">
                Nestled in the Sahyadri foothills, Vita Bella is where Mediterranean elegance 
                meets Maharashtrian heritage. A sanctuary for the few who appreciate the 
                finer details of life—from basalt textures to the warmth of brass.
              </p>
           </div>
        </section>

        {/* Section 2: Services */}
        <Services />

        {/* Section 3: Gallery */}
        <Gallery />

        {/* Section 4: Membership & Contact */}
        <section id="membership" className="py-32 px-6 bg-[#080808] text-white overflow-hidden relative border-t border-white/5">
           <div className="absolute top-0 right-0 w-1/3 h-full bg-brass/5 -skew-x-12 translate-x-1/2" />
           <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
              <div className="reveal-text">
                <span className="font-sans uppercase tracking-[0.4em] text-brass text-sm font-bold block mb-4">Join Us</span>
                <h2 className="text-5xl md:text-6xl font-serif mb-8 text-white">Privileged Membership</h2>
                <p className="text-white/40 text-lg mb-10 max-w-lg">
                  Access the Sahyadri Infinity Pool, Private Banquets, and the Basalt Spa. 
                  Experience exclusivity like never before.
                </p>
                
                {/* Contact Sub-details */}
                <div className="space-y-6 mt-12 border-t border-white/10 pt-8">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brass">
                        <i className="fas fa-map-marker-alt"></i>
                     </div>
                     <span className="text-sm text-white/40 font-serif italic">Nashik-Igatpuri Road, Maharashtra</span>
                  </div>
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-brass">
                        <i className="fas fa-envelope"></i>
                     </div>
                     <span className="text-sm text-white/40 font-sans tracking-widest">concierge@vitabella.club</span>
                  </div>
                </div>
              </div>

              <div className="reveal-text glass p-12 rounded-[3rem] border-white/5 bg-white/5 shadow-2xl">
                 <h3 className="text-3xl font-serif mb-6 text-brass">Apply for Invitation</h3>
                 <p className="text-sm text-white/40 mb-8 font-sans">
                   Membership is by invitation only. Join the waitlist today and elevate your social experience.
                 </p>
                 <a href="/apply" className="block w-full bg-brass text-basalt py-5 rounded-full font-bold text-center text-xl hover:bg-white transition-all shadow-xl shadow-brass/20">
                   Request an Invitation
                 </a>
              </div>
           </div>
        </section>

        {/* Mini Footer */}
        <footer className="py-12 px-6 border-t border-white/5 text-center">
           <div className="font-serif text-2xl font-bold text-white mb-4 uppercase tracking-widest">
              Vita <span className="text-brass">Bella</span>
           </div>
           <p className="text-[10px] text-white/20 uppercase tracking-[0.4em] font-bold">
              © 2026 Vita Bella Clubhouse • All Rights Reserved
           </p>
        </footer>
      </main>

      {/* AI AI Concierge UI */}
      <AaryaChat />
    </div>
  );
}
