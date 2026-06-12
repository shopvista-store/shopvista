import { MarketingNav } from "@/components/marketing/nav";
import { BgPattern } from "@/components/marketing/bg-pattern";
import { Hero } from "@/components/marketing/hero";
import { SocialProof } from "@/components/marketing/social-proof";
import { Features } from "@/components/marketing/features";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Showcase } from "@/components/marketing/showcase";
import { Pricing } from "@/components/marketing/pricing";
import { CTA } from "@/components/marketing/cta";
import { Footer } from "@/components/marketing/footer";

export default function HomePage() {
  return (
    <main className="relative isolate overflow-hidden bg-white">
      <BgPattern />
      <MarketingNav />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Showcase />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
