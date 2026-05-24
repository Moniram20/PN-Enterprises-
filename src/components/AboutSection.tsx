import React, { useState } from "react";
import { TIMELINE, TEAM, TEAM as TEAM_DATA } from "../data";
import { Award, Target, Eye, Users, ChevronRight, CornerDownRight, CheckCircle2, FileDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AboutSection() {
  const [selectedTab, setSelectedTab] = useState<"history" | "mission" | "vision">("history");
  const [selectedMember, setSelectedMember] = useState<typeof TEAM_DATA[0] | null>(null);
  const [readMore, setReadMore] = useState(false);

  // Standard achievements list
  const achievements = [
    { title: "ISO 9001:2015 Approved", desc: "Rigorous system certification for quality civil concrete management.", icon: Award },
    { title: "ISO 14001:2015 Environmental", desc: "Active controls managing water eco-drainage and fuel emissions.", icon: Award },
    { title: "ISO 45001:2018 Safety", desc: "Highest industry safety level compliance for structural yards.", icon: Award }
  ];

  return (
    <div id="about-page" className="py-24 bg-white text-brand-blue overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* UPPER SECTION: INTRO COLLAGE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* LEFT COLLAGE OF HIGH QUALITY CONSTRUCTION IMAGES */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-8 animate-pulse relative group overflow-hidden bg-brand-blue rounded-xs">
                <img 
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80" 
                  alt="Bridge casting structural columns" 
                  className="w-full h-80 object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-blue/15" />
              </div>
              <div className="col-span-4 flex flex-col justify-between">
                <div className="h-36 bg-brand-orange p-6 text-white flex flex-col justify-end shadow-lg rounded-xs">
                  <span className="text-4xl font-black font-display tracking-tight">20+</span>
                  <span className="text-[10px] uppercase font-mono tracking-widest text-orange-100">Years of Heavy EPC excellence</span>
                </div>
                <div className="h-36 overflow-hidden rounded-xs group">
                  <img 
                    src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=400&q=80" 
                    alt="Road paving machinery" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
              <div className="col-span-4 overflow-hidden rounded-xs group">
                <img 
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=400&q=80" 
                  alt="Industrial engineers" 
                  className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="col-span-8 overflow-hidden rounded-xs group">
                <img 
                  src="https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=600&q=80" 
                  alt="Modular units" 
                  className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            {/* Overlay Banner */}
            <div className="absolute -bottom-6 -right-6 bg-brand-blue text-white p-6 hidden sm:block shadow-2xl max-w-xs border-r-4 border-brand-orange">
              <span className="font-mono text-xs tracking-widest text-brand-orange font-bold uppercase block mb-1">Safety Record</span>
              <p className="text-sm font-semibold text-gray-200">12 Million Safe Work-Hours Completed Across High-Rise Launches.</p>
            </div>
          </div>

          {/* RIGHT STORY AND SPECS */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
              <span className="text-brand-orange uppercase tracking-widest font-mono text-xs font-bold">Who We Are</span>
            </div>
            
            <h2 className="text-4xl font-extrabold text-brand-blue tracking-tight font-display">
              Pioneering Mega Civil Systems Across The Nation
            </h2>

            <p className="text-gray-600 leading-relaxed">
              PN Enterprises stands as an industry-defining EPC (Engineering, Procurement, & Construction) corporation. For over two decades, we have designed and built highly critical structural networks, from soaring segmental flyovers over active rails to heavy-density highway pavements and runway expansions.
            </p>

            <AnimatePresence>
              {readMore && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-4 text-gray-600 border-l-2 border-brand-orange pl-4 overflow-hidden"
                >
                  <p className="text-sm leading-relaxed">
                    By casting 100% of our premium concrete pre-stressed girders internally at our advanced steam-curing casting centers, we achieve complete vertical control over building tolerances (within ±2mm margin limits) and bypass raw material supply delays.
                  </p>
                  <p className="text-sm leading-relaxed">
                    Our military-grade health, safety, and environment (HSE) protocols ensure that operations featuring multi-ton crane systems, complex launching gantries, and rapid expressway compaction execute with a spotless safety sheet.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <button 
                onClick={() => setReadMore(!readMore)}
                className="text-brand-orange font-bold hover:text-brand-orange-hover inline-flex items-center space-x-1.5 text-sm transition-colors cursor-pointer"
              >
                <span>{readMore ? "Read Less Story" : "Read More About Us"}</span>
                <ChevronRight className={`w-4 h-4 transform transition-transform ${readMore ? "rotate-90" : ""}`} />
              </button>
            </div>

            {/* Mission Vision Switcher */}
            <div className="pt-6 border-t border-gray-100">
              <div className="flex space-x-2 border-b border-gray-200">
                {(["history", "mission", "vision"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`py-2 px-4 text-xs uppercase font-bold tracking-widest border-b-2 transition-all cursor-pointer ${
                      selectedTab === tab 
                        ? "border-brand-orange text-brand-orange" 
                        : "border-transparent text-gray-400 hover:text-brand-blue"
                    }`}
                  >
                    Our {tab}
                  </button>
                ))}
              </div>
              
              <div className="py-4 min-h-[100px]">
                {selectedTab === "history" && (
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Founded in 2006 with a singular grading crew, we acquired heavy piling rigs in 2011, graduated to federal bids in 2016, and earned Class-A contractor status in 2020 through our outstanding runway and bridge delivery rates.
                  </p>
                )}
                {selectedTab === "mission" && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-500 leading-relaxed font-semibold">
                      To deliver high-integrity global transport networks through rigorous technical precision and precast yard innovation.
                    </p>
                    <div className="flex items-start space-x-2 text-xs text-gray-500">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Zero-Delay delivery models built on vertical fabrication controls.</span>
                    </div>
                  </div>
                )}
                {selectedTab === "vision" && (
                  <div className="space-y-2">
                    <p className="text-sm text-gray-500 leading-relaxed font-semibold">
                      To lead the industrial civil engineering arena towards zero carbon pavements and automated structural monitoring.
                    </p>
                    <div className="flex items-start space-x-2 text-xs text-gray-500">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                      <span>Integrating real-time stress sensors directly into our precast concrete matrixes.</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* CHAIRMAN MESSAGE ROW */}
        <div className="mt-28 bg-brand-blue text-white p-8 sm:p-12 rounded-sm relative overflow-hidden shadow-2xl border-l-8 border-brand-orange">
          {/* Subtle industrial graphics in bg */}
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[linear-gradient(45deg,#1E3E62_25%,transparent_25%),linear-gradient(-45deg,#1E3E62_25%,transparent_25%)] bg-[size:20px_20px] opacity-10 hidden md:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <div className="md:col-span-3 text-center">
              <div className="w-32 h-32 rounded-full border-4 border-brand-orange overflow-hidden mx-auto shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80" 
                  alt="Chairman Praduman N. Singh" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h4 className="mt-4 font-bold text-white tracking-wide family-display">Shri Praduman N. Singh</h4>
              <p className="text-[10px] text-gray-300 font-mono tracking-widest uppercase mt-1">Founder & Chairman</p>
            </div>
            
            <div className="md:col-span-9 space-y-4">
              <span className="text-brand-orange uppercase text-xs font-mono tracking-wider font-semibold block">CHAIRMAN’S COMMUNIQUE</span>
              <blockquote className="text-lg sm:text-xl italic text-gray-200 font-light leading-relaxed">
                "Infrastructure is not simply concrete and steel; it is the physical spine of national commerce and human progress. At PN Enterprises, we execute with absolute structural honesty. We carry out engineering not to finish deadlines, but to build century-long legacies of safety, speed, and standard stability."
              </blockquote>
              <div className="flex items-center space-x-2 text-xs text-gray-400 font-mono pt-2">
                <CornerDownRight className="w-4 h-4 text-brand-orange" />
                <span>Over 30 years driving large-scale engineering paradigms.</span>
              </div>
            </div>
          </div>
        </div>

        {/* ACHIEVEMENTS & CERTIFICATIONS BOARD */}
        <div className="mt-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Standard Accreditation</span>
            <h3 className="text-3xl font-extrabold text-brand-blue tracking-tight mt-2 font-display">Certifications & System Standards</h3>
            <p className="text-sm text-gray-500 mt-3">We operate under meticulous regulatory audits to maintain pristine system safety profiles.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-brand-gray/50 border border-gray-200/60 p-8 rounded-sm hover:-translate-y-1 transition-all group hover:bg-brand-blue hover:text-white"
              >
                <div className="bg-brand-orange/10 text-brand-orange p-3 rounded-sm w-12 h-12 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all">
                  <item.icon className="w-6 h-6" />
                </div>
                <h4 className="mt-6 text-lg font-bold group-hover:text-white transition-colors family-display">{item.title}</h4>
                <p className="mt-2 text-sm text-gray-500 group-hover:text-gray-300 transition-colors leading-relaxed">{item.desc}</p>
                <div className="mt-4 flex items-center space-x-1.5 text-xs text-brand-orange font-mono">
                  <span>Audit Pass Rating: 99.8%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* TEAM MEMEMBERS ROW WITH MODAL DETAILS */}
        <div className="mt-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Board of Directors</span>
            <h3 className="text-3xl font-extrabold text-brand-blue tracking-tight mt-2 font-display">Leadership & Technical Minds</h3>
            <p className="text-sm text-gray-500 mt-3">Composed of veteran public transit consultancies and doctoral concrete researchers.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM.map((member, idx) => (
              <div 
                key={idx}
                onClick={() => setSelectedMember(member)}
                className="bg-white border border-gray-200 shadow-sm rounded-xs overflow-hidden group cursor-pointer hover:border-brand-orange hover:shadow-lg transition-all"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Action Hint */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-brand-blue/60 backdrop-blur-xs">
                    <span className="bg-brand-orange text-white px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm">View Full Bio</span>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-bold text-lg text-brand-blue family-display">{member.name}</h4>
                  <p className="text-xs text-brand-orange font-semibold font-mono tracking-wide mt-1">{member.role}</p>
                  <p className="text-[10px] text-gray-500 mt-2 font-mono uppercase">{member.experience}</p>
                </div>
              </div>
            ))}
          </div>

          {/* BIO DETAILS modal popup */}
          <AnimatePresence>
            {selectedMember && (
              <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-xs max-w-lg w-full overflow-hidden shadow-2xl border-t-8 border-brand-orange relative text-brand-blue"
                >
                  <button 
                    onClick={() => setSelectedMember(null)}
                    className="absolute top-4 right-4 text-brand-blue hover:text-brand-orange w-8 h-8 rounded-full bg-brand-gray flex items-center justify-center font-bold font-mono text-xl z-10"
                  >
                    ×
                  </button>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-brand-blue">
                        <img 
                          src={selectedMember.image} 
                          alt={selectedMember.name} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-xl text-brand-blue family-display">{selectedMember.name}</h4>
                        <p className="text-sm text-brand-orange font-bold font-mono uppercase">{selectedMember.role}</p>
                        <p className="text-xs text-gray-400 font-mono italic mt-0.5">{selectedMember.experience}</p>
                      </div>
                    </div>
                    <div className="mt-6 border-t border-gray-100 pt-4">
                      <h5 className="text-xs text-gray-400 uppercase tracking-widest font-mono font-bold mb-2">Technical Dossier</h5>
                      <p className="text-sm text-gray-600 leading-relaxed italic">
                        "{selectedMember.bio}"
                      </p>
                    </div>
                    <div className="mt-6 flex justify-end">
                      <button 
                        onClick={() => setSelectedMember(null)}
                        className="bg-brand-blue text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-brand-blue-light"
                      >
                        Close Profile
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* COMPREHENSIVE ROADMAP CHRONOLOGY TIMELINE */}
        <div className="mt-28">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Chronology timeline</span>
            <h3 className="text-3xl font-extrabold text-brand-blue tracking-tight mt-2 font-display">Path of Heavy Execution</h3>
            <p className="text-sm text-gray-500 mt-3">Tracing our historical progression from regional bypass paving to national EPC scale.</p>
          </div>

          <div className="relative border-l-2 border-brand-gray ml-4 md:ml-32 space-y-12">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className="relative pl-8 group">
                {/* Years badge fixed on left for md screen */}
                <div className="absolute hidden md:block -left-36 top-1.5 text-right w-24">
                  <span className="text-2xl font-black text-brand-blue-accent group-hover:text-brand-orange transition-colors font-display tracking-tight border-r-2 border-transparent pr-2">{item.year}</span>
                </div>

                {/* Floating Timeline Bullet node */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 bg-white border-2 border-brand-blue-light rounded-full group-hover:bg-brand-orange group-hover:border-brand-orange transition-all" />
                
                {/* Timeline Content */}
                <div>
                  <span className="text-sm font-black text-brand-orange md:hidden block font-mono">{item.year}</span>
                  <h4 className="text-lg font-bold text-brand-blue group-hover:text-brand-orange transition-colors family-display">{item.title}</h4>
                  <p className="text-sm text-gray-600 mt-1 lines-relaxed max-w-3xl">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
