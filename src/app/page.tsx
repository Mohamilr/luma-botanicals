import { BenefitsSection } from "@/components/BenefitsSection/BenefitsSection";
import { BundlesSection } from "@/components/BundlesSection/BundlesSection";
import { FAQSection } from "@/components/FAQSection/FAQSection";
import { FinalCTA } from "@/components/FinalCTA/FinalCTA";
import { HeroSection } from "@/components/HeroSection/HeroSection";
import { IngredientsSection } from "@/components/IngredientsSection/IngredientsSection";
import { ReviewsSection } from "@/components/ReviewsSection/ReviewsSection";
import { RoutineSection } from "@/components/RoutineSection/RoutineSection";
import { SiteFooter } from "@/components/SiteFooter/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader/SiteHeader";
import { TrustMarquee } from "@/components/TrustMarquee/TrustMarquee";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <SiteHeader />
      <HeroSection />
      <TrustMarquee />
      <BenefitsSection />
      <IngredientsSection />
      <RoutineSection />
      <BundlesSection />
      <ReviewsSection />
      <FAQSection />
      <FinalCTA />
      <SiteFooter />
    </main>
  );
}
