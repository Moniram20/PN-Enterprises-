import React, { useState } from "react";
import { JOB_OPENINGS, JobOpening } from "../data";
import { Briefcase, MapPin, Clock, ShieldCheck, Heart, GraduationCap, Upload, Send, CheckCircle2, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function CareersSection() {
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [applyingJob, setApplyingJob] = useState<JobOpening | null>(null);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formCV, setFormCV] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  // Core employee benefits
  const benefits = [
    { title: "Military-grade Safety", desc: "We provide state-of-the-art physical shields, constant water audits, and automated air metrics to protect all employees.", icon: ShieldCheck },
    { title: "Universal Health Accords", desc: "Corporate healthcare indemnity covering hospitalization, specialized surgical procedures, and full family clinical support.", icon: Heart },
    { title: "Continuous Technical Bootcamps", desc: "Fully funded certifications on heavy segment crane operations, M80 concrete formulations, and safety metrics.", icon: GraduationCap }
  ];

  // Drag and drop mock files handling
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFormCV(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormCV(e.target.files[0]);
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formPhone) return;
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setApplyingJob(null);
      setFormName("");
      setFormEmail("");
      setFormPhone("");
      setFormCV(null);
    }, 4000);
  };

  return (
    <div id="careers-page" className="py-24 bg-white text-brand-blue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-orange/10 border border-brand-orange/30 px-3.5 py-1.5 rounded-sm mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
            <span className="text-brand-orange font-mono text-xs uppercase tracking-widest font-bold">Work With Us</span>
          </div>
          <h2 className="text-4xl font-extrabold text-brand-blue font-display tracking-tight uppercase">
            Build the Nation's Backbone
          </h2>
          <p className="mt-3 text-sm text-gray-500 leading-relaxed">
            Join an elite engineering crew creating modern bridges, trans-state expressways, and highline precast yards under exemplary safety records.
          </p>
        </div>

        {/* WORKER BENEFITS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {benefits.map((benefit, idx) => (
            <div 
              key={idx} 
              className="bg-brand-gray/40 border border-gray-100 p-8 rounded-sm hover:shadow-md transition-shadow"
            >
              <div className="bg-brand-orange text-white w-12 h-12 rounded-sm flex items-center justify-center mb-6 shadow-md">
                <benefit.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-brand-blue">{benefit.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed mt-2">{benefit.desc}</p>
            </div>
          ))}
        </div>

        {/* RECRUITMENT AND JOB OPENINGS DIVISOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left panel: active listings */}
          <div className="lg:col-span-8 space-y-4">
            <div className="border-b border-gray-200 pb-4 mb-6">
              <h3 className="text-2xl font-black font-display text-brand-blue uppercase">Active Professional Openings</h3>
              <span className="text-gray-400 font-mono text-xs uppercase tracking-widest mt-1 block">Continuous Intake / Apply directly</span>
            </div>

            {JOB_OPENINGS.map((job) => {
              const isExpanded = expandedJobId === job.id;
              return (
                <div 
                  key={job.id}
                  className="border border-gray-200 rounded-sm bg-white overflow-hidden transition-all duration-300"
                >
                  {/* Job Header Strip */}
                  <div 
                    onClick={() => setExpandedJobId(isExpanded ? null : job.id)}
                    className="p-6 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-brand-gray/30 transition-colors"
                  >
                    <div>
                      <span className="bg-brand-blue-accent/15 text-brand-blue-accent text-[9px] uppercase font-mono tracking-widest px-2 py-0.5 font-bold rounded-sm">
                        {job.department}
                      </span>
                      <h4 className="text-lg font-extrabold text-brand-blue font-display uppercase tracking-wide mt-2">
                        {job.title}
                      </h4>
                      
                      {/* Subtitles icons metadata */}
                      <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-500 font-mono">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3.5 h-3.5 text-brand-orange" />
                          <span>{job.location}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Briefcase className="w-3.5 h-3.5 text-brand-orange" />
                          <span>Experience: {job.experience}</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3.5 h-3.5 text-brand-orange" />
                          <span>Type: {job.type}</span>
                        </span>
                      </div>
                    </div>

                    <button
                      className="shrink-0 text-xs font-bold font-mono tracking-wider text-brand-orange border border-brand-orange px-4 py-2 hover:bg-brand-orange hover:text-white transition-all rounded-sm uppercase text-center"
                    >
                      {isExpanded ? "Collapse Specifications" : "View Application Specs"}
                    </button>
                  </div>

                  {/* Expandable specs writeup */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-brand-gray/35 border-t border-gray-100 overflow-hidden"
                      >
                        <div className="p-6 space-y-6">
                          <div>
                            <h5 className="text-[10px] text-gray-400 font-mono uppercase tracking-widest font-bold mb-2">Role overview</h5>
                            <p className="text-xs text-gray-600 leading-relaxed font-light">{job.description}</p>
                          </div>

                          {/* Requirements list */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                              <h5 className="text-[10px] text-brand-orange font-mono uppercase tracking-widest font-bold mb-3">Key Qualifications</h5>
                              <ul className="space-y-2 text-xs text-gray-600">
                                {job.requirements.map((req, idx) => (
                                  <li key={idx} className="flex items-start space-x-1.5">
                                    <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mt-1.5 shrink-0" />
                                    <span>{req}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Responsibilities list */}
                            <div>
                              <h5 className="text-[10px] text-brand-blue-accent font-mono uppercase tracking-widest font-bold mb-3">Core Responsibilities</h5>
                              <ul className="space-y-2 text-xs text-gray-600">
                                {job.responsibilities.map((res, idx) => (
                                  <li key={idx} className="flex items-start space-x-1.5">
                                    <span className="w-1.5 h-1.5 bg-brand-blue-accent rounded-full mt-1.5 shrink-0" />
                                    <span>{res}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-gray-100 flex justify-end">
                            <button
                              onClick={() => setApplyingJob(job)}
                              className="bg-brand-orange hover:bg-brand-orange-hover text-white px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-sm cursor-pointer shadow-md"
                            >
                              Apply to Role Now
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right panel: culture summary cards */}
          <div className="lg:col-span-4 bg-brand-blue text-white p-6 rounded-sm shadow-xl border-l-4 border-brand-orange space-y-6">
            <h3 className="font-bold text-lg font-display uppercase tracking-wider text-white">Why Join Our Yard?</h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-semibold">1. Uncompromising HSE Controls</h4>
                <p className="text-xs text-gray-300 leading-relaxed mt-1">Our construction yards feature real-time stress testing, weather monitors, and automated alerts to protect all crew lives.</p>
              </div>
              <div className="border-t border-brand-blue-light/50 pt-4">
                <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-semibold">2. Cutting-edge Heavy Machinery</h4>
                <p className="text-xs text-gray-300 leading-relaxed mt-1">Train and deploy with elite German slipform paving crews and automated concrete steam-curing casting centers.</p>
              </div>
              <div className="border-t border-brand-blue-light/50 pt-4">
                <h4 className="text-xs text-brand-orange font-mono uppercase tracking-widest font-semibold">3. Career Escalations</h4>
                <p className="text-xs text-gray-300 leading-relaxed mt-1">Outstanding safety records trigger immediate annual retention bonuses alongside rapid tier promotion programs.</p>
              </div>
            </div>

            <div className="bg-brand-blue-dark/50 border border-brand-blue-light/50 p-4 rounded-sm">
              <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Direct HR Helpline</span>
              <span className="block text-white font-bold font-mono mt-1">+1-800-HR-PNE-CORP</span>
              <span className="block text-[10px] text-gray-400 mt-1">careers@pnenterprises.com</span>
            </div>
          </div>
        </div>

        {/* APPLYING DIALOG MODAL POPUP */}
        <AnimatePresence>
          {applyingJob && (
            <div className="fixed inset-0 bg-black/80 z-50 overflow-y-auto flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-xs max-w-lg w-full text-brand-blue shadow-2xl relative overflow-hidden"
              >
                {/* Header banner top bar */}
                <div className="bg-brand-blue text-white p-6 relative">
                  <span className="text-[10px] text-brand-orange font-mono uppercase tracking-widest font-bold">HR Intake Division</span>
                  <h3 className="text-xl font-bold font-display uppercase tracking-wide mt-1">Application for:</h3>
                  <span className="block text-sm font-semibold text-gray-300 truncate mt-1">{applyingJob.title}</span>
                  
                  <button
                    onClick={() => {
                      setApplyingJob(null);
                      setIsSubmitted(false);
                    }}
                    className="absolute top-4 right-4 text-white hover:text-brand-orange text-lg font-mono font-bold w-8 h-8 rounded-full bg-white/10 flex items-center justify-center cursor-pointer"
                  >
                    ×
                  </button>
                </div>

                {/* Form state fields or Success view */}
                <div className="p-6 sm:p-8">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-brand-orange/15 border border-brand-orange/45 p-6 rounded-sm text-center text-brand-orange flex flex-col justify-center items-center"
                    >
                      <CheckCircle2 className="w-12 h-12 mb-2 animate-bounce text-brand-orange" />
                      <h4 className="font-extrabold uppercase font-mono text-sm tracking-wide">Application Dossier Received</h4>
                      <p className="text-xs text-gray-600 mt-3.5 leading-relaxed">
                        Excellent {formName}! Your structural resume files have been logged into our hiring pipeline. Our HR Unit will schedule credentials verification on your provided email ({formEmail}) shortly.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleApplySubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">Your Full Name *</label>
                        <input 
                          type="text" 
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="w-full bg-brand-gray/80 border border-gray-200 rounded-sm p-2.5 text-xs focus:border-brand-orange focus:outline-none focus:bg-white"
                          placeholder="e.g. Er. Dev Verma"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">Email Address *</label>
                          <input 
                            type="email" 
                            required
                            value={formEmail}
                            onChange={(e) => setFormEmail(e.target.value)}
                            className="w-full bg-brand-gray/80 border border-gray-200 rounded-sm p-2.5 text-xs focus:border-brand-orange focus:outline-none focus:bg-white"
                            placeholder="name@gmail.com"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1">Contact Phone *</label>
                          <input 
                            type="tel" 
                            required
                            value={formPhone}
                            onChange={(e) => setFormPhone(e.target.value)}
                            className="w-full bg-brand-gray/80 border border-gray-200 rounded-sm p-2.5 text-xs focus:border-brand-orange focus:outline-none focus:bg-white"
                            placeholder="+91-987-654-3210"
                          />
                        </div>
                      </div>

                      {/* Drag & Drop Visual Resume File Picker */}
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400 uppercase tracking-widest mb-1.5">Upload CV / Resume (PDF, Word) *</label>
                        
                        <div
                          onDragOver={handleDragOver}
                          onDragLeave={handleDragLeave}
                          onDrop={handleDrop}
                          className={`border-2 border-dashed rounded-sm p-5 text-center cursor-pointer transition-all ${
                            dragOver 
                              ? "border-brand-orange bg-brand-orange/5" 
                              : formCV 
                                ? "border-brand-blue-accent bg-brand-blue-accent/5" 
                                : "border-gray-200 bg-gray-50 hover:bg-gray-100"
                          }`}
                        >
                          <input 
                            type="file" 
                            id="cv-file"
                            className="hidden"
                            accept=".pdf,.doc,.docx"
                            onChange={handleFileChange}
                          />
                          <label htmlFor="cv-file" className="cursor-pointer">
                            {formCV ? (
                              <div className="flex flex-col items-center">
                                <FileText className="w-8 h-8 text-brand-blue-accent mb-2" />
                                <span className="text-xs font-semibold text-brand-blue truncate max-w-xs">{formCV.name}</span>
                                <span className="text-[10px] text-gray-400 mt-1">{(formCV.size / 1024 / 1024).toFixed(2)} MB • Click or Drag to replace</span>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center">
                                <Upload className="w-8 h-8 text-gray-300 mb-2 group-hover:text-brand-orange" />
                                <span className="text-xs font-medium text-gray-500">Drag & Drop Resume File Here</span>
                                <span className="text-[10px] text-gray-400 mt-1">or browse files to select</span>
                              </div>
                            )}
                          </label>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-3.5 rounded-sm font-bold uppercase tracking-wider text-xs shadow-lg hover:shadow-brand-orange/20 flex items-center justify-center space-x-2 cursor-pointer mt-4"
                      >
                        <span>Dispatch Application Dossier</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>

                <div className="bg-brand-gray border-t border-gray-200 p-4 flex justify-end">
                  <button
                    onClick={() => {
                      setApplyingJob(null);
                      setIsSubmitted(false);
                    }}
                    className="bg-brand-blue hover:bg-brand-blue-light text-white px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-sm cursor-pointer"
                  >
                    Close Portal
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
