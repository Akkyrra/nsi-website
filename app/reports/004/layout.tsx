import type { Metadata } from "next";

const URL = "https://nsi.dcxforce.co.jp/reports/004";
const OG_IMAGE = "https://nsi.dcxforce.co.jp/reports/004-og.png";
const TITLE = "Creator Enterprise | NSI Report #004 | New Strategy Institute";
const OG_TITLE = "Creator Enterprise | NSI Report #004";
const DESCRIPTION =
  "クリエイターは、商品をつくり、販路を持ち、企業として買収される存在になった。インフルエンサー活用が4P全体へ広がる構図と、人気が事業になり資本として値付けされる市場の現在を描き、その統合の担い手は誰かを問う。";
const PUBLISHED = "2026-12-24";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: URL,
  },
  openGraph: {
    type: "article",
    title: OG_TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "New Strategy Institute",
    locale: "ja_JP",
    publishedTime: PUBLISHED,
    authors: ["天野彬"],
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "NSI Report #004 Creator Enterprise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: OG_TITLE,
    description: DESCRIPTION,
    creator: "@a_amano_tweets",
    images: [OG_IMAGE],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Report",
  "@id": URL,
  headline: "Creator Enterprise: From Influencer Marketing to Creator-Led Business",
  description: DESCRIPTION,
  datePublished: PUBLISHED,
  dateModified: PUBLISHED,
  inLanguage: "ja-JP",
  author: {
    "@type": "Person",
    name: "天野彬",
    jobTitle: "Chief Strategy Officer",
    affiliation: {
      "@type": "Organization",
      name: "DCXforce",
    },
  },
  publisher: {
    "@type": "Organization",
    name: "New Strategy Institute by DCXforce",
    url: "https://nsi.dcxforce.co.jp",
  },
  isPartOf: {
    "@type": "WebSite",
    name: "New Strategy Institute",
    url: "https://nsi.dcxforce.co.jp",
  },
};

export default function Report004Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {children}
    </>
  );
}
