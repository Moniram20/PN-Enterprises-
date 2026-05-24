import React, { useState, useEffect } from "react";
import { SERVICES, PROJECTS, MACHINERY, TESTIMONIALS, CLIENTS } from "../data";
import ServiceIcon from "./ServiceIcon";
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Heart, Award, Star, Quote, ChevronLeft, ChevronRight as ChevronRightIcon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  onRequestQuote: () => void;
}

export default function HomeView({ setActiveTab, onRequestQuote }: HomeViewProps) {
  const [activeProjFilter, setActiveProjFilter] = useState<"Bridges" | "Roads" | "Airports" | "Industrial">("Bridges");
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  // Auto scroll testimonials cycle
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Filter projects preview by active tab
  const previewProjects = PROJECTS.filter(p => p.category === activeProjFilter).slice(0, 3);

  // Safe tab change helper
  const navigateTo = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Why choose us stats / boxes
  const whyChooseUsData = [
    { title: "Experienced Engineers", desc: "Our structural division consists of public transit veteran advisors and doctoral material scientists.", id: "engineers" },
    { title: "Modern Equipment", desc: "Equipped with automated continuous steam precast curing facilities and heavy segment launchers.", id: "equipment" },
    { title: "Quality Assurance", desc: "Strict dimensional monitoring metrics ensuring zero concrete crack matrices and ±2mm tolerances.", id: "quality" },
    { title: "Safety Standards", desc: "An unyielding military-grade HSE board completing over 12 million safe structural works-hours.", id: "safety" },
    { title: "Timely Delivery", desc: "Fast-track execution mechanisms that deliver complex alignments up to 6 months ahead of schedule.", id: "delivery" },
    { title: "Government Approved", desc: "Holds Tier-1 Class-A direct EPC credentials for unlimited federal transportation bids.", id: "approved" }
  ];

  return (
    <div className="bg-white text-brand-blue relative">
      
      {/* 1. STATISTICS SECTION */}
      <section id="stats-section" className="relative z-10 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-blue border border-brand-blue-light/75 grid grid-cols-2 lg:grid-cols-4 gap-8 p-8 sm:p-12 shadow-2xl text-white relative rounded-xs">
          
          {/* Subtle safety hazard yellow stripes design detail on background sides */}
          <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-b from-brand-orange to-brand-blue-accent" />
          
          <div className="text-center space-y-2 border-r border-brand-blue-light/40 last:border-0">
            <span className="text-brand-orange text-4xl sm:text-5xl font-black font-display tracking-tight block">20+</span>
            <span className="text-xs uppercase text-gray-300 font-mono tracking-widest block">Years Experience</span>
          </div>

          <div className="text-center space-y-2 border-r border-brand-blue-light/40 last:border-0">
            <span className="text-brand-orange text-4xl sm:text-5xl font-black font-display tracking-tight block">500+</span>
            <span className="text-xs uppercase text-gray-300 font-mono tracking-widest block">Expert Crew</span>
          </div>

          <div className="text-center space-y-2 border-r border-brand-blue-light/40 last:border-0">
            <span className="text-brand-orange text-4xl sm:text-5xl font-black font-display tracking-tight block">120+</span>
            <span className="text-xs uppercase text-gray-300 font-mono tracking-widest block">EPC Deliveries</span>
          </div>

          <div className="text-center space-y-2 last:border-0">
            <span className="text-brand-orange text-4xl sm:text-5xl font-black font-display tracking-tight block">50+</span>
            <span className="text-xs uppercase text-gray-300 font-mono tracking-widest block">Tier-1 Clients</span>
          </div>

        </div>
      </section>

      {/* 2. ABOUT COMPANY SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left panel visuals */}
          <div className="relative">
            <div className="aspect-square relative rounded-xs overflow-hidden group shadow-2xl border-b-8 border-brand-blue-accent">
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80" 
                alt="Infrastructure pier casing columns" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-transparent opacity-60" />
            </div>
            
            {/* Superimposed certification badge */}
            <div className="absolute -top-6 -right-6 bg-white border border-gray-200 p-5 rounded-xs shadow-2xl max-w-xs flex items-center space-x-3">
              <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-brand-blue uppercase font-sans">Public Tier-1 Class-A</h4>
                <p className="text-[10px] text-gray-400 font-mono leading-none mt-1">Direct Procurement Board</p>
              </div>
            </div>
          </div>

          {/* Right panel text story */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
              <span className="text-brand-orange uppercase tracking-widest font-mono text-xs font-bold">About PN Enterprises</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue tracking-tight font-display">
              Executing Complex Civil Blueprints Seamlessly
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed">
              For over twenty years, PN Enterprises has specialized in high-integrity transportation links, monumental bridge systems, and and pre-cast structures. We maintain our own pre-stressing yards, steam curing tunnels, and heavy launches to control every millimetric shift.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-gray-600 font-medium">Bespoke prestressed steam-curing girder fabrication yards.</span>
              </div>
              <div className="flex items-start space-x-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-gray-600 font-medium">Spotless safety index with over 12 million injury-free hours of heavy lifting.</span>
              </div>
              <div className="flex items-start space-x-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span className="text-gray-600 font-medium">Access-controlled eight-paved lanes highways & run-aprons installations.</span>
              </div>
            </div>

            <div className="pt-4 flex items-center space-x-4">
              <button
                onClick={() => navigateTo("about")}
                className="bg-brand-blue hover:bg-brand-blue-light text-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider rounded-sm flex items-center space-x-2 cursor-pointer shadow-md"
              >
                <span>Read Full Story</span>
                <ArrowRight className="w-4 h-4 text-brand-orange" />
              </button>
              
              <button
                onClick={() => navigateTo("contact")}
                className="text-brand-orange font-bold hover:text-brand-orange-hover text-xs uppercase tracking-wide cursor-pointer flex items-center space-x-1"
              >
                <span>Schedule Consultation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3. SERVICES PREVIEW SECTION */}
      <section className="py-24 bg-brand-gray/60 border-t border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">What We Design & Build</span>
            <h2 className="text-3xl font-extrabold text-brand-blue tracking-tight mt-2 font-display uppercase">Specialized Engineering Sectors</h2>
            <p className="text-sm text-gray-400 mt-2">Integrating pre-casting, deep foundations, and heavy logistics to clear complex geological challenges.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <div 
                key={service.id}
                className="bg-white border border-gray-200/80 p-6 rounded-xs shadow-xs hover:shadow-lg transition-all group hover:border-brand-orange flex flex-col justify-between h-[300px]"
              >
                <div>
                  <div className="bg-brand-orange/10 text-brand-orange p-3 rounded-sm w-12 h-12 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all">
                    <ServiceIcon name={service.icon} className="w-6 h-6" />
                  </div>
                  <h3 className="mt-6 text-lg font-bold text-brand-blue group-hover:text-brand-orange transition-colors family-display uppercase">{service.title}</h3>
                  <p className="mt-2 text-xs text-gray-500 leading-relaxed line-clamp-3">{service.description}</p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-end">
                  <button
                    onClick={() => navigateTo("services")}
                    className="text-xs text-brand-orange group-hover:text-brand-blue font-bold uppercase tracking-wider inline-flex items-center space-x-1 cursor-pointer"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US DIVISION */}
      <section className="py-24 bg-brand-blue text-white relative overflow-hidden">
        {/* Subtle grid on background */}
        <div className="absolute inset-0 bg-[radial-gradient(#1E3E62_1px,transparent_1px)] bg-[size:24px_24px] opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Uncompromising Quality</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-2 font-display uppercase text-white">Why Public Estimators Select PNE Corp</h2>
            <p className="text-sm text-gray-400 mt-2">Engineered to secure national networks from structural defaults, soil shear, and material delays.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsData.map((box, idx) => (
              <div 
                key={idx} 
                className="bg-brand-blue-dark/50 border border-brand-blue-light/50 p-6 sm:p-8 rounded-sm hover:-translate-y-1 transition-all group hover:bg-brand-blue-light/30"
              >
                <div className="text-brand-orange bg-brand-orange/10 p-3 rounded-sm w-12 h-12 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all">
                  <ServiceIcon name={box.id} className="w-6 h-6" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-white group-hover:text-brand-orange transition-colors family-display">{box.title}</h3>
                <p className="mt-2 text-xs text-gray-300 leading-relaxed font-light">{box.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. FEATURED PROJECTS PREVIEW ROW */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Row title with active categories filter tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
              <span className="text-brand-orange uppercase tracking-widest font-mono text-xs font-bold font-bold">Elite Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue tracking-tight mt-1 font-display uppercase">Featured Civil Infrastructure</h2>
          </div>

          <div className="flex flex-wrap gap-1 border border-gray-200 p-1 bg-brand-gray">
            {(["Bridges", "Roads", "Airports", "Industrial"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveProjFilter(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                  activeProjFilter === cat 
                    ? "bg-brand-blue text-white shadow-xs" 
                    : "text-gray-500 hover:text-brand-blue"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic preview cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {previewProjects.map((proj) => (
            <div 
              key={proj.id}
              onClick={() => navigateTo("projects")}
              className="bg-white border border-gray-200/80 rounded-xs overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group hover:border-brand-orange"
            >
              <div className="h-52 overflow-hidden relative">
                <img 
                  src={proj.image} 
                  alt={proj.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-blue/90 text-white font-mono text-[9px] px-2.5 py-1 font-bold">
                  {proj.location}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-brand-orange uppercase font-mono tracking-wider block font-bold">{proj.category} Core</span>
                  <h3 className="font-bold text-base text-brand-blue font-display tracking-tight leading-tight uppercase mt-1.5 truncate">{proj.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mt-3 line-clamp-3">{proj.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs font-mono">
                  <div>
                    <span className="text-[8px] text-gray-400 block uppercase">Client Contract</span>
                    <span className="font-bold text-xs text-brand-blue">{proj.value}</span>
                  </div>
                  <span className="text-brand-orange font-bold flex items-center space-x-0.5 group-hover:underline">
                    <span>Inspect</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => navigateTo("projects")}
            className="inline-flex items-center space-x-2 border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white px-6 py-3 text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
          >
            <span>View Complete Portfolio ({PROJECTS.length} Projects)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </section>

      {/* 6. MACHINERY & HEAVY EQUIPMENT CAROUSEL */}
      <section className="py-24 bg-brand-blue text-white overflow-hidden border-t-8 border-brand-orange">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">PN Mobilization</span>
            <h2 className="text-3xl font-extrabold font-display tracking-tight mt-1 uppercase">Proprietary Machinery & Fleet</h2>
            <p className="text-sm text-gray-300 mt-2">Our physical machinery fleet guarantees continuous multi-ton hoisting and highway compaction with no subcontractor delays.</p>
          </div>

          {/* Horizontal custom scrolling card container */}
          <div className="flex space-x-6 overflow-x-auto pb-8 no-scrollbar touch-pan-x cursor-grab active:cursor-grabbing">
            {MACHINERY.map((mach) => (
              <div 
                key={mach.id}
                className="bg-brand-blue-dark/60 border border-brand-blue-light/50 w-80 shrink-0 p-5 shadow-xl flex flex-col justify-between"
              >
                <div className="h-44 overflow-hidden rounded-xs bg-black">
                  <img 
                    src={mach.image} 
                    alt={mach.name} 
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="mt-4 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-brand-orange uppercase font-mono tracking-widest font-bold">{mach.category}</span>
                    <span className="bg-brand-blue-light text-white font-mono text-[9px] px-2 py-0.5 rounded-sm">Active Unit x{mach.count}</span>
                  </div>
                  <h4 className="font-bold text-base mt-2 font-display uppercase tracking-wide truncate">{mach.name}</h4>
                  
                  <ul className="mt-3.5 space-y-1 text-[10px] text-gray-300 font-mono">
                    {mach.specifications.map((spec, i) => (
                      <li key={i} className="truncate">• {spec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center text-xs text-gray-400 font-mono mt-4 italic">
            * Drag / Swipe horizontally to explore full fleet specs. Total active assets exceed 100 units.
          </div>

        </div>
      </section>

      {/* 7. SAFETY & QUALITY ACCREDITATION SEGMENT */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
              <span className="text-brand-orange uppercase tracking-widest font-mono text-xs font-bold">Uncompromising HSE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue tracking-tight font-display">
              ISO Certified Safety Systems & Structural Audits
            </h2>

            <p className="text-gray-500 text-sm leading-relaxed">
              Our military-directed HSE board enforces absolute protective boundaries across active launching gantries and multi-ton cranes. We integrate continuous structural load telemetry directly into cast concrete girder blocks to check shear levels.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-brand-gray/50 p-4 border-l-4 border-brand-orange">
                <span className="font-bold text-sm block tracking-wide">ISO 9001:2015 Approved</span>
                <span className="text-xs text-gray-500 mt-1 block">Rigid system quality management across multi-span highway pavements.</span>
              </div>
              <div className="bg-brand-gray/50 p-4 border-l-4 border-brand-blue-accent">
                <span className="font-bold text-sm block tracking-wide">M80 Concrete Formula Curing</span>
                <span className="text-xs text-gray-500 mt-1 block">Laboratory-engineered steam concrete curing achieving maximum load compression.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-brand-blue text-white p-8 rounded-sm shadow-xl text-center border-t-8 border-brand-orange">
            <ShieldCheck className="w-12 h-12 text-brand-orange mx-auto mb-4 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-widest text-gray-300">Audited Safety Log</span>
            <h3 className="text-2xl font-black font-display text-white mt-1">12M+ Safe Hours</h3>
            <p className="text-xs text-gray-300 mt-2.5 leading-relaxed max-w-xs mx-auto">
              Completed across massive active freeway interchanges, bridge anchorages, and river segmental block movements with zero major worksite injuries.
            </p>
            <button
              onClick={() => navigateTo("careers")}
              className="mt-6 bg-brand-orange hover:bg-brand-orange-hover text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors inline-flex items-center space-x-1.5"
            >
              <span>Careers Safety Guidelines</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* 8. INFINITE CLIENT LOGO SLIDER */}
      <section className="py-12 bg-white border-b border-gray-200 select-none overflow-hidden h-28 relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
        
        {/* Continuous ticker track */}
        <div className="flex w-[200%] animate-infinite-scroll items-center h-full">
          {Array(3).fill(CLIENTS).flat().map((client, i) => (
            <div key={i} className="flex flex-col items-center shrink-0 w-48 text-center mx-6">
              <span className="font-black text-sm tracking-widest text-gray-400 font-display border border-gray-200 px-4 py-2 hover:border-brand-orange hover:text-brand-blue transition-colors rounded-xs uppercase">
                {client.logoText}
              </span>
              <span className="text-[8px] text-gray-400 uppercase mt-1 tracking-wider leading-none truncate max-w-[120px] font-mono">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 9. TESTIMONIALS SECTION */}
      <section className="py-24 bg-brand-gray/40 border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 text-center">
          
          <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Client Testimonials</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue tracking-tight mt-1 font-display uppercase">Client & Authority Appraisals</h2>
          
          <div className="mt-12 relative min-h-[220px] bg-white border border-gray-200/80 p-8 rounded-sm shadow-xs">
            <Quote className="w-10 h-10 text-brand-orange/20 absolute top-4 left-4" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonialIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Stars ratings */}
                <div className="flex justify-center space-x-1">
                  {Array(TESTIMONIALS[activeTestimonialIdx].rating).fill(0).map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 text-brand-orange fill-brand-orange" />
                  ))}
                </div>

                <blockquote className="text-base sm:text-lg italic text-gray-600 leading-relaxed max-w-2xl mx-auto font-light">
                  "{TESTIMONIALS[activeTestimonialIdx].feedback}"
                </blockquote>

                <div className="flex items-center justify-center space-x-3.5 pt-2">
                  <div className="w-11 h-11 rounded-full border border-brand-orange overflow-hidden">
                    <img 
                      src={TESTIMONIALS[activeTestimonialIdx].image} 
                      alt={TESTIMONIALS[activeTestimonialIdx].name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-left leading-tight">
                    <span className="font-bold text-sm text-brand-blue block font-sans">{TESTIMONIALS[activeTestimonialIdx].name}</span>
                    <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-0.5 block">{TESTIMONIALS[activeTestimonialIdx].designation}, {TESTIMONIALS[activeTestimonialIdx].company}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          <div className="flex justify-center space-x-2 mt-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonialIdx(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${activeTestimonialIdx === i ? "bg-brand-orange w-6" : "bg-gray-300"}`}
                aria-label={`Show testimonial ${i + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 10. GALLERY PREVIEW */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Project snapping</span>
        <h2 className="text-3xl font-extrabold text-brand-blue tracking-tight mt-1 font-display uppercase">Captured Operations</h2>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12 bg-white p-2">
          {[
            "https://images.unsplash.com/photo-1545558014-8687977e90a1?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1549429402-dd446960ae9a?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80",
            "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=400&q=80"
          ].map((url, idx) => (
            <div 
              key={idx}
              onClick={() => navigateTo("gallery")} 
              className="h-44 sm:h-64 overflow-hidden relative group cursor-pointer border border-gray-100"
            >
              <img 
                src={url} 
                alt="Construction Snap" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-blue/30 group-hover:opacity-0 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-[10px] text-brand-orange uppercase font-mono tracking-widest font-bold font-sans">Open Media Gallery →</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11. HEAVY ACTION CALL TO ACTION (CTA) BAR */}
      <section className="relative py-28 bg-brand-blue text-white overflow-hidden text-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80" 
            alt="CTA Banner" 
            className="w-full h-full object-cover opacity-15"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-brand-blue/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-6">
          <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold block">// Joint Ventures & Bids Invitation</span>
          <h2 className="text-4xl sm:text-5xl font-black font-display tracking-tight text-white uppercase">
            Let’s Build The Future Together
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-light max-w-2xl mx-auto">
            Ready to deploy specialized precast casting, heavy segment launching, and slipform paved lanes anywhere nationwide. Partner with a Class-A Tier-1 contractor today.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onRequestQuote}
              className="w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-hover text-white px-8 py-4 text-xs font-mono font-bold uppercase tracking-widest shadow-xl cursor-pointer"
            >
              Request Bid / Quotation Pack
            </button>
            <button
              onClick={() => navigateTo("contact")}
              className="w-full sm:w-auto border-2 border-white/60 hover:bg-white hover:text-brand-blue text-white px-8 py-3.5 text-xs font-mono font-bold uppercase tracking-widest cursor-pointer"
            >
              Contact Commercial Unit
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
