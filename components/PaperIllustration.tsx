"use client";

import { motion } from "framer-motion";

interface PaperIllustrationProps {
  paperId: string;
  className?: string;
}

export default function PaperIllustration({ paperId, className = "" }: PaperIllustrationProps) {
  const Illustration = illustrations[paperId] || DefaultIllustration;
  return (
    <div className={`relative w-full h-full flex items-center justify-center ${className}`}>
      <Illustration />
    </div>
  );
}

function DefaultIllustration() {
  return (
    <svg viewBox="0 0 200 200" className="w-32 h-32 opacity-40">
      <circle cx="100" cy="100" r="60" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="8 4" />
      <circle cx="100" cy="100" r="8" fill="var(--primary)" opacity="0.5" />
    </svg>
  );
}

// Brain waves + UDE curves for EARS-UDE
function EarsUde() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Brain outline */}
      <ellipse cx="80" cy="80" rx="45" ry="50" fill="none" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" />
      <path d="M80 30 Q60 50 80 80 Q100 50 80 30" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.3" />
      {/* Sound waves */}
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M140 ${60 + i * 20} Q160 ${50 + i * 20} 180 ${60 + i * 20} Q200 ${70 + i * 20} 220 ${60 + i * 20}`}
          fill="none"
          stroke="var(--secondary)"
          strokeWidth="2"
          opacity={0.6 - i * 0.15}
          animate={{ pathLength: [0, 1] }}
          transition={{ duration: 2, delay: i * 0.3, repeat: Infinity, repeatType: "loop" }}
        />
      ))}
      {/* Neural connection dots */}
      {[{ x: 60, y: 60 }, { x: 100, y: 60 }, { x: 70, y: 100 }, { x: 90, y: 100 }].map((p, i) => (
        <motion.circle
          key={i} cx={p.x} cy={p.y} r="3" fill="var(--primary)"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

// Ocean waves with PINN grid
function OceanPinn() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Grid */}
      {[0, 1, 2, 3, 4].map((i) => (
        <line key={`h${i}`} x1="20" y1={30 + i * 25} x2="220" y2={30 + i * 25} stroke="var(--secondary)" strokeWidth="0.5" opacity="0.2" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={`v${i}`} x1={20 + i * 28.5} y1="30" x2={20 + i * 28.5} y2="130" stroke="var(--secondary)" strokeWidth="0.5" opacity="0.2" />
      ))}
      {/* Waves */}
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M20 ${70 + i * 20} Q60 ${55 + i * 20} 100 ${70 + i * 20} Q140 ${85 + i * 20} 180 ${70 + i * 20} Q200 ${55 + i * 20} 220 ${70 + i * 20}`}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="2"
          opacity={0.7 - i * 0.2}
          animate={{ d: [
            `M20 ${70 + i * 20} Q60 ${55 + i * 20} 100 ${70 + i * 20} Q140 ${85 + i * 20} 180 ${70 + i * 20} Q200 ${55 + i * 20} 220 ${70 + i * 20}`,
            `M20 ${70 + i * 20} Q60 ${85 + i * 20} 100 ${70 + i * 20} Q140 ${55 + i * 20} 180 ${70 + i * 20} Q200 ${85 + i * 20} 220 ${70 + i * 20}`,
          ]}}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse", delay: i * 0.4 }}
        />
      ))}
      {/* Pollutant dots */}
      {[{ x: 80, y: 60 }, { x: 120, y: 80 }, { x: 160, y: 65 }, { x: 100, y: 95 }].map((p, i) => (
        <motion.circle
          key={i} cx={p.x} cy={p.y} r="4" fill="var(--secondary)" opacity="0.4"
          animate={{ r: [4, 6, 4], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 2.5, delay: i * 0.6, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

// Oscillation waveform for PI-NODE-SR
function PinodeSr() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Hodgkin-Huxley style action potential */}
      <motion.path
        d="M20 100 L50 100 L55 95 L60 30 L70 120 L80 100 L110 100 L115 95 L120 30 L130 120 L140 100 L170 100 L175 95 L180 30 L190 120 L200 100 L220 100"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
      />
      {/* Baseline */}
      <line x1="20" y1="100" x2="220" y2="100" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" />
      {/* Scale bar */}
      <line x1="200" y1="30" x2="200" y2="50" stroke="var(--secondary)" strokeWidth="1.5" />
      <text x="205" y="42" fill="var(--muted-foreground)" fontSize="8" fontFamily="var(--font-mono)">mV</text>
    </svg>
  );
}

// Compartmental model for epidemiology
function EpidemiologicalSciml() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* SEIHQR compartments */}
      {["S", "E", "I", "H", "Q", "R"].map((label, i) => {
        const x = 30 + i * 36;
        const y = 80;
        return (
          <g key={label}>
            <motion.rect
              x={x - 14} y={y - 14} width="28" height="28" rx="6"
              fill="none" stroke="var(--primary)" strokeWidth="1.5"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            />
            <text x={x} y={y + 4} textAnchor="middle" fill="var(--primary)" fontSize="10" fontWeight="bold" fontFamily="var(--font-mono)">{label}</text>
            {i < 5 && (
              <line x1={x + 14} y1={y} x2={x + 22} y2={y} stroke="var(--secondary)" strokeWidth="1.5" markerEnd="url(#arrow)" />
            )}
          </g>
        );
      })}
      <defs>
        <marker id="arrow" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto">
          <path d="M0,0 L6,2 L0,4" fill="var(--secondary)" />
        </marker>
      </defs>
      {/* Neural network overlay */}
      <path d="M100 40 Q120 30 140 40" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.3" strokeDasharray="3 3" />
    </svg>
  );
}

