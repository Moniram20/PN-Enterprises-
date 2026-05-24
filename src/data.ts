export interface Service {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  features: string[];
  benefits: string[];
  projects: string[];
}

export interface Project {
  id: string;
  title: string;
  location: string;
  category: "Bridges" | "Roads" | "Airports" | "Industrial" | "Civil";
  client: string;
  value: string;
  timeline: string;
  status: "Completed" | "Ongoing" | "Upcoming";
  image: string;
  description: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  company: string;
  feedback: string;
  rating: number;
  image: string;
}

export interface Machinery {
  id: string;
  name: string;
  category: string;
  count: number;
  image: string;
  specifications: string[];
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  experience: string;
  type: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  experience: string;
  image: string;
  bio: string;
}

export const SERVICES: Service[] = [
  {
    id: "bridge-construction",
    title: "Bridge Construction",
    description: "Multi-span flyovers, cable-stayed structures, and segmental viaducts constructed over complex terrains.",
    longDescription: "PN Enterprises is a recognized leader in bridge engineering. We construct robust multi-span elevated structures, high-integrity flyovers, segmental river bridges, and specialized cable-stayed structures. Our team integrates advanced pre-casting with heavy-lifting technology to execute operations safely over dense urban tracks and active rail networks.",
    icon: "Bridge",
    image: "https://images.unsplash.com/photo-1545558014-8687977e90a1?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Segmental and cantilever bridge construction methodologies",
      "Specialized piling systems in marine and subterranean environments",
      "Stress tensioning and load-testing configurations",
      "Seismic restraint and dampening systems integration"
    ],
    benefits: [
      "High architectural durability with a 100+ year service life design",
      "Minimized local disruption through pre-cast launching structures",
      "Compliance with rigorous international structure standards (AASHTO/IRC)"
    ],
    projects: ["The Ganga River Segmental Flyover", "Eastern Railway Overbridge Complex"]
  },
  {
    id: "girder-manufacturing",
    title: "Girder Manufacturing",
    description: "State-of-the-art precast pre-stressed heavy concrete girder casting and steam curing facilities.",
    longDescription: "Our bespoke precast yards manufacture high-precision prestressed box-girders, I-girders, and pretensioned beams. With controlled environments and advanced steam-curing systems, we achieve exceptional compressive strengths rapidly. This internal source powers our rapid bridge and highway execution timelines.",
    icon: "Grid",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Controlled steam curing for rapid, high compressive strength development",
      "High-tensile steel strand prestressing and physical testing",
      "Strict dimensional tolerance guidelines within ±2mm limits",
      "Capacity to produce girders of weights up to 180 Metric Tons"
    ],
    benefits: [
      "Guaranteed structural concrete density and crack resistance",
      "Reliable and continuous supply line for high-volume rapid assembly projects",
      "Rigid multi-stage quality checks directly at the casting yard"
    ],
    projects: ["Metropolitan High-Line Girder Fabrication", "National Expressway Slabs Yard"]
  },
  {
    id: "highway-construction",
    title: "Highway Development",
    description: "Multi-lane expressways, concrete paving, structural earthworks, and standard asphalt arterial roads.",
    longDescription: "We design and engineer high-speed transport networks, multi-lane highways, and access-controlled expressways. From heavy structural earthworks and sub-base stabilization to final smart-tolling integration, we implement durable pavements built for massive traffic-rate projections and diverse axial load configurations.",
    icon: "Milestone",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Automatic slip-form concrete road paving tech",
      "Advanced geo-synthetic subgrade reinforcement",
      "Heavy drainage structures, culverts, and safe underpasses",
      "Sustainable cold-mix asphalt recycling techniques"
    ],
    benefits: [
      "Unequaled pavement flatness and riding quality indexes",
      "Substantially reduced vehicular water-logging risk with specialized grading",
      "Eco-approved methodologies reducing construction carbon footprint"
    ],
    projects: ["Grand Eight-Lane National Expressway Corridor", "Coastal Bypass and Drainage Network"]
  },
  {
    id: "airport-infrastructure",
    title: "Airport Infrastructure",
    description: "Heavy-duty runways, terminal foundation engineering, taxiways, and specialized aviation aprons.",
    longDescription: "We deliver highly critical, specialized airport landslide and airside infrastructure. This includes robust concrete runways engineered to withstand landing forces of wide-body aircraft, taxiways, modern terminal foundations, drainage conduits, and secure perimeter protection installations.",
    icon: "Plane",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Cat-III runways grading and high-density landing zone concrete",
      "Modern runway visual lighting and safe electrical conduits",
      "Massive earthen grading and high-velocity runway water drainage systems",
      "Airport security visual zoning construction"
    ],
    benefits: [
      "Safe and durable taxiway surfaces preventing FOD (Foreign Object Debris)",
      "Strict runway alignment engineering down to millimetric tolerances",
      "Round-the-clock coordination allowing works near active airfields safely"
    ],
    projects: ["International Gateway Airfield - Runway Expansion", "State Civil Airport Taxiway Construction"]
  },
  {
    id: "industrial-camp-setup",
    title: "Industrial Camp Setup",
    description: "Self-contained pre-fabricated container camps, site offices, catering halls, and heavy living quarters.",
    longDescription: "Our rapid-deployment industrial housing solutions are designed to host hundreds of workers and executives on-site. We construct high-durability modular pre-fabricated units, complete with green water treatment, reliable localized power plants, dynamic site offices, health clinics, and industrial dining structures.",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Fully modular, rapid-erect sandwich panel structural units",
      "Off-grid safe water treatment and robust power generation backups",
      "Ergonomic, heat-insulated construction optimized for harsh environments",
      "Recreational zones, automated digital medical rooms, and dynamic offices"
    ],
    benefits: [
      "Rapid assembly from design to occupancy in less than 30 business days",
      "Meets international labor housing compliance and environmental mandates",
      "Highly re-deployable structure blocks that can be shifted post-project"
    ],
    projects: ["Northern Mining Sector Executive Camps", "Highway-Yard Workers Living Township"]
  },
  {
    id: "road-construction",
    title: "Arterial Road Construction",
    description: "Critical state corridors, urban links, smart paving, drainage networks, and intersection designs.",
    longDescription: "Beyond mega expressways, we construct vital urban and rural link roads. Our expertise spans state roads, heavy industrial park linkages, smart roundabouts, signalized intersection geometry modeling, and micro-drainage engineering to safeguard critical links.",
    icon: "Compass",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Dense Bituminous Macadam (DBM) layout",
      "Precast concrete storm-water side drains",
      "Highly visible retroreflective road markings and safe signage",
      "Heavy load-bearing industrial park connector layouts"
    ],
    benefits: [
      "Significantly improved rural connectivity enabling active regional trade",
      "Reduced long-term asphalt maintenance costs through specialized sealants",
      "Built-in crash barrier structures reducing highway accidents"
    ],
    projects: ["Metropolitan Arterial Link Road Stage 2", "Valley Loop Road & Structural Retrofitting"]
  },
  {
    id: "bridge-repair",
    title: "Bridge Repair & Rehabilitation",
    description: "Structural rehabilitation, fatigue strengthening, carbon-fiber wrapping, and elastomeric bearing replacements.",
    longDescription: "PN Enterprises private limited provides specialized structural rehabilitation and repair services for critical bridges, viaducts, and segmental crossings. Our elite engineers leverage non-destructive mapping, CFRP wrapping, and hydraulic lifting units to restore full structural limits with no traffic delay.",
    icon: "Wrench",
    image: "https://images.unsplash.com/photo-1545558014-8687977e90a1?auto=format&fit=crop&w=1200&q=80",
    features: [
      "High-pressure epoxy injection concrete healing",
      "Carbon-fiber reinforced polymer (CFRP) wrapping checks",
      "Hydraulic bearing lifting and structural replacements",
      "Deep cathodic rust protection protocols"
    ],
    benefits: [
      "Extends life expectancy of major bridges by 30+ years",
      "Elevates local safety margins and dynamic design strength",
      "Executed during non-intrusent off-peak traffic hours"
    ],
    projects: ["Metropolitan Structural Overpass Re-Casing", "State Flyover Concrete Retrofit"]
  },
  {
    id: "excavation-grading",
    title: "Excavation & Structural Grading",
    description: "Site deep excavations, land clearing, earthworks, sub-base compaction, and GPS-guided grade stabilization.",
    longDescription: "PN Enterprises private limited delivers high-precision site deep excavations, land clearing, structural earthworks, and subgrade compaction. Equipped with GPS-guided heavy excavator fleets and automatic rollers, we control every slope level to achieve extreme civil load capacities.",
    icon: "Hammer",
    image: "https://images.unsplash.com/photo-1579684381222-1db3aa4bebf0?auto=format&fit=crop&w=1200&q=80",
    features: [
      "Precision GPS trenching and foundation excavating",
      "Controlled site clearance and massive earthwork balancing",
      "High-density dynamic subgrade compaction monitoring",
      "Slope safety stabilization and concrete retaining slabs"
    ],
    benefits: [
      "Secures zero foundation settlement risk across unstable terrains",
      "Minimizes soil shear with advanced geothermal compacts",
      "Delivered with zero subcontractor delays through our in-house fleet"
    ],
    projects: ["North Resource Basin Site Excavation Corridor", "Expressway Alignment Subgrade Compaction Works"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "ganga-elevated-corridor",
    title: "Ganga Segmental Elevated Corridor",
    location: "Patna, India",
    category: "Bridges",
    client: "State Road Development Corporation Limited",
    value: "$142 Million USD",
    timeline: "36 Months",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1549429402-dd446960ae9a?auto=format&fit=crop&w=1200&q=80",
    description: "An ambitious 4.8 km segmental concrete flyover designed to ease critical urban gridlocks. Crafted with precast balance-cantilever technology, it clears extensive active rail systems.",
    highlights: [
      "Engineered with 186 high-density spans",
      "Launched using our advanced 120-Ton Bridge Girder Launching gantry",
      "Zero railway service disruptions during launching sequences",
      "Received National Infrastructure Safety Award for outstanding HSE practices"
    ]
  },
  {
    id: "national-expressway-8",
    title: "National Industrial Expressway Section 8",
    location: "Western Route",
    category: "Roads",
    client: "National Highways & Infrastructure Development Authority",
    value: "$210 Million USD",
    timeline: "42 Months",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    description: "A 62 km high-speed eight-lane expressway using modern slip-form concrete paving. Includes 4 flyovers, 18 minor bridges, and integrated solar-powered emergency toll boxes.",
    highlights: [
      "Paving 22,000 Metric Tons of concrete weekly",
      "Underpass systems for safe local agricultural transport crossing",
      "Telemetry and wildlife eco-duct passage underpasses",
      "92% structural progress completed six months ahead of schedule"
    ]
  },
  {
    id: "international-gateway-airside",
    title: "International Airport Runway & Taxiways",
    location: "South Metro",
    category: "Airports",
    client: "Federal Aviation & Civil Infrastructure Bureau",
    value: "$95 Million USD",
    timeline: "24 Months",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    description: "Complete airside infrastructure upgrade involving heavy-duty runway overlays, taxilane structure widening, and CAT-III grade instrument landing drainage system installations.",
    highlights: [
      "High-density rigid unreinforced dowel slab paving",
      "Upgraded LED runway edge lighting layout via high-grade insulated conduits",
      "Executed in limited night window schedules with zero active airfield delay",
      "Fully certified for Boeing 777-300ER and Airbus A350 aircraft limits"
    ]
  },
  {
    id: "mega-civil-mining-camps",
    title: "Mega Mining Site Executive Camps Layout",
    location: "North Desert Basin",
    category: "Industrial",
    client: "Global Mineral & Mining Conglomerate",
    value: "$48 Million USD",
    timeline: "14 Months",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=1200&q=80",
    description: "Establishment of a self-sustaining prefabricated executive city housing 1,200 staff. Included full civil earthworks, sewage plants, high-spec site offices, and leisure domes.",
    highlights: [
      "Assembled 450 prefabricated high-spec modules in 100 working days",
      "Integrated 500kW rooftop off-grid solar systems backing local grids",
      "Eco-friendly zero-liquid-discharge water recycling plant built-in",
      "Fully wind-and-sand insulated for climate extremes exceeding 50°C"
    ]
  },
  {
    id: "highway-bypass-connector",
    title: "Capital Bypass Bridge & Cloverleaf Interchange",
    location: "Central Capital District",
    category: "Roads",
    client: "Ministry of Highways & Transport Solutions",
    value: "$85 Million USD",
    timeline: "30 Months",
    status: "Upcoming",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
    description: "A futuristic Cloverleaf grade-separator intersection coupled with a 1.2km structural pre-stressed concrete connector bridge to bypass dense metropolitan arterial bottlenecks.",
    highlights: [
      "Casting and launching of 140 concrete I-girders",
      "High-durability noise reduction barriers for adjacent living areas",
      "Underpass systems with digital CCTV drainage sensors",
      "Commencing construction phase Q3 2026"
    ]
  },
  {
    id: "girder-manufacturing-yard-metro",
    title: "High-Line Prestressed Girder Production Center",
    location: "Industrial Yard Complex",
    category: "Industrial",
    client: "Municipal Rail-Metro Transport Board",
    value: "$38 Million USD",
    timeline: "Continuous Production",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    description: "State-of-the-art civil concrete pre-casting center producing highly complex box-girders and pier caps for rapid city-grade elevated metro networks.",
    highlights: [
      "Features 4 major automated production lines running steam curing",
      "Delivered over 1,200 heavy-grade metro girders to date safely",
      "Real-time ultrasonic testing of cast steel structural stress parameters",
      "Accredited ISO-9001 quality seal with flawless rating standards"
    ]
  }
];

