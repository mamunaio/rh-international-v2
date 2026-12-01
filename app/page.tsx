import type { Metadata } from "next";
import Homepage from "@/components/Homepage";
import { businessPhone } from "@/data/contact";
import { footerSocial } from "@/data/footer";
import { siteName, siteUrl } from "@/data/site";

const title = "RH International | Procurement, IT & Business Services";
const description = "RH International Sourcing Center helps businesses with government tenders, IT solutions, e-commerce and solar projects from its headquarters in Dhaka, Bangladesh.";
const homeUrl = siteUrl + "/";
const image = siteUrl + "/images/hero/home-social.jpg";
const imageAlt = "Dhaka and Dubai, two cities in the RH International office network";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: homeUrl },
  openGraph: {
    type: "website",
    url: homeUrl,
    siteName,
    title,
    description,
    images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: image, alt: imageAlt }],
  },
};

const organizationId = homeUrl + "#organization";
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: siteName,
      alternateName: "RH International",
      url: homeUrl,
      logo: siteUrl + "/assets/logo.png",
      telephone: businessPhone,
      email: "info@rhinternationalsc.com",
      sameAs: [footerSocial.linkedIn, footerSocial.facebook],
    },
    {
      "@type": "WebSite",
      "@id": homeUrl + "#website",
      name: siteName,
      alternateName: "RH International",
      url: homeUrl,
      publisher: { "@id": organizationId },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Homepage />
    </>
  );
}
