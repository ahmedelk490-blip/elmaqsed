import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import Services from "@/components/Services";
import Destinations from "@/components/Destinations";
import Process from "@/components/Process";
import Why from "@/components/Why";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import type { Metadata } from "next";
import { getLocalContent } from "@/lib/content";
import { getLang } from "@/lib/i18n";
import { HOME_DESC, HOME_DESC_EN, pageMeta } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMeta({ path: "/", description: lang === "en" ? HOME_DESC_EN : HOME_DESC, lang });
}

export default async function Home() {
  const { site } = await getLocalContent();
  const lang = await getLang();
  const desc = lang === "en" ? HOME_DESC_EN : HOME_DESC;
  const phones = [site.phone, site.phone2].filter(Boolean);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "TravelAgency", name: site.name, alternateName: site.nameEn, description: desc, url: site.url, telephone: site.phone, email: site.email, address: { "@type": "PostalAddress", addressLocality: "Riyadh", addressCountry: "SA" }, logo: `${site.url}/brand/logo-512.png`, image: `${site.url}/og/default.jpg`, areaServed: [{ "@type": "Country", name: "Saudi Arabia" }, { "@type": "Country", name: "United Arab Emirates" }], knowsLanguage: ["ar", "en"], contactPoint: phones.map((p) => ({ "@type": "ContactPoint", telephone: p, contactType: "customer service", areaServed: ["SA", "AE"], availableLanguage: ["Arabic", "English"] })) },
      { "@type": "WebSite", name: site.name, alternateName: site.nameEn, url: site.url, inLanguage: lang },
    ],
  };
  return (
    <>
      <Hero />
      <Services />
      <Destinations />
      <Process />
      <Why />
      <Testimonials />
      <FAQ />
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
