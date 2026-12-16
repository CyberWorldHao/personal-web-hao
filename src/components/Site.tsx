import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { canonical, siteUrl, visibleSections } from "@/data/people";
import type { SiteProfile, Section } from "@/data/profile";
import { ui } from "@/data/ui";
import Hero from "./Hero";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Sections from "./Sections";
import Motion from "./Motion";

export function siteMetadata(site: SiteProfile): Metadata {
  const { title, description, image } = site.seo;
  const url = canonical(site);
  const images = image.src ? [{ url: image.src, alt: image.alt }] : [];
  return {
    title, description,
    metadataBase: new URL(siteUrl),
    alternates: { canonical: url },
    openGraph: { type: site.seo.organization ? "profile" : "website", title, description, url, siteName: site.brand.name, images },
    twitter: { card: "summary_large_image", title, description, images },
    icons: { icon: site.brand.icon, apple: site.brand.appleIcon },
  };
}

function structuredData(site: SiteProfile, sections: Section[]) {
  const url = canonical(site);
  const organization = site.seo.organization;
  const events = sections.flatMap(s => s.type === "events" ? s.items : []);
  const graph: object[] = events.filter(item => !item.sample).map(item => ({
    "@type": "Event", name: item.title, url,
    startDate: item.start, endDate: item.end, remainingAttendeeCapacity: item.seats,
    location: { "@type": "Place", name: item.venue, address: item.address },
    organizer: { "@type": "Organization", name: site.brand.name, url },
    image: site.seo.image.src && new URL(site.seo.image.src, siteUrl).href,
  }));
  if (organization) {
    graph.push({
      "@type": "Organization", name: organization.name,
      logo: organization.logo && new URL(organization.logo, siteUrl).href,
      employee: { "@type": "Person", name: site.brand.name, jobTitle: site.brand.tagline, url },
    });
  } else {
    graph.push({ "@type": "Organization", name: site.brand.name, alternateName: site.brand.tagline, url });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export default function Site({ site }: { site: SiteProfile }) {
  const sections = visibleSections(site);
  const { brand, theme } = site;
  const available = (link: { href: string }) =>
    !link.href.startsWith("#") || sections.some(section => link.href === "#" + section.id);
  const nav = site.nav.filter(available);
  const action = site.action && available(site.action) ? site.action : undefined;
  const contact = sections.find(s => s.type === "contact");
  const sessions = sections.flatMap(s => s.type === "events" ? s.items.filter(e => e.seats > 0).map(e => e.title) : []);
  const hero = sections.find(s => s.type === "hero");
  const first = sections[0]?.id ?? "content";

  return (
    <div className="site" data-theme={theme.palette} style={theme.tokens as CSSProperties}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(site, sections) }} />
      <a className="skip button" href="#content">{ui.skip}</a>
      <Navbar brand={brand} nav={nav} action={action} first={first} />
      <main id="content" tabIndex={-1}>
        {!hero && <h1 className="sr-only">{brand.name}</h1>}
        {sections.map(block => block.type === "hero" ? (
          <Hero key={block.id} block={block} available={available} />
        ) : (
          <section id={block.id} key={block.id} data-section={block.type}
            data-layout={block.layout} className={`band tone-${block.background ?? "base"}`}>
            <div className="wrap">
              <Sections block={block} url={canonical(site)} contactId={contact?.id} sessions={sessions} available={available} />
            </div>
          </section>
        ))}
      </main>
      <Footer brand={brand} footer={site.footer} first={first}
        nav={[...nav, ...(site.footer.extra ?? []).filter(available)]} socials={contact?.socials} />
      <Motion />
    </div>
  );
}
