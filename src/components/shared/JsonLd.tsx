import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import { ISiteSetting } from "@/types/siteSetting.types";

/** Renders schema.org structured data. Invisible - read by search engines only. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Organization + WebSite schema, filled from the admin Site Settings. */
export function SiteJsonLd({ settings }: { settings?: ISiteSetting }) {
  const sameAs = [
    settings?.facebook,
    settings?.youtube,
    settings?.instagram,
    settings?.linkedin,
    settings?.tiktok,
  ].filter((url): url is string => Boolean(url && /^https?:\/\//.test(url)));

  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: settings?.siteName || SITE_NAME,
    url: SITE_URL,
    logo: settings?.logo || absoluteUrl("/logo2.png"),
    description: settings?.description || SITE_DESCRIPTION,
    ...(settings?.email && { email: settings.email }),
    ...(settings?.phone && {
      telephone: settings.phone,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: settings.phone,
        contactType: "customer service",
        areaServed: "BD",
        availableLanguage: ["Bengali", "English"],
      },
    }),
    ...(settings?.address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: settings.address,
        addressCountry: "BD",
      },
    }),
    ...(sameAs.length > 0 && { sameAs }),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: settings?.siteName || SITE_NAME,
    inLanguage: ["bn-BD", "en"],
    publisher: { "@id": `${SITE_URL}/#organization` },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/blogs?searchTerm={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <JsonLd
      data={{ "@context": "https://schema.org", "@graph": [organization, website] }}
    />
  );
}

type Crumb = { name: string; path: string };

/**
 * Service + BreadcrumbList (+ FAQPage when FAQs are shown on the page)
 * for the landing pages.
 */
export function LandingJsonLd({
  name,
  description,
  path,
  crumbs,
  faqs,
}: {
  name: string;
  description: string;
  path: string;
  crumbs: Crumb[];
  faqs?: { q: string; a: string }[];
}) {
  const url = absoluteUrl(path);
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      description,
      url,
      serviceType: name,
      areaServed: { "@type": "Country", name: "Bangladesh" },
      provider: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map(
        (crumb, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: crumb.name,
          item: absoluteUrl(crumb.path),
        }),
      ),
    },
  ];

  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    });
  }

  return <JsonLd data={{ "@context": "https://schema.org", "@graph": graph }} />;
}
