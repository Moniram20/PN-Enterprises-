import React from "react";
import { 
  Layers, 
  Factory, 
  Route, 
  Plane, 
  Home, 
  Navigation,
  Award,
  ShieldCheck,
  TrendingUp,
  Cpu,
  Clock,
  ThumbsUp,
  Wrench,
  Hammer
} from "lucide-react";

interface ServiceIconProps {
  name: string;
  className?: string;
}

export default function ServiceIcon({ name, className = "w-6 h-6" }: ServiceIconProps) {
  switch (name) {
    case "Bridge":
      // Let's render a custom elegant bridge SVG
      return (
        <svg 
          className={className} 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M3 20c3-3 6-3 9-3s6 0 9 3" />
          <path d="M3 13h18" />
          <path d="M5 13v4" />
          <path d="M19 13v4" />
          <path d="M12 17v-4" />
          <path d="M8 13V8c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2v5" />
        </svg>
      );
    case "Grid":
      return <Layers className={className} />;
    case "Milestone":
      return <Route className={className} />;
    case "Plane":
      return <Plane className={className} />;
    case "Home":
      return <Home className={className} />;
    case "Compass":
      return <Navigation className={className} />;
    
    // Core qualities icons
    case "engineers":
      return <Cpu className={className} />;
    case "equipment":
      return <Factory className={className} />;
    case "quality":
      return <Award className={className} />;
    case "safety":
      return <ShieldCheck className={className} />;
    case "delivery":
      return <Clock className={className} />;
    case "approved":
      return <ThumbsUp className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "Hammer":
      return <Hammer className={className} />;
    default:
      return <Layers className={className} />;
  }
}
