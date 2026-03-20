"use client";

import React, { useState } from "react";
import Nav from "@/components/Nav";
import { motion } from "framer-motion";
import { LucideChevronLeft, LucideCheckCircle2, LucideLoader2 } from "lucide-react";
import Link from "next/link";

export default function ApplyPage() {
  const [isPending, setIsPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      location: formData.get("location"),
      _subject: "Vita Bella Membership Inquiry",
      _template: "table"
    };

    try {
      // Direct AJAX call to FormSubmit.co
      const response = await fetch("https://formsubmit.co/ajax/vt902214@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();
      
      if (result.success === "true" || result.success === true) {
        setSuccess(true);
      } else {
        throw new Error(result.message || "Submission failed. Please check your email inbox to activate FormSubmit.");
      }
    } catch (err: any) {
      console.error("Submission error:", err);
      // Fallback: If AJAX fails, suggest the user checks their activation email
      setError("Unable to send. Please check your email (vt902214@gmail.com) for a 'Confirm Subscription' mail from FormSubmit.");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-white font-sans overflow-hidden">
      <Nav />
      <main className="pt-32 pb-20 px-6 max-w-3xl mx-auto relative z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-white/40 hover:text-brass transition-colors mb-12 group">
          <LucideChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Back to Home</span>
        </Link>

        {success ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass p-12 rounded-[3rem] text-center border-brass/20"
          >
            <div className="w-20 h-20 bg-brass/20 rounded-full flex items-center justify-center mx-auto mb-8 text-brass">
              <LucideCheckCircle2 size={48} />
            </div>
            <h1 className="text-4xl font-serif mb-6">Inquiry Received</h1>
            <p className="text-white/60 text-lg mb-10">
              Your application has been sent! **IMPORTANT:** Check your email (`vt902214@gmail.com`) for a confirmation link. You must click it once to start receiving leads.
            </p>
            <Link href="/" className="bg-brass text-basalt px-10 py-4 rounded-full font-bold hover:bg-white transition-all">
              Return Home
            </Link>
          </motion.div>
        ) : (
          <div className="reveal-text">
            <h1 className="text-5xl md:text-6xl font-serif mb-4">Request <span className="text-brass font-bold">Privilege</span></h1>
            <p className="text-white/40 mb-12 text-lg">
              Membership at Vita Bella is by invitation only. Join the waitlist below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 font-bold ml-4">Full Name</label>
                  <input name="name" required placeholder="Enter your name" className="w-full glass bg-white/5 border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brass/20 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-white/40 font-bold ml-4">Email Address</label>
                  <input name="email" type="email" required placeholder="name@example.com" className="w-full glass bg-white/5 border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brass/20 text-white" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold ml-4">Contact Number</label>
                <input name="phone" required placeholder="+91 0000 0000 00" className="w-full glass bg-white/5 border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brass/20 text-white" />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/40 font-bold ml-4">Current Residence</label>
                <textarea name="location" required rows={3} placeholder="Where do you live?" className="w-full glass bg-white/5 border-white/10 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-brass/20 text-white resize-none" />
              </div>

              {error && (
                <div className="p-4 bg-terracotta/10 border border-terracotta/20 rounded-2xl text-terracotta text-sm">
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isPending}
                className="w-full bg-brass text-basalt py-6 rounded-3xl font-bold text-xl hover:bg-white transition-all shadow-2xl flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {isPending ? <><LucideLoader2 className="animate-spin" /> Submitting...</> : "Submit Application"}
              </button>
            </form>
          </div>
        )}
      </main>
      <div className="mist-overlay" />
    </div>
  );
}
