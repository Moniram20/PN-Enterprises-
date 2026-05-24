import React, { useState } from "react";
import { Eye, ChevronLeft, ChevronRight, X, Play } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: "Bridges" | "Highways" | "Airports" | "Machinery" | "Workers";
  location: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    image: "https://images.unsplash.com/photo-1545558014-8687977e90a1?auto=format&fit=crop&w=1200&q=80",
    title: "Suspended Steel Anchor Pillar",
    category: "Bridges",
    location: "River Span, Sec 2"
  },
  {
    id: "g2",
    image: "https://images.unsplash.com/photo-1549429402-dd446960ae9a?auto=format&fit=crop&w=1200&q=80",
    title: "Metro Elevated Precast Viaducts",
    category: "Bridges",
    location: "Metropolitan Bypass"
  },
  {
    id: "g3",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    title: "Concrete Slipform Paving Grid",
    category: "Highways",
    location: "National Expressway 8"
  },
  {
    id: "g4",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    title: "Cloverleaf Grade Separator",
    category: "Highways",
    location: "Capital Connector"
  },
  {
    id: "g5",
    image: "https://images.unsplash.com/photo-1579684381222-1db3aa4bebf0?auto=format&fit=crop&w=1200&q=80",
    title: "Sub-Base Rock Excavation Gear",
    category: "Machinery",
    location: "Northern Mining Basin"
  },
  {
    id: "g6",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    title: "Aggregates Transport Tippers",
    category: "Machinery",
    location: "Precast Storage Campus"
  },
  {
    id: "g7",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    title: "Engineers Safety Inspections Brief",
    category: "Workers",
    location: "Flyover Casting Yard 5"
  },
  {
    id: "g8",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    title: "Airport Landside Apron Layout",
    category: "Airports",
    location: "Civil Terminal Runway"
  }
];

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<"All" | "Bridges" | "Highways" | "Airports" | "Machinery" | "Workers">("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs = ["All", "Bridges", "Highways", "Airports", "Machinery", "Workers"] as const;

  // Filter gallery items
  const filteredItems = GALLERY_ITEMS.filter((item) => {
    return activeTab === "All" || item.category === activeTab;
  });

  const handleNext = () => {
    if (lightboxIndex === null) return;
    const nextIdx = (lightboxIndex + 1) % filteredItems.length;
    setLightboxIndex(nextIdx);
  };

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    const prevIdx = (lightboxIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxIndex(prevIdx);
  };

  return (
    <section id="gallery-page" className="py-24 bg-white text-brand-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TITLE AND TABS ROW */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
              <span className="text-brand-orange uppercase tracking-widest font-mono text-xs font-bold">Field Visuals</span>
            </div>
            <h2 className="text-4xl font-black text-brand-blue font-display tracking-tight mt-1">PN Engineering Gallery</h2>
          </div>

          {/* Tab controller */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                  activeTab === tab 
                    ? "bg-brand-blue text-white shadow-sm" 
                    : "bg-brand-gray text-gray-400 hover:text-brand-blue"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setLightboxIndex(index)}
              className="group h-80 relative overflow-hidden bg-brand-blue rounded-xs cursor-pointer shadow-md hover:shadow-xl transition-all border border-gray-100"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-70"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/80 via-transparent to-transparent opacity-60 group-hover:opacity-85 transition-opacity" />

              {/* Hover inspect ring */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-brand-orange text-white p-3.5 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform">
                  <Eye className="w-5 h-5" />
                </div>
              </div>

              {/* Tag descriptions */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[9px] uppercase font-mono tracking-widest text-brand-orange font-bold">
                  {item.category} / {item.location}
                </span>
                <h4 className="font-bold text-sm tracking-wide mt-1 truncate family-display uppercase">
                  {item.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* VIDEO PREVIEWS DIVISION */}
        <div className="mt-28 bg-brand-blue text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden rounded-sm border-r-4 border-brand-orange">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#1E3E62_1px,transparent_1px)] bg-[size:16px_16px]" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Documentary Visual archives</span>
              <h3 className="text-3xl font-black font-display tracking-tight text-white uppercase">Flyover Segment Launching & Paving Work</h3>
              <p className="text-sm text-gray-300 leading-relaxed font-light">
                Secure high-definition drone recordings represent the mechanical scale of our fields. Watch active launching gantries and automated slipform concrete pavers delivering monolithic alignments in record-breaking times.
              </p>
              <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-gray-300">
                <span className="inline-flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>Segment Launching Video: 4K HD</span>
                </span>
                <span className="inline-flex items-center space-x-1">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span>Highway Slipform Timelapse: Ready</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 relative group overflow-hidden bg-black aspect-video rounded-sm shadow-xl border border-brand-blue-light">
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80" 
                alt="Documentary video thumbnail" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-blue/30" />
              
              {/* Pulsing Play buttons */}
              <button 
                onClick={() => alert("Launching 4K drone project documentary for PN Enterprises... Web streaming buffer active.")}
                className="absolute inset-0 m-auto w-16 h-16 bg-brand-orange text-white hover:bg-brand-orange-hover hover:scale-110 flex items-center justify-center rounded-full transition-all cursor-pointer shadow-2xl"
                aria-label="Play recording clip"
              >
                <Play className="w-6 h-6 fill-white ml-1" />
              </button>
            </div>
          </div>
        </div>

        {/* LIGHTBOX SLIDER POPUP PORTAL */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 w-11 h-11 bg-white/10 hover:bg-white/20 text-white hover:text-brand-orange rounded-full flex items-center justify-center font-bold text-lg font-mono z-20 cursor-pointer"
              >
                ×
              </button>

              <div className="relative max-w-5xl w-full flex items-center justify-center">
                {/* Previous trigger arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:-left-16 bg-white/10 hover:bg-brand-orange text-white p-3 rounded-full cursor-pointer transition-all z-10"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Primary lightbox file card */}
                <div className="bg-brand-blue-dark max-w-4xl w-full border border-brand-blue-light">
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={filteredItems[lightboxIndex].image} 
                      alt={filteredItems[lightboxIndex].title} 
                      className="w-full h-full object-contain mx-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-5 text-white bg-brand-blue/95 flex flex-col sm:flex-row items-center sm:items-end justify-between gap-4 border-t border-brand-blue-light/50">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-brand-orange font-bold font-mono">
                        {filteredItems[lightboxIndex].category} Division / Location: {filteredItems[lightboxIndex].location}
                      </span>
                      <h4 className="font-extrabold text-lg sm:text-xl font-display mt-0.5 tracking-wide">
                        {filteredItems[lightboxIndex].title}
                      </h4>
                    </div>
                    <span className="text-xs text-gray-400 font-mono">
                      Image {lightboxIndex + 1} of {filteredItems.length}
                    </span>
                  </div>
                </div>

                {/* Next trigger arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:-right-16 bg-white/10 hover:bg-brand-orange text-white p-3 rounded-full cursor-pointer transition-all z-10"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