// Supply chain / bullwhip
function BullOde() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Amplifying wave (bullwhip) */}
      <motion.path
        d="M20 80 Q40 70 60 80 Q80 95 100 80 Q120 55 140 80 Q160 115 180 80 Q200 30 220 80"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, repeatType: "loop" }}
      />
      {/* Dampened UDE wave */}
      <motion.path
        d="M20 80 Q40 73 60 80 Q80 87 100 80 Q120 73 140 80 Q160 87 180 80 Q200 75 220 80"
        fill="none"
        stroke="var(--secondary)"
        strokeWidth="2"
        strokeDasharray="6 3"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, repeatType: "loop" }}
      />
      {/* Legend */}
      <line x1="30" y1="140" x2="50" y2="140" stroke="var(--primary)" strokeWidth="2" />
      <text x="55" y="143" fill="var(--muted-foreground)" fontSize="8" fontFamily="var(--font-sans)">NODE</text>
      <line x1="100" y1="140" x2="120" y2="140" stroke="var(--secondary)" strokeWidth="2" strokeDasharray="6 3" />
      <text x="125" y="143" fill="var(--muted-foreground)" fontSize="8" fontFamily="var(--font-sans)">UDE</text>
    </svg>
  );
}

// Soil layers
function SoilCarbon() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Soil depth layers */}
      {[
        { y: 30, h: 25, opacity: 0.15, label: "0 cm" },
        { y: 55, h: 25, opacity: 0.25, label: "10 cm" },
        { y: 80, h: 25, opacity: 0.35, label: "20 cm" },
        { y: 105, h: 25, opacity: 0.45, label: "30 cm" },
      ].map((layer, i) => (
        <g key={i}>
          <rect x="40" y={layer.y} width="160" height={layer.h} rx="2" fill="var(--primary)" opacity={layer.opacity} />
          <text x="210" y={layer.y + 16} fill="var(--muted-foreground)" fontSize="7" fontFamily="var(--font-mono)">{layer.label}</text>
        </g>
      ))}
      {/* SOC concentration curve */}
      <motion.path
        d="M120 30 Q140 55 130 80 Q120 105 110 130"
        fill="none"
        stroke="var(--secondary)"
        strokeWidth="2"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
      />
      <text x="40" y="22" fill="var(--muted-foreground)" fontSize="8" fontFamily="var(--font-sans)">SOC Depth Profile</text>
    </svg>
  );
}

// Network graph for malware
function MalwareSciml() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Network nodes */}
      {[
        { x: 120, y: 80 }, { x: 60, y: 40 }, { x: 180, y: 40 }, { x: 60, y: 120 }, { x: 180, y: 120 },
        { x: 40, y: 80 }, { x: 200, y: 80 }, { x: 120, y: 30 }, { x: 120, y: 130 },
      ].map((n, i) => (
        <g key={i}>
          <line x1="120" y1="80" x2={n.x} y2={n.y} stroke="var(--border)" strokeWidth="0.5" />
          <motion.circle
            cx={n.x} cy={n.y} r={i === 0 ? 8 : 5}
            fill={i < 4 ? "var(--primary)" : "var(--secondary)"}
            opacity={0.6}
            animate={{ opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
          />
        </g>
      ))}
      {/* Shield */}
      <path d="M115 72 L120 68 L125 72 L125 82 Q120 86 115 82 Z" fill="none" stroke="var(--primary)" strokeWidth="1.5" />
    </svg>
  );
}

