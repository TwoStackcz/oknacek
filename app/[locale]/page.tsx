import {Hero} from '@/components/sections/Hero';
import {StoryHighlights} from '@/components/sections/StoryHighlights';
import {TeaserCards} from '@/components/sections/TeaserCards';
import {HustleGoal} from '@/components/sections/HustleGoal';
import {ReelStrip} from '@/components/sections/ReelStrip';
import {HowItWorks} from '@/components/sections/HowItWorks';
import {GuaranteeBlock} from '@/components/sections/GuaranteeBlock';
import {PricingSection} from '@/components/sections/PricingSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StoryHighlights />
      <TeaserCards />
      <HustleGoal />
      <ReelStrip />
      <HowItWorks />
      <GuaranteeBlock />
      <PricingSection />
    </>
  );
}
