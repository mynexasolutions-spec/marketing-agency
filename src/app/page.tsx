import { HeroSection } from '@/components/sections/HeroSection';
import { MarqueeTickerSection } from '@/components/sections/MarqueeTickerSection';
import { TrustedBrandsSection } from '@/components/sections/TrustedBrandsSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { StatsStripSection } from '@/components/sections/StatsStripSection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { SolutionsSection } from '@/components/sections/SolutionsSection';
import { GrowthAuditCtaSection } from '@/components/sections/GrowthAuditCtaSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { GrowthProcessSection } from '@/components/sections/GrowthProcessSection';
import { JournalSection } from '@/components/sections/JournalSection';
import { NewsletterSection } from '@/components/sections/NewsletterSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <MarqueeTickerSection />
      <TrustedBrandsSection />
      <ServicesSection />
      <StatsStripSection />
      <CaseStudiesSection />
      <SolutionsSection />
      <GrowthAuditCtaSection />
      <TeamSection />
      <GrowthProcessSection />
      <JournalSection />
      <NewsletterSection />
    </main>
  );
}
