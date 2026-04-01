"use client";

import { FloatingNav } from "@/components/layout/floating-nav";
import { HeroSection } from "@/components/home/hero-section";
import { FeaturesSection } from "@/components/home/features-section";
import { PathPreview } from "@/components/home/path-preview";
import { CTASection } from "@/components/home/cta-section";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <FloatingNav />
      <div className="max-w-6xl mx-auto px-6 pt-24 pb-12">
        <HeroSection />
        <FeaturesSection />
        <PathPreview />
        <CTASection />
      </div>
    </div>
  );
}
