import React, { useState, useEffect } from "react";
import { Phone, ArrowRight, Menu, X, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onRequestQuote: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onRequestQuote }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About Us", id: "about" },
    { label: "Services", id: "services" },
    { label: "Projects", id: "projects" },
    { label: "Gallery", id: "gallery" },
    { label: "Clients", id: "clients" },
    { label: "Careers", id: "careers" },
    { label: "Contact Us", id: "contact" }
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-brand-blue/95 backdrop-blur-md border-b border-brand-blue-light shadow-lg py-3" 
            : "bg-gradient-to-b from-black/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand */}
          <button 
            onClick={() => handleNavClick("home")}
            className="flex items-center space-x-2.5 text-left cursor-pointer group"
          >
            <div className="relative w-11 h-11 overflow-hidden rounded-sm border border-brand-orange/20 shadow-lg group-hover:border-brand-orange transition-all duration-300 bg-black flex items-center justify-center">
              <img 
                src="/src/assets/images/company_logo_paint_1779606622675.png" 
                alt="PN Enterprises Private Limited Logo" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="text-white font-bold tracking-wider text-sm sm:text-base leading-none family-display uppercase">
                PN Enterprises
              </div>
              <div className="text-brand-orange text-[9px] tracking-widest uppercase font-mono mt-0.5 font-bold">
                Private Limited
              </div>
            </div>
          </button>

          {/* Desktop Navigation Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-sm font-medium tracking-wide uppercase transition-all duration-200 cursor-pointer relative ${
                  activeTab === item.id 
                    ? "text-brand-orange font-bold" 
                    : "text-gray-100 hover:text-brand-orange"
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-3 right-3 h-[2px] bg-brand-orange"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="tel:+919380644038" 
              className="flex items-center space-x-2 text-gray-200 hover:text-brand-orange transition-colors font-mono text-sm animate-pulse-subtle"
            >
              <div className="bg-brand-blue-light p-2 rounded-full border border-gray-700">
                <Phone className="w-3.5 h-3.5 text-brand-orange" />
              </div>
              <span>+91 9380644038</span>
            </a>
            
            <button
              onClick={onRequestQuote}
              className="bg-brand-orange hover:bg-brand-orange-hover text-white px-5 py-2.5 rounded-sm font-semibold text-sm uppercase tracking-wider flex items-center space-x-2 shadow-lg hover:shadow-brand-orange/20 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <span>Get Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center space-x-3">
            <a 
              href="tel:+919380644038" 
              className="p-2.5 bg-brand-blue-light/50 border border-gray-700/50 rounded-full text-brand-orange hover:text-white"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-gray-100 hover:text-brand-orange hover:bg-white/5 rounded-md transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[65px] bg-brand-blue z-40 lg:hidden overflow-y-auto flex flex-col justify-between border-t border-brand-blue-light"
          >
            <div className="px-4 py-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 text-base font-semibold tracking-wider uppercase border-b border-brand-blue-light/40 transition-colors ${
                    activeTab === item.id 
                      ? "text-brand-orange bg-brand-blue-light/35 pl-6" 
                      : "text-gray-100 hover:text-brand-orange hover:bg-brand-blue-light/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="p-6 bg-brand-blue-light/30 border-t border-brand-blue-light space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-xs uppercase tracking-widest font-mono">Direct Helpline</span>
                <a 
                  href="tel:+919380644038" 
                  className="text-brand-orange hover:underline transition-colors font-mono font-bold"
                >
                  +91 9380644038
                </a>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3.5 rounded-sm font-bold uppercase tracking-wider text-center block shadow-lg"
              >
                Request Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
