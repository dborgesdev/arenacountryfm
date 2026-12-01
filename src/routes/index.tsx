import { SITE_DATA } from "@/config/siteData";
import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "../components/sections/HeroSection";
import { PlayerSection } from "../components/sections/PlayerSection";
import { AudioExperienceSection } from "../components/sections/AudioExperienceSection";
import { LiveRadioSection } from "../components/sections/LiveRadioSection";
import { MomentsGridSection } from "../components/sections/MomentsGridSection";
import { AppEcosystemSection } from "../components/sections/AppEcosystemSection";
import { ConversionBannerSection } from "../components/sections/ConversionBannerSection";
import { FooterSection } from "../components/sections/FooterSection";
import { CopyrightBar } from "../components/sections/CopyrightBar";
import { Navbar } from "@/components/sections/Navbar";

const ogImageUrl = new URL("arena-country-og.jpg", SITE_DATA.canonicalUrl).href;
const logoUrl = new URL("arena-country-logo.webp", SITE_DATA.canonicalUrl).href;
const stationId = new URL("#station", SITE_DATA.canonicalUrl).href;
const websiteId = new URL("#website", SITE_DATA.canonicalUrl).href;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Arena Country FM | Aqui o modão não para - Rádio Sertaneja 24h" },
      {
        name: "description",
        content:
          "Ouça a Arena Country FM ao vivo 24h. Modão, sertanejo raiz e os maiores hits universitários. Aqui o modão não para — do Brasil para o mundo.",
      },
      {
        name: "keywords",
        content:
          "rádio sertaneja, arena country fm ao vivo, modão de viola, sertanejo universitário, ouvir rádio online, sertanejo 24 horas",
      },

      /* Open Graph */
      { property: "og:title", content: "Arena Country FM — Aqui o modão não para" },
      {
        property: "og:description",
        content:
          "Rádio sertaneja online 24h com transmissão contínua sem interrupções. Modão raiz e grandes lançamentos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_DATA.canonicalUrl },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:alt", content: "Logotipo Arena Country FM" },

      /* Twitter Cards */
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Arena Country FM | Aqui o modão não para" },
      {
        name: "twitter:description",
        content:
          "Ouça a Arena Country FM ao vivo 24h. A frequência que conecta tradição e os maiores sucessos.",
      },
      { name: "twitter:image", content: ogImageUrl },
    ],
    links: [{ rel: "canonical", href: SITE_DATA.canonicalUrl }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "RadioStation",
              "@id": stationId,
              name: SITE_DATA.brandName,
              url: SITE_DATA.canonicalUrl,
              logo: logoUrl,
              image: ogImageUrl,
              description: "Rádio Sertaneja 24 Horas On-line do Brasil para o Mundo.",
              genre: ["Sertanejo", "Modão", "Sertanejo Universitário"],
              broadcaster: {
                "@type": "Organization",
                name: SITE_DATA.brandName,
              },
              sameAs: [],
            },
            {
              "@type": "WebSite",
              "@id": websiteId,
              url: SITE_DATA.canonicalUrl,
              name: SITE_DATA.brandName,
              description: "A Rádio Sertaneja 24 Horas On-line",
              publisher: {
                "@id": stationId,
              },
              copyrightHolder: {
                "@type": "Organization",
                name: SITE_DATA.brandName,
              },
              creator: {
                "@type": "Organization",
                name: "Smart Local",
                url: "https://smartlocal.com.br",
              },
            },
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="bg-coffee-dark text-cream">
      <Navbar />
      <main>
        <HeroSection />
        <PlayerSection />
        <AudioExperienceSection />
        <LiveRadioSection />
        <MomentsGridSection />
        <AppEcosystemSection />
        <ConversionBannerSection />
      </main>
      <FooterSection />
      <CopyrightBar />
    </div>
  );
}
