import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ThinkingProcess } from "@/components/ThinkingProcess";
import { WorkSection } from "@/components/WorkSection";
import { ImpactStats } from "@/components/ImpactStats";
import { ExperienceSection } from "@/components/ExperienceSection";
import { AboutSection } from "@/components/AboutSection";
import { TechnicalEdge } from "@/components/TechnicalEdge";
import { Achievements } from "@/components/Achievements";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const title = "Aaditya Dabhadkar — Product-focused AI Product Builder";
const description =
  "Portfolio of Aaditya Dabhadkar: product management, AI products and product strategy, backed by an ECE engineering foundation at IIIT Nagpur.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ThinkingProcess />
        <WorkSection />
        <ImpactStats />
        <ExperienceSection />
        <AboutSection />
        <TechnicalEdge />
        <Achievements />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
