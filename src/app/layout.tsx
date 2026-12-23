import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import { PhoneClickTracking } from "@/lib/phone-click-tracking";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Atlanta Irrigation | Metro Atlanta Irrigation Company",
  description: "Professional irrigation installation, sprinkler repair, and seasonal service across metro Atlanta, GA. Locally owned and licensed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-5BN7ZQF3" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=DM+Sans:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="logo">
              <Image
                src="/atlanta-irrigation-logo.png"
                alt="Atlanta Irrigation"
                width={320}
                height={80}
                priority
              />
            </Link>
            <nav className="site-nav">
              <Link href="/services">Services</Link>
              <Link href="/areas-served">Areas Served</Link>
              <Link href="/contact">Contact</Link>
              <a href="tel:+17702207288" className="nav-phone">(770) 220-7288</a>
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="footer-inner">
            <div className="footer-brand">
              <Image
                src="/atlanta-irrigation-logo.png"
                alt="Atlanta Irrigation"
                width={320}
                height={60}
                style={{ width: "auto", height: 120 }}
                priority
              />
              <p>Locally owned. Licensed &amp; insured.<br />Metro Atlanta, GA.</p>
            </div>
            <div className="footer-links">
              <strong>South Metro</strong>
              <Link href="/areas-served/fayette-county">Fayette</Link>
              <Link href="/areas-served/coweta-county">Coweta</Link>
              <Link href="/areas-served/henry-county">Henry</Link>
              <Link href="/areas-served/clayton-county">Clayton</Link>
              <Link href="/areas-served/spalding-county">Spalding</Link>
            </div>
            <div className="footer-links">
              <strong>West &amp; North Metro</strong>
              <Link href="/areas-served/douglas-county">Douglas</Link>
              <Link href="/areas-served/carroll-county">Carroll</Link>
              <Link href="/areas-served/cobb-county">Cobb</Link>
              <Link href="/areas-served/fulton-county">Fulton</Link>
            </div>
            <div className="footer-links">
              <strong>East Metro</strong>
              <Link href="/areas-served/dekalb-county">DeKalb</Link>
              <Link href="/areas-served/gwinnett-county">Gwinnett</Link>
              <Link href="/areas-served/newton-county">Newton</Link>
              <Link href="/areas-served/rockdale-county">Rockdale</Link>
            </div>
            <div className="footer-contact">
              <strong>Contact</strong>
              <a href="tel:+17702207288">(770) 220-7288</a>
              <a href="mailto:info@atlantairrigation.com">info@atlantairrigation.com</a>
              <Link href="/contact">Free Estimate</Link>
              <p className="footer-address">
                516 McDonough Road, Fayetteville, GA 30214
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Atlanta Irrigation. All rights reserved.</p>
          </div>
        </footer>
        <PhoneClickTracking />
      </body>
    </html>
  );
}
