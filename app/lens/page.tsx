import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { ScrollFx } from "@/components/ScrollFx";
import { Story } from "@/components/Story";
import { Calculator } from "@/components/Calculator";
import { Faq } from "@/components/Faq";
import { LensHero, LensPillars, LensUseCases, LensWhy, LensCta } from "@/components/LensPage";

export const metadata: Metadata = {
  title: "Sahaj Lens: Tally automation with AI",
  description:
    "Sahaj Lens imports bills, reconciles your bank, drafts entries from plain English or Hindi, and answers questions from live Tally and ERP data. Now in beta.",
};

export default function Lens() {
  return (
    <>
      <ScrollFx />
      <Nav base="/" />
      <main>
        <LensHero />
        <LensPillars />
        <Story />
        <LensUseCases />
        <Calculator ctaHref="#join" />
        <LensWhy />
        <Faq />
        <LensCta />
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