// N-Body orbits
function NBody() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Orbital paths */}
      <ellipse cx="120" cy="80" rx="80" ry="50" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" />
      <ellipse cx="120" cy="80" rx="50" ry="30" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" transform="rotate(30, 120, 80)" />
      <ellipse cx="120" cy="80" rx="60" ry="35" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" transform="rotate(-20, 120, 80)" />
      {/* Bodies */}
      <motion.circle cx="120" cy="80" r="8" fill="var(--primary)" opacity="0.8"
        animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }} />
      {[
        { cx: 200, cy: 80 }, { cx: 85, cy: 50 }, { cx: 150, cy: 110 },
      ].map((b, i) => (
        <motion.circle key={i} cx={b.cx} cy={b.cy} r="5" fill="var(--secondary)" opacity="0.7"
          animate={{ rotate: 360 }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "120px 80px" }}
        />
      ))}
    </svg>
  );
}

// Tumor growth curve
function TumorGrowth() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Axes */}
      <line x1="40" y1="130" x2="220" y2="130" stroke="var(--border)" strokeWidth="1" />
      <line x1="40" y1="130" x2="40" y2="20" stroke="var(--border)" strokeWidth="1" />
      {/* Gompertz curve */}
      <path d="M40 120 Q80 115 100 100 Q130 70 160 50 Q190 40 220 38" fill="none" stroke="var(--muted-foreground)" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.5" />
      {/* UDE prediction */}
      <motion.path
        d="M40 120 Q80 110 100 95 Q130 65 160 48 Q190 38 220 36"
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, repeatType: "loop" }}
      />
      {/* Data points */}
      {[{ x: 60, y: 116 }, { x: 90, y: 102 }, { x: 120, y: 78 }, { x: 150, y: 55 }, { x: 180, y: 42 }].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="var(--secondary)" opacity="0.6" />
      ))}
      <text x="45" y="18" fill="var(--muted-foreground)" fontSize="7" fontFamily="var(--font-mono)">Volume</text>
      <text x="200" y="142" fill="var(--muted-foreground)" fontSize="7" fontFamily="var(--font-mono)">Time</text>
    </svg>
  );
}

