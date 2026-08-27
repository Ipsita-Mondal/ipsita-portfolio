import { Navigation } from "@/components/landing/navigation";
import { HeroSection } from "@/components/landing/hero-section";
// FeaturesSection kept for future use (scroll-triggered sticky version)
// import { FeaturesSection } from "@/components/landing/features-section";
import { FeaturedProjectsSection } from "@/components/landing/featured-projects-section";
import { HowItWorksSection } from "@/components/landing/how-it-works-section";
import { InfrastructureSection } from "@/components/landing/infrastructure-section";
import { PricingSection } from "@/components/landing/pricing-section";
import { FooterSection } from "@/components/landing/footer-section";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      <HeroSection />
      <FeaturedProjectsSection />
      <HowItWorksSection />
      <InfrastructureSection />
      {/* <PricingSection />   */}
      <FooterSection />
    </main>
  );
}
  