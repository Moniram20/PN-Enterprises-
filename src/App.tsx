import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HomeView from "./components/HomeView";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ProjectsSection from "./components/ProjectsSection";
import GallerySection from "./components/GallerySection";
import ClientsSection from "./components/ClientsSection";
import CareersSection from "./components/CareersSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

import { Phone, CheckCircle2, Send, ShieldCheck, Factory, Layers, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [showQuoteModal, setShowQuoteModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [backToTopVisible, setBackToTopVisible] = useState<boolean>(false);

  // Quote state fields
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientSector, setClientSector] = useState("Bridges");
  const [clientBudget, setClientBudget] = useState("$10M - $50M USD");
  const [clientSpecs, setClientSpecs] = useState("");
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);

  // Initial loader fade out
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Back to top scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setBackToTopVisible(true);
      } else {
        setBackToTopVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Submit quote estimator
  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;
    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setShowQuoteModal(false);
      setClientName("");
      setClientEmail("");
      setClientSpecs("");
    }, 4000);
  };

  // Launch direct WhatsApp helper safely
  const handleWhatsAppClick = () => {
    const text = encodeURIComponent("Hello PN Enterprises private limited, I am inquiring about active infrastructure bids/consultations.");
    window.open(`https://wa.me/919380644038?text=${text}`, "_blank");
  };

  // Breadcrumb / Banner Header specifications for child views
  const getBannerSpecs = (tab: string) => {
    switch (tab) {
      case "about":
        return { label: "Corporate Legacy", title: "About Our Corporation", subheading: "More than two decades of civil concrete vertical integrations.", image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=85" };
      case "services":
        return { label: "Sectors & Specifications", title: "Specialized Civil Services", subheading: "Precast casting, heavy launching, and unreinforced concrete paving.", image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85" };
      case "projects":
        return { label: "National Portfolios", title: "Major Public Deliveries", subheading: "Exploring segmental elevated corridors and access-controlled freeways.", image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85" };
      case "gallery":
        return { label: "Visual archives", title: "Media & Field Snapshots", subheading: "Real drone recordings and snapped worker safety routines.", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85" };
      case "clients":
        return { label: "Strategic Alliances", title: "Government Clients list", subheading: "Class-A Tier-1 direct vendor metrics on public transit tappings.", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85" };
      case "careers":
        return { label: "Human Capital", title: "Work With PNE Board", subheading: "Military-grade Safety, standard allowances, and rapid promotions.", image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=85" };
      case "contact":
        return { label: "Engineering Contact Deck", title: "Initiate Quotations Request", subheading: "Submit blueprints to our Estimating Unit for secure bid collation.", image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=85" };
      default:
        return { label: "", title: "", subheading: "", image: "" };
    }
  };

  const banner = getBannerSpecs(activeTab);

  return (
    <div className="min-h-screen bg-brand-blue text-white flex flex-col justify-between selection:bg-brand-orange selection:text-white">
      
      {/* INITIAL HIGH TECH INDUSTRIAL LAUNCHER LOADER */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 bg-brand-blue z-[9999] flex flex-col items-center justify-center text-white"
          >
            <div className="space-y-6 text-center max-w-sm px-6">
              {/* Rotating high tech circle logo */}
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-brand-orange/20" />
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-4 border-transparent border-t-brand-orange" 
                />
                <div className="absolute inset-2 flex items-center justify-center overflow-hidden rounded-full bg-black shadow-inner">
                  <img 
                    src="/src/assets/images/company_logo_paint_1779606622675.png" 
                    alt="PN Logo" 
                    className="w-full h-full object-cover scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div>
                <h2 className="font-extrabold text-lg tracking-wider family-display text-center">PN ENTERPRISES PRIVATE LIMITED</h2>
                <div className="flex items-center justify-center space-x-1.5 mt-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest leading-none">
                    COLLATING CONCRETE SYSTEM DATA // OK
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE NAVBAR HEADER */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onRequestQuote={() => setShowQuoteModal(true)} 
      />

      {/* RENDER VIEW BLOCKS */}
      <main className="flex-grow pt-[75px] lg:pt-[85px]">
        {activeTab === "home" ? (
          <>
            {/* HERO HOME CONTAINER */}
            <Hero onNavigate={setActiveTab} />
            {/* HOME VIEW CONTROLLER */}
            <HomeView 
              setActiveTab={setActiveTab} 
              onRequestQuote={() => setShowQuoteModal(true)} 
            />
          </>
        ) : (
          /* ALL SUB-PAGES WRAPPED WITH PREMIUM METALLIC HEADER BANNER */
          <div>
            <div className="relative py-24 bg-brand-blue overflow-hidden border-b-4 border-brand-orange">
              <div className="absolute inset-0">
                <div 
                  className="w-full h-full bg-cover bg-center opacity-25 filter grayscale contrast-125 scale-105"
                  style={{ backgroundImage: `url('${banner.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-blue via-brand-blue/70 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/20 to-black" />
              </div>

              {/* Banner visual telemetry coordinates details */}
              <div className="absolute bottom-6 right-8 text-white/5 font-mono text-[10px] select-none hidden md:block">
                SYS_LOC: COR_ST_V_WB // BIDS_ACTIVE_METRIC_ON
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/30 px-3 py-1 rounded-sm w-max mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  <span className="text-brand-orange font-mono text-[10px] uppercase font-bold tracking-widest">{banner.label}</span>
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display text-white tracking-tight leading-none uppercase">
                  {banner.title}
                </h1>
                <p className="text-sm text-gray-300 mt-3 max-w-xl border-l-[3px] border-brand-blue-accent pl-4 font-light leading-relaxed">
                  {banner.subheading}
                </p>
              </div>
            </div>

            {/* SEGMENT CONDITIONAL RENDERERS */}
            {activeTab === "about" && <AboutSection />}
            {activeTab === "services" && <ServicesSection />}
            {activeTab === "projects" && <ProjectsSection />}
            {activeTab === "gallery" && <GallerySection />}
            {activeTab === "clients" && <ClientsSection />}
            {activeTab === "careers" && <CareersSection />}
            {activeTab === "contact" && <ContactSection />}
          </div>
        )}
      </main>

      {/* CORE FOOTER SECTION */}
      <Footer 
        setActiveTab={setActiveTab} 
        onNewsletterSubmit={(email) => alert(`Email coordinate logged: "${email}". You will receive tender releases instantly.`)} 
      />

      {/* FLOATING ACTION UTILITIES CHANNELS */}
      
      {/* 1. Emergency direct WhatsApp connection in bottom-right corner */}
      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 left-6 z-40 bg-[#25D366] hover:bg-[#128C7E] text-white p-3.5 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95 cursor-pointer border border-[#25D366]/20"
        title="Connect direct WhatsApp engineering line"
        aria-label="Connect direct WhatsApp engineering line"
      >
        <svg className="w-6 h-6 fill-white" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-2.32 0-4.57 1.005-6.14 2.763-1.66 1.854-2.58 4.382-2.58 7.114 0 2.213.62 4.162 1.7 5.753l-1.12 4.103 4.2-.1c1.55.854 3.01 1.353 4.6 1.353 2.12 0 4.17-.6 5.86-1.7 2.05-1.353 3.34-3.482 3.34-5.853.011-4.721-4.14-8.433-9.86-8.433zm6.3 11.253c-.27.382-.9.7-1.37.75-.41.05-.93.05-1.52-.16-.4-.15-.99-.35-2.22-.854-1.25-.5-2.2-1.25-2.85-1.954-.15-.15-.27-.25-.37-.35-.74-.954-1.27-2.005-1.27-3.01 0-1.15.54-1.75.87-2.1.25-.25.56-.35.8-.35.15 0 .3.05.41.05.15 0 .3.05.45.1.21.05.41.15.51.35.15.35.53 1.353.58 1.455.05.15.05.3-.05.45-.07.1-.15.2-.24.3-.09.1-.18.2-.27.3-.1.1-.21.25-.1.45.2.35.56.7 1.05 1.15.44.4 1 1.15 1.55 1.4.15.05.3.05.41 0 .15-.1.35-.35.45-.5.15-.2.27-.35.41-.35.1 0 .2.05.29.1.1.05.62.3.82.4.21.1.35.15.41.25.07.2-.1.954-.38 1.353z" />
        </svg>
      </button>

      {/* 2. Floating dynamic Back-to-Top trigger */}
      <AnimatePresence>
        {backToTopVisible && (
          <motion.button
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-6 right-6 z-40 bg-brand-orange hover:bg-brand-orange-hover text-white p-3.5 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 cursor-pointer"
            title="Scroll back to top ceiling"
            aria-label="Scroll back to top ceiling"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* GLOBAL TENDER ESTIMATION ESTIMATOR MODAL POPUP SHEET */}
      <AnimatePresence>
        {showQuoteModal && (
          <div className="fixed inset-0 bg-black/85 z-55 overflow-y-auto flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 25 }}
              className="bg-white rounded-xs max-w-lg w-full text-brand-blue shadow-2xl relative overflow-hidden"
            >
              {/* Header block with diagonal caution yellow warnings */}
              <div className="bg-brand-blue text-white p-6 relative">
                {/* Yellow structural strip */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-brand-orange to-brand-blue-accent" />
                
                <span className="text-brand-orange font-mono text-[10px] uppercase font-bold tracking-widest">// Commercial Estimations Sheet</span>
                <h3 className="text-xl font-black font-display tracking-tight text-white uppercase mt-1">PN Tender Bid Estimator</h3>
                <p className="text-xs text-gray-300 mt-1 leading-relaxed font-light">
                  Submit basic dimensions, geological sectors, and estimated budget indices. Secure TLS server telemetry logs are calibrated.
                </p>

                <button
                  onClick={() => {
                    setShowQuoteModal(false);
                    setQuoteSubmitted(false);
                  }}
                  className="absolute top-4 right-4 text-white hover:text-brand-orange text-lg font-mono font-bold w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer"
                >
                  ×
                </button>
              </div>

              {/* Inputs states */}
              <div className="p-6 sm:p-8">
                {quoteSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-brand-orange/15 border border-brand-orange/45 p-6 rounded-sm text-center text-brand-orange flex flex-col justify-center items-center"
                  >
                    <CheckCircle2 className="w-12 h-12 mb-3.5 animate-bounce" />
                    <h4 className="font-extrabold uppercase font-mono text-xs tracking-wider">Tender Catalog Queued</h4>
                    <p className="text-xs text-gray-600 leading-relaxed mt-3">
                      High score, {clientName}! Your infrastructure quote specifications has been dispatched into PNE Estimating Unit. A structural estimator will follow up with complete pricing matrices on your provided corporate email ({clientEmail}) within 12 standard business hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Authority / Corporate Name *</label>
                        <input 
                          type="text" 
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          className="w-full bg-brand-gray/80 border border-gray-205 py-2 px-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white text-brand-blue"
                          placeholder="e.g. state road board"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5 font-bold">Contact Email *</label>
                        <input 
                          type="email" 
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          className="w-full bg-brand-gray/80 border border-gray-205 py-2 px-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white text-brand-blue"
                          placeholder="bids@authority.in"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Project Sector Category *</label>
                        <select
                          value={clientSector}
                          onChange={(e) => setClientSector(e.target.value)}
                          className="w-full bg-brand-gray/80 border border-gray-205 py-2 px-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white text-brand-blue font-mono font-medium"
                        >
                          <option value="Bridges">Bridge & Flyover casting</option>
                          <option value="Highways">Highway Slipform paving</option>
                          <option value="Airports">Runway aprons upgrade</option>
                          <option value="Industrial">Modular Worker camps</option>
                          <option value="Girders">Precast Girders castings</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Approx Projected Budget *</label>
                        <select
                          value={clientBudget}
                          onChange={(e) => setClientBudget(e.target.value)}
                          className="w-full bg-brand-gray/80 border border-gray-205 py-2 px-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white text-brand-blue font-mono font-medium"
                        >
                          <option value="Under $10M">// Under $10 Million USD</option>
                          <option value="$10M - $50M">// $10M - $50 Million USD</option>
                          <option value="$50M - $200M">// $50M - $200 Million USD</option>
                          <option value="Exceeds $200M">// Unlimited Tenders bid scale</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Specifications Blueprint (Soil, Alignments, Miles) *</label>
                      <textarea
                        rows={3}
                        required
                        value={clientSpecs}
                        onChange={(e) => setClientSpecs(e.target.value)}
                        className="w-full bg-brand-gray/80 border border-gray-205 py-2 px-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white text-brand-blue resize-none"
                        placeholder="Detail terrain soil attributes, structural elevation levels, and concrete grading parameters (e.g., M75 formulation, segmental precast yards required)"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3 px-4 text-xs font-mono font-bold uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2 mt-4 cursor-pointer"
                    >
                      <span>Lock & Log Estimation Request</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>

              {/* Modal footer block */}
              <div className="bg-brand-gray border-t border-gray-200 p-4 flex justify-end">
                <button
                  onClick={() => {
                    setShowQuoteModal(false);
                    setQuoteSubmitted(false);
                  }}
                  className="bg-brand-blue hover:bg-brand-blue-light text-white px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer"
                >
                  Close Estimation Dialog
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
