import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import LiveSites from "@/components/LiveSites";
import Journey from "@/components/Journey";
import Contact from "@/components/Contact";
import { profile, projects } from "@/data/portfolio";
import { SITE_URL } from "@/lib/site";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: `${profile.name} — Full-Stack Developer Portfolio`,
      dateModified: "2026-12-30",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
      hasPart: { "@id": `${SITE_URL}/#projects` },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE_URL}/#projects`,
      name: `Selected Software Projects by ${profile.name}`,
      numberOfItems: projects.length,
      itemListElement: projects.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: p.title,
          description: p.description,
          url: p.live ?? p.source,
          codeRepository: p.source,
          programmingLanguage: p.category,
          keywords: p.tags.join(", "),
          author: { "@id": `${SITE_URL}/#person` },
        },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <LiveSites />
      <Journey />
      <Contact />
    </>
  );
}
