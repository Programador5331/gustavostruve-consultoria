import { faqPageSchema } from "@/lib/structuredData";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { PainPoints } from "@/components/PainPoints";
import { Pillars } from "@/components/Pillars";
import { TeamBand } from "@/components/TeamBand";
import { Consulting } from "@/components/Consulting";
import { Kliniq } from "@/components/Kliniq";
import { StruveMkt } from "@/components/StruveMkt";
import { DigitalProducts } from "@/components/DigitalProducts";
import { About } from "@/components/About";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema()) }}
      />
      <Nav />
      <main className="flex-1">
        <Hero />
        <PainPoints />
        <Pillars />
        <TeamBand />
        <Consulting />
        <Kliniq />
        <StruveMkt />
        <DigitalProducts />
        <About />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
