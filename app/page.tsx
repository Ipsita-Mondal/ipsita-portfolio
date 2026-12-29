import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
import { WhatWhereWho } from "@/components/landing/what-where-who";
import { FeaturedProjectsSection } from "@/components/landing/featured-projects-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { InfrastructureSection } from "@/components/landing/infrastructure-section";
import { FooterSection } from "@/components/landing/footer-section";
import { LiquidCursor } from "@/components/landing/liquid-cursor";
import { ContributionTreeSection } from "@/components/landing/contribution-tree-section";
import { StorySection } from "@/components/landing/story-section";
import { getContributions } from "@/lib/github";

// Re-generate hourly so the tree keeps growing with new contributions.
export const revalidate = 3600;

export default async function Home() {
  const github = await getContributions();

  return (
    <main className="relative min-h-screen overflow-x-clip noise-overlay">
      <LiquidCursor />
      <Navigation />
      <HeroSection />
      <WhatWhereWho />
      <FeaturedProjectsSection />
      <StorySection newTotal={github?.total ?? 0} />
      <ContributionTreeSection />
      <HowItWorksSection />
      <InfrastructureSection />
      <FooterSection />
    </main>
  );
}
  