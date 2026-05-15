import { Benefits } from "@/sections/Benefits";
import { CaseStudies } from "@/sections/CaseStudies";
import { FAQ } from "@/sections/FAQ";
import { FinalCTA } from "@/sections/FinalCTA";
import { Footer } from "@/sections/Footer";
import { Hero } from "@/sections/Hero";
import { HowItWorks } from "@/sections/HowItWorks";
import { Problem } from "@/sections/Problem";
import { Services } from "@/sections/Services";
import { SocialProof } from "@/sections/SocialProof";
import { Solution } from "@/sections/Solution";
import { WhyChooseMe } from "@/sections/WhyChooseMe";
import { MobileStickyCTA } from "@/components/MobileStickyCTA";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Services />
        <HowItWorks />
        <Benefits />
        <SocialProof />
        <CaseStudies />
        <WhyChooseMe />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