export const MACHINERY: Machinery[] = [
  {
    id: "crawler-crane-heavy",
    name: "SANY SCC3200A Crawler Crane",
    category: "Heavy Lifting",
    count: 8,
    image: "https://images.unsplash.com/photo-1495539406079-a8623ad161aa?auto=format&fit=crop&w=600&q=80",
    specifications: [
      "Maximum Boom Capacity: 320 Metric Tons",
      "Maximum Boom Length: 86 Meters",
      "Usage: Heavy pier casting and bridge girder positioning"
    ]
  },
  {
    id: "segment-assembler-launcher",
    name: "Self-Propelled Girder Launching Gantry",
    category: "Bridge Assembly",
    count: 4,
    image: "https://images.unsplash.com/photo-1535732820275-9ffd998cac22?auto=format&fit=crop&w=600&q=80",
    specifications: [
      "Span Capability: Up to 50-meter concrete structures",
      "Weight Lifting Class: 180 Metric Tons load",
      "Usage: Cable segmental bridge spans and high-line highway erections"
    ]
  },
  {
    id: "excavator-crawler-large",
    name: "CAT 349D2 Heavy Excavator",
    category: "Earthworks",
    count: 24,
    image: "https://images.unsplash.com/photo-1579684381222-1db3aa4bebf0?auto=format&fit=crop&w=600&q=80",
    specifications: [
      "Operating Weight: 48,200 kg",
      "Bucket Capacity: 3.2 m³",
      "Usage: Heavy site mass excavation and sub-base rock slicing"
    ]
  },
  {
    id: "paving-slipform",
    name: "WIRTGEN SP94 Concrete Slipform Paver",
    category: "Highway Paving",
    count: 3,
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    specifications: [
      "Paving Width limits: 3.5m to 12.0m wide",
      "Paving Thickness class: up to 450 mm",
      "Usage: Continuous monolithic expressway paving operations"
    ]
  },
  {
    id: "roller-compactor",
    name: "HAMM 3411 Road Roller Compactor",
    category: "Surface Compaction",
    count: 18,
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=600&q=80",
    specifications: [
      "Operating weight: 11,300 kg",
      "Drum width: 2,140 mm",
      "Usage: Asphalt course compaction and base soil rolling"
    ]
  },
  {
    id: "dump-truck-heavy",
    name: "VOLVO FMX 440 Heavy Tipper Truck",
    category: "Logistics",
    count: 45,
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80",
    specifications: [
      "Engine power: 440 hp",
      "Gross mass rating: 31,000 kg",
      "Usage: High-volume aggregate and wet concrete haulage"
    ]
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2006",
    title: "Founding & Road Grading Entry",
    description: "PN Enterprises was incorporated as a regional road grading contractor, executing municipal bypass paths."
  },
  {
    year: "2011",
    title: "Bridge Division Launch & Precasting",
    description: "Expanded our structural capacity by investing in our first heavy concrete precasting yard and river-bridge piling rigs."
  },
  {
    year: "2016",
    title: "National Highway Milestones",
    description: "Qualified for federal infrastructure bids, partnering with NHIDCL to build multi-lane expressway layouts."
  },
  {
    year: "2020",
    title: "Metro Girders & Airside Certification",
    description: "Launched state-of-the-art steam curing yards and successfully paved Class-CAT III aviation runways representing international standards."
  },
  {
    year: "2023",
    title: "Mega Segmental Structures",
    description: "Constructed our largest elevated flyover spanning 4.8 km with zero safety incidents in dense metropolitan zones."
  },
  {
    year: "2026",
    title: "Pioneering Smart Civil & Global Standards",
    description: "Evolved into an eco-conscious engineering conglomerate, utilizing recycled asphalt and smart structural telemetry across key state projects."
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Praveen Thori",
    role: "Founder of Company",
    experience: "25 Years Experience",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
    bio: "Praveen Thori is the visionary founder of PN Enterprises private limited. Under his exceptional leadership and technical guidelines, the corporation has evolved from a state-level grading team into a premier Tier-1 civil infrastructure giant."
  },
  {
    name: "Er. Rajesh K. Tamang",
    role: "Chief Projects Officer",
    experience: "24 Years Experience",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    bio: "Specialist in segmental bridges and highline launching equipment. Managed massive multi-span flyover alignments across high-density city locations and sensitive zones."
  },
  {
    name: "Dr. Ananya P. Roy",
    role: "Technical Director",
    experience: "20 Years Experience",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bio: "Ph.D. in High-performance Concrete Technology. Leads our precast box-girder testing labs, ensuring dimensional accuracy and steam-curing excellence."
  },
  {
    name: "Col. Vikram S. Rathore (Retd.)",
    role: "Director of Safety (HSE)",
    experience: "18 Years Experience",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    bio: "Retired military logistics commander who directs industrial health, safety protocols, and ISO compliance across active machinery zones."
  }
];

