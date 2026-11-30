import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";

// Metadata only - the page itself is a client component and cannot export it.
export const metadata: Metadata = pageMeta({
  title: "Privacy Policy | Bangladeshi IT",
  description:
    "Bangladeshi IT কীভাবে আপনার তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষিত রাখে - আমাদের Privacy Policy।",
  path: "/privacy",
});

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
