import {Hero} from '@/components/sections/Hero';
import {TeaserCards} from '@/components/sections/TeaserCards';
import {HowItWorks} from '@/components/sections/HowItWorks';
import {GuaranteeBlock} from '@/components/sections/GuaranteeBlock';
import {PricingSection} from '@/components/sections/PricingSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TeaserCards />
      <HowItWorks />
      <GuaranteeBlock />
      <PricingSection />
    </>
  );
}
