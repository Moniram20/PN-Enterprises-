import React from "react";
import { ArrowRight, ChevronDown, Award, Users, ShieldCheck, Milestone } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  onNavigate: (tab: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-blue">
      {/* Background Graphic Zoom Container */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15, opacity: 0.2 }}
          animate={{ scale: 1.0, opacity: 0.45 }}
          transition={{ duration: 3.5, ease: "easeOut" }}
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=90')`
          }}
        />
        {/* Subtle radial and linear overlays for corporate drama */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/20 via-transparent to-brand-blue" />
        
        {/* Industry Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25" />
      </div>

      {/* Floating high-tech ambient coordinates */}
      <div className="absolute top-24 left-8 text-white/5 text-xs font-mono select-none hidden lg:block tracking-widest leading-6">
        PRECAST YARDS: INTACT / STEAM OK<br />
        GPS: +25.5941, +85.1376<br />
        SYSTEM ACTIVE // PN_CORP_MAIN
      </div>

      <div className="absolute bottom-24 right-8 text-white/5 text-xs font-mono select-none hidden lg:block tracking-widest text-right leading-6">
        BRIDGE ANCHORAGE: PRESTRS ON<br />
        STRUCTURAL SAFETY FACTOR: 1.45<br />
        GIRDER LAUNCHER ACT: #GC-4
      </div>

      {/* Hero Core Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-left pt-12">
        <div className="max-w-3xl">
          {/* Tagline */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/30 px-3.5 py-1.5 rounded-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-semibold">
              National Class-A EPC Contractor
            </span>
          </motion.div>

          {/* Master Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight font-display"
          >
            Building The Future <br />
            Of <span className="text-brand-orange relativeAfter">Infrastructure</span>.
          </motion.h1>

          {/* Supporting Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-6 text-lg sm:text-xl text-gray-300 font-light leading-relaxed max-w-2xl border-l-2 border-brand-blue-accent pl-4 sm:pl-6"
          >
            Heavy civil engineering specialists delivering complex bridges, multi-lane highways, national airports, highline precast girders, and sustainable industrial solutions.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <button
              onClick={() => onNavigate("projects")}
              className="bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 rounded-sm font-bold uppercase text-sm tracking-wider flex items-center justify-center space-x-3 shadow-xl hover:shadow-brand-orange/20 transition-all cursor-pointer transform hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate("contact")}
              className="border-2 border-white/80 hover:bg-white hover:text-brand-blue text-white px-8 py-4 rounded-sm font-bold uppercase text-sm tracking-wider transition-all cursor-pointer text-center"
            >
              Contact Engineering Team
            </button>
          </motion.div>
        </div>
      </div>

      {/* Floating Animated Mouse Scrolling Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10">
        <span className="text-gray-400 font-mono text-[10px] uppercase tracking-widest mb-1.5 hidden sm:block">Scroll Down</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-5 h-8 border-2 border-gray-400 rounded-full flex justify-center p-1.5 cursor-pointer"
          onClick={() => {
            const nextSec = document.getElementById("stats-section");
            if (nextSec) nextSec.scrollIntoView({ behavior: "smooth" });
          }}
        >
          <div className="w-1 h-2 bg-brand-orange rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
