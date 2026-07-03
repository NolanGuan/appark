import type { MetadataRoute } from "next";
import { apps, publishers } from "@/lib/mock-data";
import { siteConfig } from "@/lib/seo";

const staticRoutes: Array<{
  route: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { route: "/", changeFrequency: "daily", priority: 1 },
  { route: "/features", changeFrequency: "weekly", priority: 0.7 },
  { route: "/charts", changeFrequency: "daily", priority: 0.85 },
  { route: "/tools", changeFrequency: "weekly", priority: 0.7 },
  { route: "/blog", changeFrequency: "weekly", priority: 0.65 },
  { route: "/pricing", changeFrequency: "weekly", priority: 0.65 },
  { route: "/about", changeFrequency: "monthly", priority: 0.5 },
  { route: "/legal", changeFrequency: "monthly", priority: 0.4 },
  { route: "/dashboard", changeFrequency: "weekly", priority: 0.6 },
  { route: "/categories/games/japan", changeFrequency: "daily", priority: 0.75 },
  { route: "/categories/photo-video/global", changeFrequency: "daily", priority: 0.75 },
  { route: "/categories/finance/global", changeFrequency: "daily", priority: 0.75 },
  {
    route: "/categories/productivity/united-states",
    changeFrequency: "daily",
    priority: 0.75,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-07-02");

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route.route, siteConfig.url).toString(),
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...apps.map((app) => ({
      url: new URL(`/apps/${app.slug}`, siteConfig.url).toString(),
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...publishers.map((publisher) => ({
      url: new URL(`/publishers/${publisher.slug}`, siteConfig.url).toString(),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
  ];
}
