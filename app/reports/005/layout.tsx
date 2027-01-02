import type { Metadata } from "next";

const URL = "https://nsi.dcxforce.co.jp/reports/005";
const OG_IMAGE = "https://nsi.dcxforce.co.jp/reports/005-og.png";
const TITLE = "AI×生活者の「二重デコーディング（Double Decoding）」 | NSI Report #005 | New Strategy Institute";
const OG_TITLE = "二重デコーディング（Double Decoding） | NSI Report #005";
const DESCRIPTION =
  "生活者はAIに買い物を「代行」させているのではない。機械が読み換えた世界を、もう一度自分の文脈で読み直している。AIと生活者が入れ子になって読み合う構造を「二重デコーディング」として定式化し、企業コミュニケーションとブランド資産の再設計を論じる。";
const PUBLISHED = "2026-12-29";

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
        alt: "NSI Report #005 Double Decoding",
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
  headline: "AI×生活者の「二重デコーディング（Double Decoding）」：「AIに選ばれる」の誤解を超えて",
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

export default function Report005Layout({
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
