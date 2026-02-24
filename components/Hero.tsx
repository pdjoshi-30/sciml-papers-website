"use client";

import { motion } from "framer-motion";
import { FileText, BookOpen, Award } from "lucide-react";
import Image from "next/image";
import Button from "./ui/Button";

const stats = [
  { value: "15", label: "Publications" },
  { value: "13", label: "SciML Papers" },
  { value: "2025", label: "Latest Year" },
  { value: "8+", label: "Domains" },
];

export default function Hero() {
  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/5 blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-secondary/5 blur-[128px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              AI Research Scientist @ Vizuara AI Labs
            </motion.div>

            {/* Headline */}
            <h1
              className="max-w-2xl text-5xl font-normal italic leading-tight md:text-6xl lg:text-7xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Scientific{" "}
              <span className="gradient-text">Machine Learning</span>{" "}
              Research
            </h1>

            {/* Subtitle */}
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Exploring the intersection of physics-informed neural networks,
              universal differential equations, and domain-specific applications.
              From biophysics to epidemiology, climate science to cybersecurity.
            </p>

            {/* Research areas */}
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-muted-foreground">
              {["PINNs", "Neural ODEs", "UDEs", "Biophysics", "Epidemiology", "Climate"].map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5"
                >
                  {area}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
              <Button href="#papers" size="lg">
                <FileText className="h-5 w-5" /> View Papers
              </Button>
              <Button
                href="https://scholar.google.com/citations?user=uXzuYvgAAAAJ&hl=en"
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <BookOpen className="h-5 w-5" /> Google Scholar
              </Button>
            </div>

            {/* Affiliations */}
            <div className="mt-14 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground/50">
                  Affiliated with
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center rounded-md border border-border bg-white p-2.5 backdrop-blur-sm shadow-sm">
                    <Image
                      src="/vizuara-logo.png"
                      alt="Vizuara AI Labs"
                      width={36}
                      height={36}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <span className="text-sm text-muted-foreground font-medium">Vizuara AI Labs</span>
                </div>
              </div>

              <div className="hidden sm:block h-12 w-px bg-border" />

              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-widest text-muted-foreground/50">
                  Published at
                </p>
                <div className="flex items-center gap-3">
                  {["NeurIPS", "IEEE", "arXiv"].map((venue) => (
                    <span
                      key={venue}
                      className="inline-flex items-center justify-center rounded-md border border-border bg-white px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
                    >
                      {venue}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Abstract visualization */}
          <motion.div
            className="hidden lg:flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <SciMLVisualization />
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-8 md:grid-cols-4"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl font-bold text-primary">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SciMLVisualization() {
  const nodes = [
    { label: "PINNs", angle: 0, color: "var(--primary)" },
    { label: "Neural ODEs", angle: 60, color: "var(--secondary)" },
    { label: "UDEs", angle: 120, color: "var(--primary)" },
    { label: "PDEs", angle: 180, color: "var(--secondary)" },
    { label: "Biophysics", angle: 240, color: "var(--primary)" },
    { label: "Climate", angle: 300, color: "var(--secondary)" },
  ];

  const radius = 140;

  return (
    <div className="relative h-[400px] w-[400px]">
      {/* Center node */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-24 w-24 items-center justify-center rounded-full border-2 border-primary bg-card glow-green"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <span className="text-sm font-bold gradient-text">SciML</span>
      </motion.div>

      {/* Orbital ring */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border/50"
        style={{ width: radius * 2, height: radius * 2 }}
      />

      {/* Nodes */}
      {nodes.map((node, i) => {
        const rad = (node.angle * Math.PI) / 180;
        const x = Math.cos(rad) * radius;
        const y = Math.sin(rad) * radius;

        return (
          <motion.div
            key={node.label}
            className="absolute left-1/2 top-1/2 flex items-center justify-center"
            style={{
              x: x - 36,
              y: y - 18,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.15, duration: 0.5 }}
          >
            <span
              className="whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium"
              style={{ color: node.color }}
            >
              {node.label}
            </span>
          </motion.div>
        );
      })}

      {/* Connecting lines (SVG) */}
      <svg className="absolute inset-0 h-full w-full" style={{ zIndex: -1 }}>
        {nodes.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const x = 200 + Math.cos(rad) * radius;
          const y = 200 + Math.sin(rad) * radius;
          return (
            <line
              key={node.label}
              x1="200"
              y1="200"
              x2={x}
              y2={y}
              stroke="var(--border)"
              strokeWidth="1"
              strokeDasharray="4 4"
              opacity="0.5"
            />
          );
        })}
      </svg>
    </div>
  );
}
