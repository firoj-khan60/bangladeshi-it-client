import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LandingJsonLd } from "@/components/shared/JsonLd";
import PosHero from "@/components/modules/Landing/Pos/PosHero";
import {
  BeforeAfter,
  DashboardInsights,
  Modules,
  PosFaqAndForm,
  PosProcess,
} from "@/components/modules/Landing/Pos/PosSections";
import { IndustryGrid } from "@/components/modules/Landing/Pos/PosIndustrySections";
import { LandingPage } from "@/components/modules/Landing/shared";
import { getSiteSettings } from "@/services/siteSetting.services";

const TITLE = "POS Software - Sale, Stock, Accounting ও HRM | Bangladeshi IT";
const DESCRIPTION =
  "সুপার শপ, ফ্যাশন, ফার্মেসি, ইলেকট্রনিক্সসহ যেকোনো ব্যবসার জন্য POS Software - Sale, Purchase, Stock, Expense, Accounting ও HRM এক Dashboard-এ। ফ্রি ডেমো বুক করুন।";

export const metadata: Metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: "/solutions/pos",
});

export default async function PosPage() {
  const phone = await getSiteSettings()
    .then((res) => res.data?.phone)
    .catch(() => null);

  return (
    <LandingPage>
      <LandingJsonLd
        name="POS Software"
        description={DESCRIPTION}
        path="/solutions/pos"
        crumbs={[{ name: "POS Software", path: "/solutions/pos" }]}
      />
      <PosHero phone={phone} />
      <IndustryGrid
        title={
          <>
            আপনার ব্যবসার ধরন অনুযায়ী <span className="text-highlight">POS</span>
          </>
        }
        subtitle="প্রতিটি ব্যবসার হিসাব আলাদা। আপনার ব্যবসা বেছে নিন - দেখুন POS সেখানে কীভাবে কাজ করে।"
      />
      <BeforeAfter />
      <Modules />
      <DashboardInsights />
      <PosProcess />
      <PosFaqAndForm />
    </LandingPage>
  );
}
