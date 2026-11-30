import type { MetadataRoute } from "next";
import { CATEGORY_SLUGS } from "@/components/modules/Landing/Ecommerce/categories";
import { INDUSTRY_SLUGS } from "@/components/modules/Landing/Pos/industries";
import { SERVICE_SLUGS } from "@/components/modules/Landing/Services/services";
import { SOLUTION_SLUGS } from "@/components/modules/Landing/Solutions/solutions";
import { absoluteUrl } from "@/lib/seo";

// Rebuild at most once an hour so new blog posts show up without a redeploy
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1";

async function getBlogEntries(): Promise<Entry[]> {
  try {
    const res = await fetch(
      `${API_BASE_URL}/blogs?limit=1000&fields=slug,updatedAt`,
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    const json = (await res.json()) as {
      data?: { slug: string; updatedAt?: string }[];
    };
    return (json.data ?? []).map((blog) => ({
      url: absoluteUrl(`/blogs/${blog.slug}`),
      lastModified: blog.updatedAt ? new Date(blog.updatedAt) : undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    }));
  } catch {
    // Backend down - still serve the static part of the sitemap
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: Entry["changeFrequency"] = "monthly",
  ): Entry => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  const staticPages: Entry[] = [
    page("/", 1, "weekly"),
    page("/services", 0.9, "weekly"),
    page("/ecommerce", 0.9, "weekly"),
    page("/solutions/pos", 0.9, "weekly"),
    page("/services/digital-marketing/tracking-setup", 0.8),
    page("/about", 0.6),
    page("/contact", 0.7),
    page("/blogs", 0.7, "daily"),
    page("/faq", 0.5),
    page("/privacy", 0.2, "yearly"),
    page("/terms", 0.2, "yearly"),
  ];

  const landingPages: Entry[] = [
    ...SERVICE_SLUGS.map((slug) => page(`/services/${slug}`, 0.8)),
    ...CATEGORY_SLUGS.map((slug) => page(`/ecommerce/${slug}`, 0.8)),
    ...INDUSTRY_SLUGS.map((slug) => page(`/solutions/pos/${slug}`, 0.8)),
    ...SOLUTION_SLUGS.map((slug) => page(`/solutions/${slug}`, 0.8)),
  ];

  return [...staticPages, ...landingPages, ...(await getBlogEntries())];
}
