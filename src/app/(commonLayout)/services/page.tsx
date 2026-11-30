import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import {
  ServicesOverviewForm,
  ServicesOverviewGrid,
  ServicesOverviewHero,
} from "@/components/modules/Landing/Services/ServiceSections";
import { LandingPage } from "@/components/modules/Landing/shared";

const TITLE = "Our Services - Website, Software ও Digital Marketing | Bangladeshi IT";
const DESCRIPTION =
  "E-commerce Website, Web ও App Development, Custom Software, POS, ERP, CRM, HRM, Digital Marketing, SEO ও Graphic Design - আপনার ব্যবসার জন্য সব Service এক জায়গায়।";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/services",
});

export default function ServicesPage() {
  return (
    <LandingPage>
      <ServicesOverviewHero />
      <ServicesOverviewGrid />
      <ServicesOverviewForm />
    </LandingPage>
  );
}
