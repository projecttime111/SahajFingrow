import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Problem } from "@/components/Problem";
import { Services } from "@/components/Services";
import { Story } from "@/components/Story";
import { LensSection } from "@/components/LensSection";
import { Sectors } from "@/components/Sectors";
import { Calculator } from "@/components/Calculator";
import { Process } from "@/components/Process";
import { Scenarios } from "@/components/Scenarios";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { Closing } from "@/components/Closing";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { ScrollFx } from "@/components/ScrollFx";

export default function Home() {
  return (
    <>
      <ScrollFx />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Problem />
        <Services />
        <Story />
        <LensSection />
        <Sectors />
        <Calculator />
        <Process />
        <Scenarios />
        <Faq />
        <Contact />
        <Closing />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
