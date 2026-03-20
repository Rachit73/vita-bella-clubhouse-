"use client";

import React from "react";
import { LucideMenu, LucideUser } from "lucide-react";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brass rounded-lg flex items-center justify-center text-basalt font-serif font-bold">
            VB
          </div>
          <span className="font-serif text-lg font-bold tracking-tight text-white">
            Vita Bella
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/60">
          <a href="#amenities" className="hover:text-brass transition-colors">Amenities</a>
          <a href="#membership" className="hover:text-brass transition-colors">Membership</a>
          <a href="#concierge" className="hover:text-brass transition-colors">Concierge</a>
          <a href="#contact" className="hover:text-brass transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors font-semibold">
            <LucideUser size={20} className="text-white" />
          </button>
          <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors font-semibold">
            <LucideMenu size={20} className="text-white" />
          </button>
          <a href="/apply" className="hidden md:block bg-brass text-basalt px-6 py-2 rounded-full text-sm font-bold hover:bg-white transition-all">
            Join the Club
          </a>
        </div>
      </div>
    </nav>
  );
}
