import { notFound } from "next/navigation";
import Link from "next/link";
import { counties, getCounty } from "@/lib/locations";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import {
  INSTALLATION_HREF,
  INSTALLATION_PHRASES,
  linkFirstPhrase,
  REPAIR_HREF,
  REPAIR_PHRASES,
} from "@/lib/service-links";
import type { Metadata } from "next";

interface Props {
  params: { county: string };
}

export async function generateStaticParams() {
  return counties.map((c) => ({ county: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const county = getCounty(params.county);
  if (!county) return {};
  return {
    title: county.metaTitle,
    description: county.metaDescription,
    alternates: {
      canonical: absoluteUrl(`/areas-served/${county.slug}`),
    },
  };
}

export default function CountyPage({ params }: Props) {
  const county = getCounty(params.county);
  if (!county) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Atlanta Irrigation",
    url: SITE_URL,
    telephone: "+17702207288",
    areaServed: {
      "@type": "AdministrativeArea",
      name: county.name,
    },
    serviceType: ["Irrigation Installation", "Sprinkler Repair", "Seasonal Irrigation Service"],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="page-hero">
        <div className="container">
          <nav className="breadcrumb">
            <Link href="/">Home</Link> ›{" "}
            <Link href="/areas-served">Areas Served</Link> ›{" "}
            <span>{county.name}</span>
          </nav>
          <h1>{county.h1}</h1>
        </div>
      </section>

      <section className="section-county">
        <div className="container">
          <div className="county-intro">
            <p>{county.intro}</p>
          </div>

          <h2>Cities We Serve in {county.name}</h2>
          <div className="city-grid">
            {county.cities.map((city) => (
              <Link
                key={city.slug}
                href={`/areas-served/${county.slug}/${city.slug}`}
                className="city-card"
              >
                <span className="city-name">{city.name}</span>
                <span className="city-detail">{city.waterAuthority}</span>
              </Link>
            ))}
          </div>

          <div className="county-cta">
            <h2>Get a Free Estimate in {county.name}</h2>
            <p>
              Same-week scheduling for most{" "}
              {linkFirstPhrase("repair calls", REPAIR_PHRASES, REPAIR_HREF).node}. Free on-site estimates for{" "}
              {linkFirstPhrase("new installation", INSTALLATION_PHRASES, INSTALLATION_HREF).node}.
            </p>
            <div className="cta-btns">
              <a href="tel:+17702207288" className="btn-primary">Call (770) 220-7288</a>
              <Link href="/contact" className="btn-secondary">Request Online</Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