export const CLIENTS = [
  { name: "National Highways Authority (NHAI)", logoText: "NHAI", type: "Government" },
  { name: "State Bridge Construction Corp (SBCC)", logoText: "SBCC", type: "Government" },
  { name: "Ministry of Civil Aviation & Aprons", logoText: "MCA", type: "Government" },
  { name: "Rail-Metro Transport Authority Ltd", logoText: "RMTAL", type: "Government" },
  { name: "Apex Mineral & Mining Conglomerate", logoText: "AMMC", type: "Corporate" },
  { name: "L&T Infrastructure Projects (JV Partner)", logoText: "L&T JV", type: "Corporate" },
  { name: "Central Railway Infrastructure Board", logoText: "CRIB", type: "Government" },
  { name: "Metropolitan Development Authority", logoText: "MDA", type: "Government" }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Shri V. S. Chauhan",
    designation: "Chief Resident Engineer",
    company: "State Road Development Board",
    feedback: "The segmental river flyover built by PN Enterprises was completed 4 months ahead of schedule. Their precast girder quality is outstanding, and their launching operations over railway lines are a masterclass of engineering planning.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t2",
    name: "David Sterling",
    designation: "VP Infrastructure Developments",
    company: "Apex Mining Corp Ltd",
    feedback: "Setting up a worker city in the dry North Basin was a major headache for us until PN Enterprises took the EPC bid. Their modular camp was fully active, insulated, and supplying its own water and solar energy in just weeks.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "t3",
    name: "Ms. Neha J. Shah",
    designation: "Consultant (Airside Engineering)",
    company: "Federal Civil Aviation Agency",
    feedback: "Paving heavy CAT-III aviation runways while operating terminal taxiways is intensely regulated. PN Enterprises executed premium unreinforced slab pavements with zero security or FOD incidents. Brilliant contractor.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "senior-bridge-engineer",
    title: "Senior Bridge Design & Launching Engineer",
    department: "Heavy Bridges Division",
    location: "Corporate Office & Projects Site",
    experience: "10-15 Years",
    type: "Full-Time",
    description: "We are seeking an elite structural engineer to supervise segmental launching gantries, pier post-tensioning sequences, and multi-span girder positioning operations.",
    requirements: [
      "Bachelor's / Master's degree in Civil or Structural Engineering",
      "Proven history supervising dynamic beam launchers or cable stayed spans",
      "In-depth standard comprehension of IRC:24 and AASHTO design specifications",
      "Proficiency with STAAD.Pro or Midas Civil bridge structures modeling software"
    ],
    responsibilities: [
      "Direct technical site casting alignments and cable layout tension levels",
      "Ensure structural casting complies with strict dimensional margins within ±2mm tolerances",
      "Liaise with Client structural inspectors and government engineering boards",
      "Direct safety scaffolding and crawler cranes rig configurations"
    ]
  },
  {
    id: "safety-manager-hse",
    title: "Senior Safety Manager (HSE Compliance)",
    department: "Health, Safety & Environment",
    location: "Expressway Project Yards Office",
    experience: "8-12 Years",
    type: "Full-Time",
    description: "Looking for an expert visual safety controller to enforce high-intensity safety codes across active concrete slipform paving operations, crawler crane sites, and precasting yards.",
    requirements: [
      "Degree or Diploma in Industrial Safety from recognized state institutes",
      "NEBOSH IGC Certificate with top marks",
      "Experience conducting risk assessments in multi-ton lifting zones",
      "Experience managing heavy industrial transport and crane signal teams"
    ],
    responsibilities: [
      "Conduct daily tool-box briefs and secure hazard exclusion barriers on active lanes",
      "Inspect heavy crawlers, precasting hydraulic frames and steam lines safely",
      "Document safety telemetry audit charts and report weekly metrics to Project Directors",
      "Deliver proactive mock rescue drills and safety awareness camps for workers"
    ]
  },
  {
    id: "precast-yard-manager",
    title: "Precast Concrete Yard Manager / Quality Lead",
    department: "Precasting & Girders Fab",
    location: "Metro Girders Casting Center",
    experience: "7-10 Years",
    type: "Full-Time",
    description: "Manage high-volume steam curing yards producing prestressed precast concrete box-girders and pier structures for railway flyovers.",
    requirements: [
      "B.Tech in Civil Engineering or Materials Science",
      "Specialist in concrete mix design optimization (M60 to M80 grades)",
      "Strong competence of high-stress steam curing equipment",
      "Familiarity with non-destructive ultrasonic and concrete core pressure test methods"
    ],
    responsibilities: [
      "Supervise daily concrete materials batching and mold preparation schedules",
      "Enforce precise curing steam temperatures to guarantee rapid load-bearing compression strength",
      "Document rigorous casting logs tracking batch numbers with test result specimens",
      "Coordinate with heavy modular flatbed truck logistics for structural girder transportation"
    ]
  }
];

export const FAQS = [
  {
    q: "Is PN Enterprises accredited for heavy government tenders?",
    a: "Yes, PN Enterprises holds a Class-A Tier 1 Government Approved infrastructure builder credential. We are actively registered on state and federal e-procurement networks and can bid on projects of unlimited value directly as single EPC contractors or strategic JV leaders."
  },
  {
    q: "Do you manufacture your own girders, or do you source them?",
    a: "We cast 100% of our pre-stressed concrete girders inside our proprietary state-of-the-art steam-curing casting centers. This self-contained supply chain guarantees dimensional accuracy within ±2mm and safeguards our projects against concrete raw material delays."
  },
  {
    q: "How does the company guarantee on-site worker safety?",
    a: "Under our military-directed HSE board, we maintain an unyielding 'Zero Harms' framework. All active bridge-launching and expressway zones feature rigid barrier separations, real-time weather stations, and systematic safety audits, which has led to our record 12 million safe works-hours past."
  },
  {
    q: "What regions do you operate and build in?",
    a: "Currently, our primary focus centers on high-velocity state and national corridors, municipal metropolitan bypass setups, and heavy industrial resources townships. We maintain rapid-deployment logistical capability to set up self-reliant camps anywhere globally."
  }
];
