import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import AboutPageContent from "@/components/modules/About/AboutPageContent";
import CtaSection from "@/components/modules/Home/CtaSection";

const TITLE = "About Us | Bangladeshi IT";
const DESCRIPTION =
  "Bangladeshi IT is a software and digital agency helping businesses go online, run smarter and grow faster - websites, e-commerce, POS/ERP software and digital marketing.";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <AboutPageContent />
      <CtaSection />
    </>
  );
}
