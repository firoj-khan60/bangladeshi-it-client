import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LandingJsonLd } from "@/components/shared/JsonLd";
import TrackingHero from "@/components/modules/Landing/TrackingSetup/TrackingHero";
import {
  BusinessTypes,
  FaqAndForm,
  ProcessSteps,
  ToolsStrip,
  WhyTracking,
  WhyUs,
} from "@/components/modules/Landing/TrackingSetup/TrackingSections";
import { LandingPage } from "@/components/modules/Landing/shared";
import { getSiteSettings } from "@/services/siteSetting.services";

const TITLE = "Pixel, GTM, GA4 ও Server-Side Tracking Setup | Bangladeshi IT";
const DESCRIPTION =
  "Facebook Pixel, Conversions API, Google Tag Manager, GA4 ও Server-Side Tracking সেটআপ - আপনার Ads-এর প্রতিটি Conversion সঠিকভাবে Track করুন। ফ্রি Tracking অডিট নিন।";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/services/digital-marketing/tracking-setup",
});

export default async function TrackingSetupPage() {
  const phone = await getSiteSettings()
    .then((res) => res.data?.phone)
    .catch(() => null);

  return (
    <LandingPage>
      <LandingJsonLd
        name="Pixel, GTM, GA4 ও Server-Side Tracking Setup"
        description={DESCRIPTION}
        path="/services/digital-marketing/tracking-setup"
        crumbs={[{ name: "Services", path: "/services" }, { name: "Digital Marketing", path: "/services/digital-marketing" }, { name: "Tracking Setup", path: "/services/digital-marketing/tracking-setup" }]}
      />
      <TrackingHero phone={phone} />
      <ToolsStrip />
      <WhyTracking />
      <BusinessTypes />
      <ProcessSteps />
      <WhyUs />
      <FaqAndForm />
    </LandingPage>
  );
}
