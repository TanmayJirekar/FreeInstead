import type { MetadataRoute } from "next";
import { allRows, slugify } from "@/data/swaps";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/explore`,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/about`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${siteUrl}/contact`,
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${siteUrl}/privacy`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    ...allRows.map((row) => ({
      url: `${siteUrl}/tools/${slugify(row.freeName)}-${row.number}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}