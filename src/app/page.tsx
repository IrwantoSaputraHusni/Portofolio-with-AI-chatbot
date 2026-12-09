import { ScrollProgress } from "@/components/motion";
import { Nav } from "@/components/nav";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Expertise } from "@/components/sections/expertise";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { Marquee } from "@/components/sections/marquee";
import { Work } from "@/components/sections/work";
import { DigitalTwin } from "@/components/twin/digital-twin";
import { profile } from "@/data/profile";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Malang",
    addressRegion: "Jawa Timur",
    addressCountry: "ID",
  },
  affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Brawijaya" },
  knowsAbout: ["Back-End Web Development", "JavaScript", "Artificial Intelligence"],
  sameAs: [profile.links.linkedin, profile.links.instagram, profile.links.github].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Journey />
        <Expertise />
        <Work />
        <Contact />
      </main>
      <Footer />
      <DigitalTwin />
    </>
  );
}