// Climate simulation
function ClimaSim() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Globe outline */}
      <circle cx="120" cy="80" r="55" fill="none" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" />
      <ellipse cx="120" cy="80" rx="55" ry="20" fill="none" stroke="var(--primary)" strokeWidth="0.8" opacity="0.2" />
      <ellipse cx="120" cy="80" rx="20" ry="55" fill="none" stroke="var(--primary)" strokeWidth="0.8" opacity="0.2" />
      {/* Temperature gradient overlay */}
      {[0, 1, 2, 3].map((i) => (
        <motion.path
          key={i}
          d={`M${70 + i * 15} ${50 + i * 5} Q${90 + i * 15} ${40 + i * 5} ${110 + i * 15} ${50 + i * 5}`}
          fill="none" stroke="var(--secondary)" strokeWidth="1.5" opacity={0.4}
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

// Grid pattern for no-three-in-line
function NoThreeInLine() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Grid */}
      {Array.from({ length: 8 }).map((_, i) =>
        Array.from({ length: 8 }).map((_, j) => (
          <circle key={`${i}-${j}`} cx={50 + j * 20} cy={25 + i * 17} r="2" fill="var(--border)" opacity="0.4" />
        ))
      )}
      {/* Selected points (no three collinear) */}
      {[
        { x: 50, y: 25 }, { x: 90, y: 42 }, { x: 130, y: 76 }, { x: 110, y: 110 },
        { x: 170, y: 59 }, { x: 150, y: 127 }, { x: 70, y: 93 }, { x: 190, y: 25 },
      ].map((p, i) => (
        <motion.circle
          key={i} cx={p.x} cy={p.y} r="5" fill="var(--primary)" opacity="0.7"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

// LLM text detection
function Hullmi() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Human side */}
      <rect x="20" y="30" width="90" height="100" rx="8" fill="none" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" />
      <text x="65" y="22" textAnchor="middle" fill="var(--primary)" fontSize="9" fontWeight="bold" fontFamily="var(--font-mono)">Human</text>
      {[45, 60, 75, 90].map((y, i) => (
        <rect key={i} x="30" y={y} width={50 + Math.random() * 20} height="6" rx="3" fill="var(--primary)" opacity={0.15 + i * 0.05} />
      ))}
      {/* AI side */}
      <rect x="130" y="30" width="90" height="100" rx="8" fill="none" stroke="var(--secondary)" strokeWidth="1.5" opacity="0.4" />
      <text x="175" y="22" textAnchor="middle" fill="var(--secondary)" fontSize="9" fontWeight="bold" fontFamily="var(--font-mono)">LLM</text>
      {[45, 60, 75, 90].map((y, i) => (
        <rect key={i} x="140" y={y} width={40 + i * 8} height="6" rx="3" fill="var(--secondary)" opacity={0.15 + i * 0.05} />
      ))}
      {/* VS divider */}
      <text x="120" y="84" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11" fontWeight="bold" fontFamily="var(--font-mono)">vs</text>
    </svg>
  );
}

// Bifurcation diagram
function CriticalTransitions() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Bifurcation curve */}
      <path d="M30 80 L120 80" fill="none" stroke="var(--primary)" strokeWidth="2" />
      <motion.path
        d="M120 80 Q150 60 180 40"
        fill="none" stroke="var(--primary)" strokeWidth="2"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
      />
      <motion.path
        d="M120 80 Q150 100 180 120"
        fill="none" stroke="var(--secondary)" strokeWidth="2" strokeDasharray="4 4"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 2, delay: 0.3, repeat: Infinity, repeatType: "loop" }}
      />
      {/* Critical point */}
      <motion.circle
        cx="120" cy="80" r="6" fill="var(--primary)" opacity="0.8"
        animate={{ scale: [1, 1.5, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      <text x="115" y="145" fill="var(--muted-foreground)" fontSize="8" fontFamily="var(--font-mono)">Bifurcation</text>
    </svg>
  );
}

// Black hole orbit
function BlackHoleOrbits() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Black hole */}
      <motion.circle cx="120" cy="80" r="15" fill="var(--foreground)" opacity="0.8"
        animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}
      />
      <circle cx="120" cy="80" r="20" fill="none" stroke="var(--primary)" strokeWidth="1" opacity="0.3" />
      {/* Spiraling orbit */}
      <motion.path
        d="M200 80 Q200 40 160 40 Q120 40 100 60 Q80 80 90 100 Q100 120 120 125 Q145 130 160 115 Q175 100 170 80"
        fill="none" stroke="var(--primary)" strokeWidth="2"
        animate={{ pathLength: [0, 1] }}
        transition={{ duration: 3, repeat: Infinity, repeatType: "loop" }}
      />
      {/* Orbiting body */}
      <motion.circle cx="170" cy="80" r="4" fill="var(--secondary)"
        animate={{ rotate: -360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "120px 80px" }}
      />
    </svg>
  );
}

// Brain MRI scan
function BrainTumor() {
  return (
    <svg viewBox="0 0 240 160" className="w-48 h-32 opacity-60">
      {/* Brain scan outline */}
      <ellipse cx="120" cy="80" rx="55" ry="60" fill="none" stroke="var(--primary)" strokeWidth="1.5" opacity="0.4" />
      <path d="M120 20 Q90 50 95 80 Q100 110 120 140" fill="none" stroke="var(--primary)" strokeWidth="0.8" opacity="0.3" />
      {/* Scan lines */}
      {[35, 55, 75, 95, 115].map((y, i) => (
        <motion.line
          key={i} x1="70" y1={y} x2="170" y2={y}
          stroke="var(--secondary)" strokeWidth="0.5" opacity="0.3"
          animate={{ opacity: [0.1, 0.5, 0.1] }}
          transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
      {/* Tumor highlight */}
      <motion.circle
        cx="140" cy="65" r="12" fill="var(--primary)" opacity="0.2"
        animate={{ opacity: [0.1, 0.3, 0.1], r: [12, 14, 12] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <circle cx="140" cy="65" r="12" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 3" />
    </svg>
  );
}

const illustrations: Record<string, React.FC> = {
  "ears-ude": EarsUde,
  "ocean-pinn": OceanPinn,
  "pinode-sr": PinodeSr,
  "epidemiological-sciml": EpidemiologicalSciml,
  "bull-ode": BullOde,
  "soil-carbon": SoilCarbon,
  "malware-sciml": MalwareSciml,
  "n-body": NBody,
  "tumor-growth": TumorGrowth,
  "climasim": ClimaSim,
  "no-three-in-line": NoThreeInLine,
  "hullmi": Hullmi,
  "critical-transitions": CriticalTransitions,
  "black-hole-orbits": BlackHoleOrbits,
  "brain-tumor": BrainTumor,
};
