"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  ChevronDown,
  X,
} from "lucide-react";
import SectionHeading from "./ui/SectionHeading";
import PaperIllustration from "./PaperIllustration";
import { papers, Paper } from "@/data/papers";

export default function PapersSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="papers" className="relative py-24">
      <div className="absolute inset-0 dot-pattern opacity-50" />
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <SectionHeading
          label="Research"
          title="Publications"
          subtitle="Scientific Machine Learning papers exploring hybrid physics-informed and data-driven approaches across diverse domains."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {papers.map((paper, i) => (
            <PaperCard
              key={paper.id}
              paper={paper}
              index={i}
              isExpanded={expandedId === paper.id}
              onToggle={() =>
                setExpandedId(expandedId === paper.id ? null : paper.id)
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PaperCard({
  paper,
  index,
  isExpanded,
  onToggle,
}: {
  paper: Paper;
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      className={`group rounded-xl border bg-card overflow-hidden transition-all duration-300 ${
        isExpanded
          ? "border-primary/50 glow-green"
          : "border-border hover:border-primary/30"
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      layout
    >
      {/* Card header - always visible */}
      <button
        onClick={onToggle}
        className="w-full text-left cursor-pointer"
      >
        {/* Illustration area */}
        <div
          className={`relative h-48 bg-gradient-to-br ${paper.gradient} flex items-center justify-center overflow-hidden`}
        >
          {/* Abstract pattern background */}
          <div className="absolute inset-0 grid-pattern opacity-30" />

          {/* Paper illustration */}
          <div className="relative z-10">
            <PaperIllustration paperId={paper.id} />
          </div>

          {/* Year badge */}
          <div className="absolute top-4 right-4 rounded-full bg-card/80 backdrop-blur-sm px-3 py-1 text-xs font-medium text-primary border border-border/50">
            {paper.year}
          </div>

          {/* Tags */}
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            {paper.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-card/80 backdrop-blur-sm px-2.5 py-1 text-xs font-medium text-muted-foreground border border-border/50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Title & meta */}
        <div className="p-6">
          <h3 className="text-lg font-semibold text-foreground leading-snug group-hover:text-primary transition-colors">
            {paper.title}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {paper.authors.join(", ")}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-xs font-medium text-primary">
              {paper.venue}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                isExpanded ? "rotate-180" : ""
              }`}
            />
          </div>
        </div>
      </button>

      {/* Expandable abstract */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-6 pb-6 pt-4">
              <h4 className="text-sm font-semibold text-foreground mb-3">
                Abstract
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {paper.abstract}
              </p>
              <div className="mt-5 flex gap-3">
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover-glow-green transition-all hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Read Paper
                </a>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggle();
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all cursor-pointer"
                >
                  <X className="h-4 w-4" />
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
