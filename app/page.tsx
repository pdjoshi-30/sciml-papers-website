"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PapersSection from "@/components/PapersSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <PapersSection />
      <Footer />
    </main>
  );
}
