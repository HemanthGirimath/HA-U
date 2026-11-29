import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Services } from "@/components/sections/Services";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { WhyHau } from "@/components/sections/WhyHau";
import { GetAQuote } from "@/components/sections/GetAQuote";
import { StickyContactTicker } from "@/components/ui/StickyContactTicker";

export default function Home() {
  return (
    <>
      <Navbar />
      <StickyContactTicker />
      <main id="main">
        <Hero />
        <Marquee />
        <WhoWeAre />
        <Services />
        <HowWeWork />
        <WhyHau />
        <GetAQuote />
      </main>
      <Footer />
    </>
  );
}
