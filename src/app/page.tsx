import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { StockSection } from "@/components/StockSection";
import { HowItWorks } from "@/components/HowItWorks";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Ir para o conteúdo
      </a>
      <JsonLd />
      <Header />
      <main id="conteudo">
        <Hero />
        <Features />
        <StockSection />
        <HowItWorks />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
