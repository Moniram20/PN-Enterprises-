import React, { useState } from "react";
import { SERVICES, Service } from "../data";
import ServiceIcon from "./ServiceIcon";
import { ArrowRight, Send, CheckCircle, FileDown, ThumbsUp, ShieldAlert, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ServicesSection() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMsg, setInquiryMsg] = useState("");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [brochureDownloading, setBrochureDownloading] = useState(false);

  // Trigger inquiry dispatch locally
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail) return;
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setInquiryName("");
      setInquiryEmail("");
      setInquiryMsg("");
      // Safely close modal or handle completion
    }, 4000);
  };

  // Mock download prompt safely
  const handleDownloadBrochure = () => {
    setBrochureDownloading(true);
    setTimeout(() => {
      setBrochureDownloading(false);
      alert("PN Enterprises Corporate Capability Brochure (PDF) package assembled! Download complete.");
    }, 1500);
  };

  return (
    <section id="services-page" className="py-24 bg-brand-blue text-white relative">
      {/* Background visual graphics */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(30,62,98,0.3),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-orange to-brand-blue-accent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center space-x-2 mb-2">
              <span className="w-2 h-2 bg-brand-orange rounded-full" />
              <span className="text-brand-orange uppercase tracking-widest font-mono text-xs font-bold">Industrial Capability</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight font-display text-white">
              Sectors & Specialized Engineering Services
            </h2>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">
              Equipped with major steam-concrete casting plants, segment launchers, and heavy site graders, we execute massive transport lines under rigorous quality parameters.
            </p>
          </div>
          
          <div className="shrink-0">
            <button
              onClick={handleDownloadBrochure}
              className="inline-flex items-center space-x-2 bg-brand-blue-light hover:bg-brand-orange text-white border border-gray-700/60 hover:border-brand-orange px-6 py-3 font-semibold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-lg"
            >
              <FileDown className="w-4 h-4 text-brand-orange group-hover:text-white" />
              <span>{brochureDownloading ? "Assembling capabilities..." : "Download Capabilities Brochure"}</span>
            </button>
          </div>
        </div>

        {/* SERVICES CARDS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-brand-blue-dark/60 border border-brand-blue-light/50 h-[480px] flex flex-col justify-between relative overflow-hidden shadow-xl"
            >
              {/* Top Banner Cover Image */}
              <div className="h-44 w-full relative overflow-hidden shrink-0">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                  referrerPolicy="no-referrer"
                />
                
                {/* Solid core warning safety tone on corner */}
                <div className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 font-bold z-10 shadow-md">
                  PN_CAP_0{idx + 1}
                </div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark to-transparent" />
              </div>

              {/* Service content area */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="text-brand-orange bg-brand-orange/10 p-2.5 rounded-sm border border-brand-orange/20">
                      <ServiceIcon name={service.icon} className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold font-display text-white group-hover:text-brand-orange transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-300 text-xs lines-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-brand-blue-light/40 flex items-center justify-between">
                  {/* Floating tags */}
                  <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
                    100% Pre-Cast Safe
                  </span>
                  
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-brand-orange group-hover:text-white font-bold text-xs uppercase tracking-wider inline-flex items-center space-x-1 hover:underline cursor-pointer group/btn"
                  >
                    <span>Learn Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* DETAILED SERVICE ANALYSIS DRAWER / MODAL POPUP */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 bg-black/85 z-50 overflow-y-auto flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 35 }}
                className="bg-brand-blue border border-brand-blue-light max-w-4xl w-full text-white shadow-2xl relative overflow-hidden"
              >
                
                {/* Header Strip Image */}
                <div className="h-56 relative w-full overflow-hidden">
                  <img 
                    src={selectedService.image} 
                    alt={selectedService.title} 
                    className="w-full h-full object-cover opacity-35"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue to-transparent" />
                  
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      setInquirySubmitted(false);
                    }}
                    className="absolute top-4 right-4 w-9 h-9 bg-brand-blue border border-brand-blue-light text-white hover:text-brand-orange hover:border-brand-orange rounded-full flex items-center justify-center font-bold text-lg font-mono z-20 transition-all cursor-pointer"
                  >
                    ×
                  </button>

                  <div className="absolute bottom-6 left-6 z-10">
                    <span className="text-xs text-brand-orange uppercase font-mono tracking-widest font-bold">EPC Service Specs</span>
                    <h3 className="text-2xl sm:text-3xl font-black font-display text-white mt-1">{selectedService.title}</h3>
                  </div>
                </div>

                {/* Body details scroll container */}
                <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                  
                  {/* Specifications details */}
                  <div className="md:col-span-7 space-y-6">
                    <div>
                      <h4 className="text-xs text-gray-400 font-mono uppercase tracking-widest font-bold mb-2">Service Dossier</h4>
                      <p className="text-sm text-gray-200 leading-relaxed font-light">
                        {selectedService.longDescription}
                      </p>
                    </div>

                    {/* Features list */}
                    <div>
                      <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-bold mb-3">Key Technical Features</h4>
                      <ul className="space-y-2 text-xs text-gray-300">
                        {selectedService.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mt-1.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Benefits list */}
                    <div>
                      <h4 className="text-xs text-brand-blue-accent font-mono uppercase tracking-widest font-bold mb-3">Long-term Utility Benefits</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300">
                        {selectedService.benefits.map((ben, idx) => (
                          <li key={idx} className="flex items-start space-x-1.5">
                            <ThumbsUp className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Associated project references */}
                    <div className="bg-brand-blue-dark/50 border border-brand-blue-light/50 p-4">
                      <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Active Field Examples</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedService.projects.map((proj, idx) => (
                          <span key={idx} className="bg-brand-blue-light border border-gray-700/50 text-white font-mono text-[10px] px-2.5 py-1">
                            {proj}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Built-in service quick Inquiry form */}
                  <div className="md:col-span-5 bg-brand-blue-dark border border-brand-blue-light/60 p-5 rounded-xs">
                    <h4 className="text-sm font-bold text-white tracking-wide uppercase family-display mb-1">Direct Service Inquiry</h4>
                    <span className="text-[10px] text-gray-400 font-mono block mb-4">Connect with our specialized estimators:</span>

                    {inquirySubmitted ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-brand-orange/15 border border-brand-orange/50 p-4 text-center rounded-sm text-brand-orange h-full flex flex-col justify-center items-center"
                      >
                        <CheckCircle className="w-10 h-10 mb-2 text-brand-orange animate-bounce" />
                        <h5 className="font-bold font-mono uppercase text-xs">Request Queued</h5>
                        <p className="text-[10px] text-gray-300 mt-2 leading-relaxed">
                          Your technical request catalog has been received by our Estimating Unit. An executive will follow up with design packages on your provided email.
                        </p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleInquirySubmit} className="space-y-4">
                        <div>
                          <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">Your Full Name *</label>
                          <input 
                            type="text" 
                            required
                            value={inquiryName}
                            onChange={(e) => setInquiryName(e.target.value)}
                            className="w-full bg-brand-blue-light border border-brand-blue-light/60 text-white p-2.5 text-xs focus:border-brand-orange focus:outline-none"
                            placeholder="e.g. Director of Infrastructure"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">Corporate Email Address *</label>
                          <input 
                            type="email" 
                            required
                            value={inquiryEmail}
                            onChange={(e) => setInquiryEmail(e.target.value)}
                            className="w-full bg-brand-blue-light border border-brand-blue-light/60 text-white p-2.5 text-xs focus:border-brand-orange focus:outline-none"
                            placeholder="name@corporategroup.com"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-1">Engineering / Project Specifications</label>
                          <textarea 
                            rows={3}
                            value={inquiryMsg}
                            onChange={(e) => setInquiryMsg(e.target.value)}
                            className="w-full bg-brand-blue-light border border-brand-blue-light/60 text-white p-2.5 text-xs focus:border-brand-orange focus:outline-none resize-none"
                            placeholder="Detail your requirements (budget, regional terrain, soil quality indices, size tolerances)"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3 px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg hover:shadow-brand-orange/20 cursor-pointer"
                        >
                          <span>Assembles Inquiry</span>
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>
                    )}
                  </div>

                </div>

                <div className="bg-brand-blue-dark border-t border-brand-blue-light p-4 flex justify-end">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      setInquirySubmitted(false);
                    }}
                    className="bg-gray-700 text-white hover:bg-gray-600 px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-sm cursor-pointer"
                  >
                    Close Specs
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
