import { HeroSection } from '../components/home/HeroSection';
import { PillarsSection } from '../components/home/PillarsSection';
import { PhilosophySection } from '../components/home/PhilosophySection';
import { HighlightsGridSection } from '../components/home/HighlightsGridSection';
import { FeatureSplitSection } from '../components/home/FeatureSplitSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { CtaBannerSection } from '../components/home/CtaBannerSection';

export function Home() {
  return (
    <>
      <HeroSection />
      <PillarsSection />
      <PhilosophySection />
      <HighlightsGridSection />
      <FeatureSplitSection />
      <TestimonialsSection />
      <CtaBannerSection />
    </>
  );
}
