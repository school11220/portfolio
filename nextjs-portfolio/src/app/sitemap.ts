import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/caseStudies";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...caseStudies.map(study => study.path)].map(path => ({ url: new URL(path, siteUrl).href }));
}
