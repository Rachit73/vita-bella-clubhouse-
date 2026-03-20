"use client";

import React, { useState, useRef, useEffect } from "react";
import { LucideMessageCircle, LucideSend, LucideX, LucideSparkles, LucidePhone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const KNOWLEDGE_BASE = {
  owner: {
    name: "Vineet T.",
    contact: "+91 9022143210",
    role: "Founding Partner",
  },
  location: {
    address: "Plot 42, Nashik-Igatpuri Highway, Sahyadri Foothills, Maharashtra 422403",
    coordinates: "19.6967° N, 73.5511° E",
    googleMaps: "https://goo.gl/maps/example",
  },
  whatsapp: "https://wa.me/919022143210?text=Namaste%20Aarya!%20I%20would%20like%20to%20inquire%20about%20Vita%20Bella%20membership.",
  services: [
    { name: "Private Banquets", desc: "Grand celebrations for weddings and corporate retreats up to 500 guests." },
    { name: "Sahyadri Heritage Tours", desc: "Guided luxury treks to Kalsubai and Bhandardara mists." },
    { name: "The Basalt Spa", desc: "Full-service wellness sanctuary featuring volcanic stone therapy." },
    { name: "Monsoon Infinity Pool", desc: "Sahyadri's only temperature-controlled volcanic water pool." },
    { name: "Vineyard Bistro", desc: "Mediterranean-Maharashtrian fusion dining with curated estate wines." },
    { name: "24/7 Concierge", desc: "Personalized assistance for travel, dining, and event planning." },
  ],
  membership: {
    tiers: ["Gold", "Platinum", "Elite (Black Edition)"],
    status: "By Invitation Only",
  }
};

function getAaryaResponse(input: string) {
  const query = input.toLowerCase();
  
  if (query.includes("owner") || query.includes("who is vineet") || query.includes("boss")) {
    return `Our Founding Partner is **${KNOWLEDGE_BASE.owner.name}**. You can reach his office directly at **${KNOWLEDGE_BASE.owner.contact}**.`;
  }
  
  if (query.includes("location") || query.includes("where") || query.includes("address") || query.includes("reach")) {
    return `Vita Bella is nestled at **${KNOWLEDGE_BASE.location.address}**. It's a scenic 2-hour drive from Mumbai or Pune.`;
  }
  
  if (query.includes("whatsapp") || query.includes("message") || query.includes("chat")) {
    return `You can start an immediate conversation via WhatsApp here: [Click to Chat](${KNOWLEDGE_BASE.whatsapp}). We usually respond within minutes!`;
  }
  
  if (query.includes("service") || query.includes("what do you") || query.includes("offer") || query.includes("facilities")) {
    const list = KNOWLEDGE_BASE.services.map(s => `• **${s.name}**: ${s.desc}`).join("\n");
    return `We offer a suite of elite services designed for the connoisseur:\n\n${list}`;
  }
  
  if (query.includes("membership") || query.includes("join") || query.includes("apply") || query.includes("price")) {
    return `Membership is **${KNOWLEDGE_BASE.membership.status}**. We offer ${KNOWLEDGE_BASE.membership.tiers.length} tiers: ${KNOWLEDGE_BASE.membership.tiers.join(", ")}. Would you like to join the waitlist?`;
  }
  
  if (query.includes("hello") || query.includes("hi") || query.includes("namaste")) {
    return "Namaste! I am Aarya. I can provide details on our location, membership, premium services, or connect you with Mr. Vineet via WhatsApp. How may I assist your experience today?";
  }

  return "I'm trained specifically on Vita Bella's heritage and services. Could you ask about our location, services, membership details, or contact info?";
}

export default function AaryaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Namaste! I am Aarya, your Vita Bella Concierge. How can I assist you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = { role: "user", text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // AI logic simulation - instant response for no lag
    setTimeout(() => {
      const reply = getAaryaResponse(input);
      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
      setIsTyping(false);
    }, 400); // Super fast "thinking" delay
  };

  return (
    <div className="fixed bottom-8 right-8 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.9, y: 30, filter: "blur(10px)" }}
            className="w-[90vw] md:w-96 h-[550px] glass rounded-[2.5rem] overflow-hidden mb-6 shadow-2xl flex flex-col border-white/10"
          >
            {/* Header */}
            <div className="bg-emerald p-8 text-white relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12 blur-2xl" />
              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                    <LucideSparkles size={24} className="text-brass" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl tracking-tight">Aarya</h3>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-brass rounded-full animate-pulse" />
                      <p className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-70">AI Concierge</p>
                    </div>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors">
                  <LucideX size={20} />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-background/40 backdrop-blur-xl">
              {messages.map((m, i) => (
                <motion.div 
                  initial={{ opacity: 0, x: m.role === "user" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i} 
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] p-5 rounded-3xl text-[14px] leading-relaxed ${
                    m.role === "user" 
                      ? "bg-brass text-basalt rounded-tr-none shadow-lg font-bold" 
                      : "bg-white/10 text-white shadow-sm rounded-tl-none font-medium border border-white/10"
                  }`}>
                    {/* Render basic markdown-like bolding */}
                    {m.text.split("\n").map((line, idx) => (
                      <p key={idx} className={idx > 0 ? "mt-2" : ""}>
                         {line.split("**").map((part, pIdx) => (
                           pIdx % 2 === 1 ? <strong key={pIdx} className="text-brass underline decoration-brass/30 underline-offset-4">{part}</strong> : part
                         ))}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 p-4 rounded-3xl rounded-tl-none flex gap-1">
                    <span className="w-1.5 h-1.5 bg-white/20 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-white/20 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-white/20 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-6 bg-white/5 border-t border-white/10 flex gap-3 items-center">
              <div className="flex-1 relative">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask Aarya..."
                  className="w-full bg-white/5 border border-white/10 text-white rounded-2xl px-5 py-4 text-sm focus:ring-2 focus:ring-brass/30 outline-none placeholder:text-white/20"
                />
              </div>
              <button onClick={handleSend} className="bg-brass text-basalt w-12 h-12 rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl shadow-brass/20">
                <LucideSend size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <div className="flex flex-col gap-4 items-end">
        <motion.a
          href={KNOWLEDGE_BASE.whatsapp}
          target="_blank"
          whileHover={{ scale: 1.1 }}
          className="bg-emerald p-4 rounded-2xl text-white shadow-xl flex items-center gap-3 font-bold text-xs uppercase tracking-widest border border-white/10"
        >
          <LucidePhone size={18} />
          <span className="hidden md:inline">WhatsApp Concierge</span>
        </motion.a>
        
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-2xl transition-all duration-500 relative group overflow-hidden ${
            isOpen ? "bg-white/10 border border-white/10 rotate-90" : "bg-brass text-basalt hover:scale-105 active:scale-95"
          }`}
        >
          {isOpen ? <LucideX size={32} /> : <LucideMessageCircle size={36} />}
          {!isOpen && (
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform skew-x-12 duration-500" />
          )}
        </button>
      </div>
    </div>
  );
}
