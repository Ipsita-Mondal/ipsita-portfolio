import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { WhatWhereWho } from "@/components/landing/what-where-who";
import { FeaturedProjectsSection } from "@/components/landing/featured-projects-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { InfrastructureSection } from "@/components/landing/infrastructure-section";
import { FooterSection } from "@/components/landing/footer-section";
import { LiquidCursor } from "@/components/landing/liquid-cursor";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <LiquidCursor />
      <Navigation />
      <HeroSection />
      <WhatWhereWho />
      <FeaturedProjectsSection />
      <HowItWorksSection />
      <InfrastructureSection />
      <FooterSection />
    </main>
  );
}
  