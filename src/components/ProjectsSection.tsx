import React, { useState, useMemo } from "react";
import { PROJECTS, Project } from "../data";
import { Search, MapPin, DollarSign, Calendar, FileCheck2, ExternalLink, RefreshCw, X, FolderMinus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<"All" | "Bridges" | "Roads" | "Airports" | "Industrial">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", "Bridges", "Roads", "Airports", "Industrial"] as const;

  // Process filter & search matches
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((proj) => {
      const matchCat = activeFilter === "All" || proj.category === activeFilter;
      const matchSearch = 
        proj.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        proj.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        proj.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        proj.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeFilter, searchTerm]);

  // Compute portfolio key figures
  const figures = useMemo(() => {
    const totalProj = PROJECTS.length;
    const completedProj = PROJECTS.filter(p => p.status === "Completed").length;
    const ongoingProj = PROJECTS.filter(p => p.status === "Ongoing").length;
    const totalValueUSD = PROJECTS.reduce((acc, current) => {
      const parsed = parseInt(current.value.replace(/[^0-9]/g, "")) || 0;
      return acc + parsed;
    }, 0);
    return { totalProj, completedProj, ongoingProj, totalValueUSD };
  }, []);

  return (
    <div id="projects-page" className="py-24 bg-brand-gray text-brand-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* UPPER TITLE / INTRO HERO */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-blue-accent/10 border border-brand-blue-accent/30 px-3.5 py-1.5 rounded-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue-accent" />
            <span className="text-brand-blue font-mono text-xs uppercase tracking-widest font-bold">
              Engineering Milestones
            </span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-brand-blue font-display">
            National Infrastructure Portfolio
          </h2>
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            Reviewing some of our massive design-build structural projects. We execute with structural honesty and premium finishing levels safely.
          </p>
        </div>

        {/* METRICS & PORTFOLIO SUMS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white border border-gray-200/80 p-5 rounded-xs shadow-xs text-center">
            <span className="text-xs uppercase text-gray-400 font-mono tracking-wider font-bold">Accumulative Portfolio</span>
            <div className="text-2xl sm:text-3xl font-black font-display text-brand-blue mt-1">$720M+ USD</div>
          </div>
          <div className="bg-white border border-gray-200/80 p-5 rounded-xs shadow-xs text-center">
            <span className="text-xs uppercase text-gray-400 font-mono tracking-wider font-bold">Total Structures Cast</span>
            <div className="text-2xl sm:text-3xl font-black font-display text-brand-blue mt-1">{figures.totalProj} Massive</div>
          </div>
          <div className="bg-white border border-gray-200/80 p-5 rounded-xs shadow-xs text-center">
            <span className="text-xs uppercase text-gray-400 font-mono tracking-wider font-bold">Handed Over Safely</span>
            <div className="text-2xl sm:text-3xl font-black font-display text-brand-orange mt-1">{figures.completedProj} Completed</div>
          </div>
          <div className="bg-white border border-gray-200/80 p-5 rounded-xs shadow-xs text-center">
            <span className="text-xs uppercase text-gray-400 font-mono tracking-wider font-bold">Active Crane Sites</span>
            <div className="text-2xl sm:text-3xl font-black font-display text-brand-blue-accent mt-1">{figures.ongoingProj} Executing</div>
          </div>
        </div>

        {/* CONTROL DECK: SEARCH & FILTERS */}
        <div className="bg-white border border-gray-200 p-4 rounded-sm shadow-xs mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Active category buttons */}
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer ${
                  activeFilter === cat 
                    ? "bg-brand-blue text-white shadow-sm" 
                    : "bg-brand-gray text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat === "All" ? "All Categories" : cat}
              </button>
            ))}
          </div>

          {/* Quick search input */}
          <div className="relative w-full md:w-80">
            <input 
              type="text" 
              placeholder="Search by keywords, location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-brand-gray/80 border border-gray-200/80 rounded-sm py-2 pl-9 pr-4 text-xs text-brand-blue focus:outline-none focus:border-brand-orange focus:bg-white"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* PROJECTS MASONRY/GRID CONTAINER */}
        <AnimatePresence mode="popLayout">
          {filteredProjects.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-20 bg-white border border-gray-200 rounded-sm"
            >
              <FolderMinus className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h4 className="font-bold text-lg text-brand-blue family-display">No Match Found</h4>
              <p className="text-sm text-gray-500 mt-2">No active projects matching "{searchTerm}" under category "{activeFilter}".</p>
              <button 
                onClick={() => { setActiveFilter("All"); setSearchTerm(""); }}
                className="mt-6 bg-brand-orange text-white px-5 py-2 text-xs font-bold uppercase tracking-widest hover:bg-brand-orange-hover"
              >
                Reset Search Filters
              </button>
            </motion.div>
          ) : (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedProject(project)}
                  className="bg-white border border-gray-200/80 rounded-xs overflow-hidden shadow-sm group hover:shadow-lg transition-all cursor-pointer hover:border-brand-orange flex flex-col justify-between"
                >
                  
                  {/* Banner image with status badge overlay */}
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    {/* Status indicator pill */}
                    <div className="absolute top-4 right-4 flex items-center space-x-1">
                      <span className={`w-2.5 h-2.5 rounded-full inline-block ${
                        project.status === "Completed" ? "bg-green-500" :
                        project.status === "Ongoing" ? "bg-amber-500 animate-pulse" : "bg-blue-500"
                      }`} />
                      <span className="bg-brand-blue/90 font-mono text-[10px] text-white font-bold uppercase tracking-widest px-2.5 py-1">
                        {project.status}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 flex items-center text-white space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                      <span className="text-xs font-mono font-medium">{project.location}</span>
                    </div>
                  </div>

                  {/* Text details summary */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-brand-orange">
                        {project.category} Core
                      </span>
                      <h3 className="font-bold text-lg text-brand-blue leading-tight mt-1.5 group-hover:text-brand-orange transition-colors family-display uppercase">
                        {project.title}
                      </h3>
                      <p className="text-gray-500 text-xs lines-relaxed mt-3 line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Metadata line */}
                    <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="text-left">
                        <span className="text-[9px] text-gray-400 uppercase font-mono block">Budget Scale:</span>
                        <span className="text-sm font-bold text-brand-blue font-mono">{project.value}</span>
                      </div>
                      
                      <span className="text-brand-orange text-xs uppercase tracking-wider font-bold group-hover:underline inline-flex items-center space-x-1 cursor-pointer">
                        <span>Details Dossier</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* SPECIFIC DETAILED DOSSIER DIALOG / MODAL POPUP */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 bg-black/80 z-50 overflow-y-auto flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-xs max-w-3xl w-full text-brand-blue shadow-2xl relative overflow-hidden"
              >
                
                {/* Image Cover header */}
                <div className="h-64 sm:h-80 relative w-full overflow-hidden shrink-0">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-transparent to-transparent" />
                  
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 w-9 h-9 bg-black/60 hover:bg-brand-orange text-white rounded-full flex items-center justify-center font-bold text-lg font-mono z-20 transition-colors cursor-pointer"
                  >
                    ×
                  </button>

                  <div className="absolute bottom-6 left-6 z-10 text-white">
                    <span className="text-[10px] text-brand-orange uppercase font-mono tracking-widest font-bold">PN Project Code: #PNE-{selectedProject.id.slice(0, 4).toUpperCase()}</span>
                    <h3 className="text-2xl sm:text-3xl font-black font-display mt-1">{selectedProject.title}</h3>
                    <div className="flex items-center space-x-2 mt-2 font-mono text-xs text-gray-200">
                      <MapPin className="w-4.5 h-4.5 text-brand-orange" />
                      <span>{selectedProject.location}</span>
                    </div>
                  </div>
                </div>

                {/* Technical stats boxes row */}
                <div className="bg-brand-blue text-white p-4 grid grid-cols-3 gap-2 text-center text-xs border-b border-brand-orange/40 font-mono">
                  <div>
                    <span className="text-gray-400 text-[10px] uppercase block">Assigned Client</span>
                    <span className="font-bold text-xs text-brand-orange mt-1 truncate block px-2">{selectedProject.client}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] uppercase block">Contract Sum</span>
                    <span className="font-bold text-xs text-white mt-1 block">{selectedProject.value}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 text-[10px] uppercase block">Working Timeline</span>
                    <span className="font-bold text-xs text-brand-blue-accent mt-1 block">{selectedProject.timeline}</span>
                  </div>
                </div>

                {/* Detailed description writeup */}
                <div className="p-6 sm:p-8 space-y-6">
                  <div>
                    <h4 className="text-xs text-gray-400 font-mono uppercase tracking-widest font-bold mb-2">Scope of Operations</h4>
                    <p className="text-sm text-gray-600 leading-relaxed font-light">
                      {selectedProject.description}
                    </p>
                  </div>

                  {/* Highlights checklist */}
                  <div>
                    <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-bold mb-3">Civil Field & Equipment Highlights</h4>
                    <ul className="space-y-3.5 text-xs text-gray-600">
                      {selectedProject.highlights.map((high, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="w-4 h-4 bg-brand-orange/15 text-brand-orange p-1 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                            <span className="w-1.5 h-1.5 bg-brand-orange rounded-full" />
                          </span>
                          <span className="leading-relaxed font-medium">{high}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer close button */}
                <div className="bg-brand-gray border-t border-gray-200/80 p-4 flex justify-end">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="bg-brand-blue hover:bg-brand-blue-light text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer"
                  >
                    Close Project Specs
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
