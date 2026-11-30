import type { Metadata } from "next";

/** Public site URL - set NEXT_PUBLIC_SITE_URL on the host if the domain changes. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://bangladeshiit.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Bangladeshi IT";

export const SITE_DESCRIPTION =
  "Bangladeshi IT - E-commerce Website, Web ও App Development, Custom Software, POS, ERP, CRM, HRM, Digital Marketing, SEO ও Graphic Design. বাংলাদেশের ব্যবসার জন্য সব IT Service এক জায়গায়।";

export const SITE_KEYWORDS = [
  "Bangladeshi IT",
  "IT company in Bangladesh",
  "software company Bangladesh",
  "web development Bangladesh",
  "e-commerce website Bangladesh",
  "POS software Bangladesh",
  "ERP software Bangladesh",
  "CRM software",
  "HRM software",
  "app development Bangladesh",
  "digital marketing agency Bangladesh",
  "SEO service Bangladesh",
  "graphic design",
  "social media marketing",
  "ওয়েবসাইট তৈরি",
  "ই-কমার্স ওয়েবসাইট",
  "পস সফটওয়্যার",
];

/** Served by app/opengraph-image.tsx */
export const DEFAULT_OG_IMAGE = "/opengraph-image";

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

interface PageMetaInput {
  title: string;
  description?: string;
  /** Route path, e.g. "/services/web-development" - becomes the canonical URL. */
  path: string;
  /** Absolute or site-relative image; defaults to the generated OG image. */
  image?: string | null;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  noIndex?: boolean;
}

/**
 * Full per-page metadata. Next.js replaces (not merges) `openGraph`/`twitter`
 * from the parent, so every page sets them here to keep its own title,
 * description and URL in social previews.
 */
export function pageMeta({
  title,
  description = SITE_DESCRIPTION,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  noIndex,
}: PageMetaInput): Metadata {
  const imageUrl = image || DEFAULT_OG_IMAGE;
  const images = [{ url: imageUrl, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "bn_BD",
      url: path,
      title,
      description,
      images,
      ...(type === "article" && { publishedTime, modifiedTime, authors }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    ...(noIndex && { robots: { index: false, follow: false } }),
  };
}

/** Strips tags and collapses whitespace - for meta descriptions built from HTML. */
export const plainText = (html: string, max = 160) => {
  const text = html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
};
