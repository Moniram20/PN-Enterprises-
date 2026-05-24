import React from "react";
import { CLIENTS } from "../data";
import { FolderCheck, Award, GraduationCap, ThumbsUp, Layers, CheckSquare2 } from "lucide-react";
import { motion } from "motion/react";

export default function ClientsSection() {
  const categories = [
    { title: "Federal Transit Departments", desc: "National Highway Authorities and aviation bureaus overseeing Class-A runway and multi-lane expressways bids.", icon: Layers },
    { title: "State Infrastructures Boards", desc: "Regional e-procurement networks executing suburban segmental flyovers and metropolitan link roads.", icon: Award },
    { title: "Corporate Resource Conglomerates", desc: "Multi-billion mining groups commissioning self-sustaining prefabricated worker cities and heavy earthworks sites.", icon: ThumbsUp }
  ];

  const successStories = [
    {
      title: "Segmental River Viaduct Handover",
      client: "State Road Development Board",
      desc: "Delivered 4.8 km structural elevated corridor 4 months ahead of estimated timeline. Fully verified by third-party ultrasonic load testers with a 100% safety audit log.",
      impact: "Eliminated daily metropolitan gridlocks for over 45,000 active daily vehicles."
    },
    {
      title: "Class CAT-III Runway Alignment",
      client: "Federal Aviation Authority",
      desc: "Upgraded 3.6 km heavy concrete runway slabs under strict night window parameters without delaying active commercial air travel.",
      impact: "Authorized landing schedules for high-capacity Boeing and Airbus long-haulers safely."
    },
    {
      title: "Self-Reliant Mining township",
      client: "Apex Resource Development Group",
      desc: "Erected 450 prefabricated executive modules complete with an integrated sludge recycling plant and off-grid rooftop solar matrix.",
      impact: "Housed 1,200 executive technicians across harsh sandstorms exceeding 50°C."
    }
  ];

  return (
    <div id="clients-page" className="py-24 bg-brand-gray text-brand-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/30 px-3.5 py-1.5 rounded-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Strategic Partnerships</span>
          </div>
          <h2 className="text-4xl font-extrabold text-brand-blue font-display tracking-tight uppercase">
            Government Accreditations & Clients
          </h2>
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            Registered Class-A Tier-1 direct EPC contractors bidding on state, federal, is joint venture logistics networks of unlimited scope.
          </p>
        </div>

        {/* CLASSIFICATIONS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-gray-100 p-8 rounded-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-brand-orange text-white w-12 h-12 rounded-sm flex items-center justify-center mb-6 shadow-lg">
                <cat.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-brand-blue">{cat.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed mt-2.5">{cat.desc}</p>
            </div>
          ))}
        </div>

        {/* DETAILED SUCCESS STORIES BOARD */}
        <div className="border-t border-gray-200 pt-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-orange uppercase text-xs font-mono tracking-widest font-bold block">Accredited Engineering</span>
              <h3 className="text-2xl sm:text-3xl font-black font-display text-brand-blue mt-1 uppercase">Field Handover Cases</h3>
            </div>
            <div className="text-xs text-gray-400 font-mono italic">
              // THIRD-PARTY INDEPENDENT VERIFICATION VERIFIED
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {successStories.map((story, i) => (
              <div 
                key={i} 
                className="bg-white border-l-4 border-brand-orange p-6 sm:p-8 rounded-sm shadow-sm hover:shadow-md transition-shadow h-full flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest font-bold block">{story.client}</span>
                  <h4 className="font-bold text-lg text-brand-blue font-display mt-2 leading-tight uppercase">{story.title}</h4>
                  <p className="text-xs text-gray-500 mt-3.5 leading-relaxed font-light">{story.desc}</p>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-100 bg-brand-gray/30 p-4 rounded-sm">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-brand-orange font-bold font-mono">Assigned impact</span>
                  <p className="text-xs text-brand-blue font-semibold mt-1 font-sans">{story.impact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DETAILED LIST OF GOVERNMENTAL CONTRACT CLIENTS */}
        <div className="mt-24 border-t border-gray-200 pt-16">
          <div className="text-center max-w-xl mx-auto mb-16">
            <h3 className="text-2xl font-extrabold text-brand-blue font-display tracking-tight uppercase">Tenders Procurement List</h3>
            <p className="text-xs text-gray-400 mt-2">Active government departments with certified vendor compliance metrics on e-procurement pipelines.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {CLIENTS.map((client, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-200/80 p-6 rounded-xs hover:border-brand-orange transition-all flex flex-col items-center justify-center space-y-3"
              >
                <div className="w-12 h-12 bg-brand-blue-accent/10 border border-brand-blue-accent/20 rounded-full flex items-center justify-center text-brand-blue-accent font-black text-sm tracking-widest font-mono">
                  {client.logoText}
                </div>
                <div>
                  <h4 className="font-bold text-xs text-brand-blue font-display tracking-wide uppercase line-clamp-1">{client.name}</h4>
                  <span className="bg-brand-gray text-[9px] text-gray-400 font-bold font-mono px-2 py-0.5 rounded-xs mt-1 block w-max mx-auto">{client.type}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
