"use client";

import React from "react";
import { LucideMenu, LucideUser } from "lucide-react";
import Link from "next/link";

export default function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-full border-white/5">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brass rounded-lg flex items-center justify-center text-basalt font-serif font-bold">
              VB
            </div>
            <span className="font-serif text-lg font-bold tracking-tight text-white uppercase italic">
              Vita <span className="text-brass">Bella</span>
            </span>
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.2em] text-white/50">
          <a href="#about" className="hover:text-brass transition-colors">About Us</a>
          <a href="#services" className="hover:text-brass transition-colors">Services</a>
          <a href="#gallery" className="hover:text-brass transition-colors">Gallery</a>
          <a href="#membership" className="hover:text-brass transition-colors">Membership</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors font-semibold group">
            <LucideUser size={20} className="text-white/60 group-hover:text-brass transition-colors" />
          </button>
          <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors font-semibold">
            <LucideMenu size={20} className="text-white" />
          </button>
          <a href="/apply" className="hidden md:block bg-brass text-basalt px-6 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-white transition-all shadow-xl shadow-brass/20">
            Join the Club
          </a>
        </div>
      </div>
    </nav>
  );
}
