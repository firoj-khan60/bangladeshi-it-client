import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// Metadata only - the page itself is a client component and cannot export it.
export const metadata: Metadata = pageMeta({
  title: "Terms & Conditions | Bangladeshi IT",
  description:
    "Bangladeshi IT-এর service ও website ব্যবহারের Terms & Conditions।",
  path: "/terms",
});

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
