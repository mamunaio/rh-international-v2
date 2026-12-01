import type { MetadataRoute } from "next";
import { portfolioProjects } from "@/data/portfolio";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/services", "/global-presence", "/portfolio", "/team", "/contact", "/booking",
    "/services/govt-tender", "/services/it-solution", "/services/digital-service",
    "/services/solar-panel", "/services/travel-consultation", "/services/manpower",
    "/services/cyber-security", "/services/dubai-office", "/services/locations",
    ...["usa", "bangladesh", "uae", "portugal", "spain", "denmark"].map((country) => "/countries/" + country),
    ...portfolioProjects.map(({ slug }) => "/portfolio/" + slug),
    ...["abu-sama-kias", "md-mamun-hossain", "fahim-hasan", "fazly-rabbi"].map((profile) => "/profile/" + profile),
  ];

  return paths.map((path) => ({ url: siteUrl + path }));
}
