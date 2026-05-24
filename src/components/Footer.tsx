import React from "react";
import { Phone, Mail, MapPin, ArrowUp, Send } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onNewsletterSubmit: (email: string) => void;
}

export default function Footer({ setActiveTab, onNewsletterSubmit }: FooterProps) {
  const [newsEmail, setNewsEmail] = React.useState("");
  const [subscribed, setSubscribed] = React.useState(false);

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setSubscribed(true);
    onNewsletterSubmit(newsEmail);
    setTimeout(() => {
      setSubscribed(false);
      setNewsEmail("");
    }, 4000);
  };

  const handleFooterLinkClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-blue-dark text-white pt-20 pb-10 border-t-4 border-brand-orange relative overflow-hidden">
      {/* Background visual detail */}
      <div className="absolute right-0 bottom-0 opacity-5 pointer-events-none translate-x-20 translate-y-20">
        <svg className="w-[450px] h-[450px]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2L2 22h20L12 2zm0 3.3l6.5 13H5.5L12 5.3z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* UPPER DIVISION GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 border-b border-brand-blue-light/50 pb-16">
          
          {/* Logo Brand information */}
          <div className="lg:col-span-4 space-y-6">
            <button 
              onClick={() => handleFooterLinkClick("home")}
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
                <div className="text-white font-bold tracking-wider text-base leading-none family-display uppercase">
                  PN Enterprises
                </div>
                <div className="text-brand-orange text-[9px] tracking-widest uppercase font-mono mt-0.5 font-bold">
                  Private Limited
                </div>
              </div>
            </button>

            <p className="text-xs text-gray-400 leading-relaxed">
              PN Enterprises private limited is an accredited Tier-1 infrastructure developer executing segmental flyovers, unreinforced runways, bridge repairs, deep excavation, and highway corridors.
            </p>

            <div className="flex space-x-3">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter PNE corporate" className="w-8 h-8 rounded-full bg-brand-blue-light/50 border border-gray-700/60 flex items-center justify-center text-gray-300 hover:text-brand-orange hover:border-brand-orange transition-all">
                𝕏
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn PNE corporate" className="w-8 h-8 rounded-full bg-brand-blue-light/50 border border-gray-700/60 flex items-center justify-center text-gray-300 hover:text-brand-orange hover:border-brand-orange transition-all font-bold">
                in
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook PNE corporate" className="w-8 h-8 rounded-full bg-brand-blue-light/50 border border-gray-700/60 flex items-center justify-center text-gray-300 hover:text-brand-orange hover:border-brand-orange transition-all font-bold">
                f
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube PNE documentaries" className="w-8 h-8 rounded-full bg-brand-blue-light/50 border border-gray-700/60 flex items-center justify-center text-gray-300 hover:text-brand-orange hover:border-brand-orange transition-all font-bold">
                ▶
              </a>
            </div>
          </div>

          {/* Quick structural Navigation shortcuts */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-extrabold pb-2 border-b border-brand-blue-light/30">
              Corporate Map
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300 font-medium">
              {[
                { label: "Home Base", id: "home" },
                { label: "Company Story", id: "about" },
                { label: "Specialized Services", id: "services" },
                { label: "Project Portfolio", id: "projects" },
                { label: "Media Gallery", id: "gallery" },
                { label: "Clients & Partners", id: "clients" },
                { label: "Active Careers", id: "careers" },
                { label: "Est. Contact Form", id: "contact" }
              ].map((link) => (
                <li key={link.id}>
                  <button 
                    onClick={() => handleFooterLinkClick(link.id)}
                    className="hover:text-brand-orange transition-colors truncate cursor-pointer uppercase font-mono tracking-wide"
                  >
                    // {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* EPC specialized services shortcuts */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-extrabold pb-2 border-b border-brand-blue-light/30">
              Contract Services
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              {[
                { label: "Heavy Bridge Engineering", id: "services" },
                { label: "Precast Girder Yard Casting", id: "services" },
                { label: "Concrete Expressway Paving", id: "services" },
                { label: "Aviation Runway Overlay", id: "services" },
                { label: "Modular Living Camps", id: "services" },
                { label: "Arterial Road Compacting", id: "services" }
              ].map((serv, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => handleFooterLinkClick(serv.id)}
                    className="hover:text-brand-orange transition-colors text-left cursor-pointer font-light"
                  >
                    • {serv.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* HR Newsletter subscription box */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-extrabold pb-2 border-b border-brand-blue-light/30">
              Tenders & Updates
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              Subscribe to receive active project disclosures, newly registered precast casting capabilities, and federal RFP notices directly:
            </p>

            {subscribed ? (
              <div className="bg-brand-orange/15 border border-brand-orange/45 p-3 rounded-sm text-center text-xs text-brand-orange font-mono">
                Corporate Email Logged!
              </div>
            ) : (
              <form onSubmit={handleNewsSubmit} className="flex flex-col sm:flex-row gap-2">
                <input 
                  type="email" 
                  required
                  placeholder="tender@corporation.com"
                  value={newsEmail}
                  onChange={(e) => setNewsEmail(e.target.value)}
                  className="bg-brand-blue-light border border-brand-blue-light/60 text-white p-2 text-xs focus:outline-none focus:border-brand-orange placeholder-gray-500 flex-1 rounded-sm font-mono"
                />
                <button
                  type="submit"
                  className="bg-brand-orange hover:bg-brand-orange-hover text-white px-4 py-2 text-xs font-bold uppercase tracking-widest flex items-center justify-center rounded-sm cursor-pointer"
                  aria-label="Subscribe email notifications"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}

            <div className="pt-2 text-left">
              <span className="text-[10px] text-gray-500 font-mono italic block">// SECURE TLS TRANSMISSION LOCKED</span>
            </div>
          </div>

        </div>

        {/* BOTTOM METADATA / LEGAL ROWS */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center sm:text-left">
            <p className="text-xs text-gray-500 font-mono">
              © {new Date().getFullYear()} PN Enterprises private limited. All Engineering Rights Reserved.
            </p>
            <p className="text-[10px] text-gray-600 font-mono tracking-wider">
              REGISTRATION NO: CORP-L70119-WB-2006-PLC12093 | CLASS-A TIER-1 CONTRACTOR ACCREDITATION
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => handleFooterLinkClick("about")}
              className="text-xs text-gray-500 hover:text-white font-mono cursor-pointer"
            >
              // PRIVACY ACCORD
            </button>
            <button 
              onClick={() => handleFooterLinkClick("about")}
              className="text-xs text-gray-500 hover:text-white font-mono cursor-pointer"
            >
              // SYSTEM AUDITS
            </button>

            {/* Back to top button */}
            <button
              onClick={scrollToTop}
              className="bg-brand-blue-light border border-gray-700/60 text-brand-orange hover:text-white p-3 rounded-full hover:border-brand-orange transition-all cursor-pointer shadow-lg"
              aria-label="Scroll Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
