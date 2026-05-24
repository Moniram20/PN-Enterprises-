import React, { useState } from "react";
import { FAQS } from "../data";
import { Mail, Phone, MapPin, Send, MessageSquare, ArrowUpRight, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ContactSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [msgName, setMsgName] = useState("");
  const [msgEmail, setMsgEmail] = useState("");
  const [msgPhone, setMsgPhone] = useState("");
  const [msgField, setMsgField] = useState("");
  const [msgSubmitted, setMsgSubmitted] = useState(false);

  // Trigger contact form locally
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgName || !msgEmail || !msgPhone) return;
    setMsgSubmitted(true);
    setTimeout(() => {
      setMsgSubmitted(false);
      setMsgName("");
      setMsgEmail("");
      setMsgPhone("");
      setMsgField("");
    }, 4500);
  };

  // Launch direct WhatsApp helper safely
  const launchWhatsApp = () => {
    const text = encodeURIComponent("Hello PN Enterprises private limited Engineering Team, I would like to schedule a corporate project consultation.");
    window.open(`https://wa.me/919380644038?text=${text}`, "_blank");
  };

  return (
    <div id="contact-page" className="py-24 bg-brand-gray text-brand-blue overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-blue-accent/10 border border-brand-blue-accent/30 px-3.5 py-1.5 rounded-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue-accent" />
            <span className="text-brand-blue font-mono text-xs uppercase tracking-widest font-bold">
              Engineering Support
            </span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-brand-blue font-display uppercase">
            Initiate Project Inquiry
          </h2>
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            Connect directly with our estimations boards and structural designers. We assemble bids and blueprints inside prompt schedules.
          </p>
        </div>

        {/* CORE COLUMNS: INFO & MESSAGE BOX & ACCORDIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left panel: details card & accordions */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Quick Contact Blueprint Card */}
            <div className="bg-brand-blue text-white p-6 sm:p-8 rounded-sm shadow-xl border-l-8 border-brand-orange grid grid-cols-1 sm:grid-cols-2 gap-8 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-12 translate-y-12">
                <Mail className="w-64 h-64" />
              </div>
              
              <div className="space-y-6 relative z-10">
                <span className="text-brand-orange uppercase text-[10px] font-mono tracking-widest font-bold block mb-2">Central Blueprints</span>
                
                <div className="flex items-start space-x-3 text-xs">
                  <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider block font-sans">Corporate Office & HQ</span>
                    <span className="text-[11px] text-gray-300 mt-1 block leading-relaxed">
                      Ganga Sagar Apartment, Jaipur B2,<br />
                      Vaishali Marg, Vaishali Nagar,<br />
                      Jaipur, Rajasthan 302021
                    </span>
                  </div>
                </div>

                <div className="flex items-start space-x-3 text-xs">
                  <Phone className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider block font-sans">Direct Helpline Lines</span>
                    <a href="tel:+919380644038" className="text-[11px] text-gray-100 hover:text-brand-orange mt-1 block font-mono font-bold hover:underline">
                      +91 9380644038 (Call Direct)
                    </a>
                    <span className="text-[10px] text-gray-400 block mt-0.5">// Founder: Praveen Thori</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6 relative z-10 flex flex-col justify-between">
                <div>
                  <span className="text-brand-blue-accent uppercase text-[10px] font-mono tracking-widest font-bold block mb-2">Technical mailboxes & Schedule</span>
                  <div className="flex items-start space-x-3 text-xs mb-4">
                    <Mail className="w-5 h-5 text-brand-blue-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold uppercase tracking-wider block font-sans font-medium text-white">Bids Department</span>
                      <span className="text-[11px] text-gray-300 block font-mono">bids@pnenterprises.com</span>
                    </div>
                  </div>

                  {/* Active Operational Hours status badge */}
                  <div className="bg-brand-blue-dark/50 border border-brand-orange/30 p-2.5 rounded-sm">
                    <div className="flex items-center space-x-2 text-[10px] text-brand-orange font-mono font-bold uppercase mb-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                      <span>Live Operational Status</span>
                    </div>
                    <div className="text-[10px] text-gray-300 font-mono leading-relaxed">
                      Closed · Opens 7:30 am Mon <br />
                      <span className="text-gray-400 text-[9px]">Weekly: Mon - Sat: 7:30 am - 1:00 pm (Closes soon · 1pm)</span>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Floating trigger */}
                <button
                  onClick={launchWhatsApp}
                  className="bg-[#25D366] hover:bg-[#128C7E] text-white py-3 px-4 rounded-sm font-bold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 transition-all hover:scale-102 cursor-pointer w-full mt-4 shadow-lg shadow-[#25D366]/10"
                >
                  <svg className="w-4.5 h-4.5 fill-white" viewBox="0 0 24 24">
                    <path d="M...057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.666.988 3.3.16 5.4.16 5.405 0 9.803-4.385 9.807-9.774.002-2.607-1.012-5.059-2.859-6.91C17.098 1.025 14.61.01 12.002.01c-5.41 0-9.807 4.385-9.811 9.776-.001 2.105.549 4.161 1.594 5.975L2.83 21.147l5.416-1.42 2.373.427z" />
                  </svg>
                  <span>WhatsApp Chat Connect</span>
                </button>
              </div>
            </div>

            {/* COLLAPSIBLE ACCORDION FAQS */}
            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-3 mb-6">
                <h3 className="text-xl font-bold font-display text-brand-blue uppercase flex items-center space-x-2">
                  <HelpCircle className="w-5 h-5 text-brand-orange" />
                  <span>Frequently Asked Specifications</span>
                </h3>
              </div>

              {FAQS.map((faq, idx) => {
                const isOpen = activeFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className="bg-white border border-gray-200 rounded-sm overflow-hidden transition-shadow shadow-xs"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : idx)}
                      className="w-full text-left p-5 font-bold text-sm tracking-wide text-brand-blue flex items-center justify-between hover:bg-brand-gray/25 transition-colors cursor-pointer"
                    >
                      <span className="family-display uppercase">{faq.q}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-brand-orange" /> : <ChevronDown className="w-4 h-4 text-brand-orange" />}
                    </button>
                    
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-gray-100 bg-brand-gray/10 overflow-hidden"
                        >
                          <p className="p-5 text-xs text-gray-500 leading-relaxed italic">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right panel: Active direct submission contact card */}
          <div className="lg:col-span-5 bg-white border border-gray-200 p-6 sm:p-8 rounded-sm shadow-sm relative">
            
            {/* Header direct feedback info */}
            <div className="border-b border-gray-200 pb-4 mb-6">
              <h3 className="text-lg font-bold font-display uppercase tracking-wide text-brand-blue">Direct Message Channel</h3>
              <span className="text-[10px] text-gray-400 font-mono tracking-widest mt-1 block uppercase">Est. Response: Under 12 Hours</span>
            </div>

            {msgSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-brand-blue text-white p-6 rounded-sm text-center border-t-4 border-brand-orange h-full flex flex-col justify-center items-center"
              >
                <div className="bg-brand-orange text-white p-3.5 rounded-full mb-3 shadow-lg">
                  <MessageSquare className="w-8 h-8 animate-pulse" />
                </div>
                <h4 className="font-extrabold uppercase font-mono text-xs tracking-wider text-brand-orange">Transmission Received</h4>
                <p className="text-[11px] text-gray-300 mt-3 leading-relaxed">
                  Excellent {msgName}! Your project specifications and callback details have been registered inside our Estimating Matrix backlog safely.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1 font-bold">Your Full Name *</label>
                  <input 
                    type="text" 
                    required
                    value={msgName}
                    onChange={(e) => setMsgName(e.target.value)}
                    className="w-full bg-brand-gray/80 border border-gray-200 rounded-sm p-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white"
                    placeholder="e.g. Executive Engineer"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1 font-bold">Corporate Email *</label>
                    <input 
                      type="email" 
                      required
                      value={msgEmail}
                      onChange={(e) => setMsgEmail(e.target.value)}
                      className="w-full bg-brand-gray/80 border border-gray-200 rounded-sm p-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white"
                      placeholder="tender@goverment.in"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1 font-bold">Telephone Line *</label>
                    <input 
                      type="tel" 
                      required
                      value={msgPhone}
                      onChange={(e) => setMsgPhone(e.target.value)}
                      className="w-full bg-brand-gray/80 border border-gray-200 rounded-sm p-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white"
                      placeholder="+91-33-2210-4050"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1 font-bold">Message / Scope Specifications</label>
                  <textarea 
                    rows={4}
                    value={msgField}
                    onChange={(e) => setMsgField(e.target.value)}
                    className="w-full bg-brand-gray/80 border border-gray-200 rounded-sm p-3 text-xs focus:border-brand-orange focus:outline-none focus:bg-white resize-none"
                    placeholder="Provide details about terrain, budget scope, site locations, or precast volume counts..."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3.5 rounded-sm font-bold uppercase tracking-wider text-xs flex items-center justify-center space-x-2 shadow-lg hover:shadow-brand-orange/20 cursor-pointer"
                  >
                    <span>Transmit Message Packet</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            {/* Static Leaflet map overlay placeholder frame */}
            <div className="mt-8 pt-6 border-t border-gray-100">
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-1.5 font-bold">Real-Time Office Coordinates</span>
              <div className="relative h-44 bg-brand-blue border border-gray-250 flex items-center justify-center overflow-hidden rounded-xs group">
                <div 
                  className="absolute inset-0 bg-cover bg-center filter grayscale contrast-125 opacity-25 group-hover:scale-105 transition-transform duration-[6s]"
                  style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80')"
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue to-transparent" />
                <div className="text-center relative z-10 p-4">
                  <div className="w-10 h-10 bg-brand-orange text-white rounded-full flex items-center justify-center mx-auto shadow-lg mb-2 animate-bounce">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-white text-xs font-bold font-mono uppercase tracking-wider">Jaipur Corporate HQ</h4>
                  <span className="text-[9px] text-gray-300 block font-mono mt-1">26.912° N, 75.742° E</span>
                  <a 
                    href="https://maps.google.com/?q=Ganga+Sagar+Apartment,+Vaishali+Nagar,+Jaipur" 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-brand-orange font-mono text-[9px] font-bold block mt-2 hover:underline uppercase tracking-widest inline-flex items-center space-x-1"
                  >
                    <span>Google Directions</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
