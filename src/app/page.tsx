import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import Team from "@/components/Team";
import FAQ, { faqJsonLd } from "@/components/FAQ";
import Footer from "@/components/Footer";
import Script from "next/script";

export default function Home() {
  return (
    <>
      {/* FAQ Schema for Rich Results */}
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Team />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
