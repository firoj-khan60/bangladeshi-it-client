import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// Metadata only - the page itself is a client component and cannot export it.
export const metadata: Metadata = pageMeta({
  title: "FAQ - সাধারণ প্রশ্ন ও উত্তর | Bangladeshi IT",
  description:
    "Website, E-commerce, Software, POS ও Digital Marketing service নিয়ে Bangladeshi IT-কে করা সাধারণ প্রশ্নের উত্তর।",
  path: "/faq",
});

export default function FaqLayout({ children }: { children: React.ReactNode }) {
  return children;
}
