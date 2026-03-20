"use client";

import React, { useState } from "react";
import { LucideMessageCircle, LucideSend, LucideX, LucideSparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function AaryaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Namaste! I am Aarya, your Vita Bella Concierge. How can I assist you today?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMessages = [...messages, { role: "user", text: input }];
    setMessages(newMessages);
    setInput("");

    // Mock AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        text: "I've noted your request regarding '" + input + "'. Let me check the clubhouse availability for you..." 
      }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[200]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="w-80 md:w-96 h-[500px] glass rounded-3xl overflow-hidden mb-4 shadow-2xl flex flex-col border-emerald/20"
          >
            <div className="bg-emerald p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <LucideSparkles size={20} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg">Aarya</h3>
                  <p className="text-[10px] uppercase tracking-widest opacity-80">AI Concierge</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full">
                <LucideX size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-background/50">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${m.role === "user" ? "bg-brass text-basalt rounded-tr-none" : "bg-white/10 text-white shadow-sm rounded-tl-none font-medium border border-white/5"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-cream border-t border-white/5 flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask Aarya anything..."
                className="flex-1 bg-white/5 border border-white/10 text-white rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-brass/20 outline-none"
              />
              <button onClick={handleSend} className="bg-brass text-basalt p-2 rounded-full hover:bg-white transition-colors">
                <LucideSend size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-emerald rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform active:scale-95"
      >
        <LucideMessageCircle size={32} />
        {!isOpen && (
           <span className="absolute -top-1 -right-1 flex h-4 w-4">
             <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta opacity-75"></span>
             <span className="relative inline-flex rounded-full h-4 w-4 bg-terracotta"></span>
           </span>
        )}
      </button>
    </div>
  );
}
