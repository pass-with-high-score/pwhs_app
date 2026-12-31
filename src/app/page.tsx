import Script from "next/script";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Philosophy from "@/components/Philosophy";
import Sponsors from "@/components/Sponsors";
import Team from "@/components/Team";
import FAQ, { faqJsonLd } from "@/components/FAQ";
import Footer from "@/components/Footer";
import { getEcosystemMetrics } from "@/lib/github";

export default async function Home() {
  const metrics = await getEcosystemMetrics();

  return (
    <>
      <Script
        id="faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Navbar githubStars={metrics.githubStars} />
      <main>
        <Hero metrics={metrics} />
        <Projects metrics={metrics} />
        <Philosophy metrics={metrics} />
        <Sponsors />
        <Team />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
