import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// Metadata only - the page itself is a client component and cannot export it.
export const metadata: Metadata = pageMeta({
  title: "Blog - Website, E-commerce, Software ও Digital Marketing Tips | Bangladeshi IT",
  description:
    "Bangladeshi IT Blog - ব্যবসা অনলাইনে নেওয়া, E-commerce, POS Software, SEO ও Digital Marketing নিয়ে কাজের টিপস ও গাইড।",
  path: "/blogs",
});

export default function BlogsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
