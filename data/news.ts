export type NewsCategory = "MEDIA" | "REPORT" | "NEWSLETTER" | "EVENT" | "BOOK";

export interface NewsItem {
  date: string; // "2026.10.28" 形式
  category: NewsCategory;
  title: string;
  href: string;
  external?: boolean;
  outlet?: string; // 媒体名。MEDIA/BOOK のみ。トップの媒体名の帯に使う
  headline?: string; // トップの注目カードに大きく出す短い見出し（無ければ title）
}

// ── ニュース一覧 ──────────────────────────────────────────
// 追加するときは先頭に追記（新しい順）。/news とトップの NEWS & MEDIA が共通で使う
export const news: NewsItem[] = [
  {
    date: "2026.12.29",
    category: "REPORT",
    title: "#005 AI×生活者の「二重デコーディング（Double Decoding）」 公開",
    href: "/reports/005",
    external: false,
  },
  {
    date: "2026.12.24",
    category: "REPORT",
    title: "#004 クリエイターは企業になる ―― 人気が事業を生み、資本として値付けされる回路 公開",
    href: "/reports/004",
    external: false,
  },
  {
    date: "2026.11.12",
    category: "EVENT",
    title: "NSI主催のオンラインセミナー「AI時代のSNSマーケティング」を開催",
    href: "https://dcxforce.co.jp/11-20%ef%bc%88%e9%87%91%ef%bc%89%e3%81%ab%e3%82%aa%e3%83%b3%e3%83%a9%e3%82%a4%e3%83%b3%e3%82%bb%e3%83%9f%e3%83%8a%e3%83%bc%e3%80%8cai%e6%99%82%e4%bb%a3%e3%81%aesns%e3%83%9e%e3%83%bc%e3%82%b1%e3%83%86/",
    external: true,
  },
  {
    date: "2026.10.28",
    category: "MEDIA",
    title: "Forbes JAPAN「無形資産時代、広告・マーケの新たな役割　「どの施策で売れた？」の次に問うべきこと」を寄稿",
    href: "https://forbesjapan.com/articles/detail/107307",
    external: true,
    outlet: "Forbes JAPAN",
    headline: "無形資産時代、広告・マーケの新たな役割",
  },
  {
    date: "2026.10.05",
    category: "BOOK",
    title: "『広告白書2026-27年版』に「AI時代のSNSは「関心市場」へ」を共著者として執筆",
    href: "https://www.nikkei-koken.gr.jp/publication/6560/",
    external: true,
    outlet: "広告白書",
  },
  {
    date: "2026.10.02",
    category: "REPORT",
    title: "#003 Intangible Integration ―― 「伝え方の統合」から「無形資産の統合」へ 公開",
    href: "/reports/003",
    external: false,
  },
  {
    date: "2026.09.15",
    category: "MEDIA",
    title: "朝日新聞 Business Hub「無形資産」を寄稿",
    href: "https://adv.asahi.com/series/commentary/16869420",
    external: true,
    outlet: "朝日新聞 Business Hub",
  },
  {
    date: "2026.08.31",
    category: "REPORT",
    title: "#002 インフルエンサー施策が終わったあと、ブランドに何が残るか 公開",
    href: "/reports/002",
    external: false,
  },
  {
    date: "2026.06.24",
    category: "MEDIA",
    title: "NSIの開設、そして第一弾レポートの発表についてプレスリリースを配信しました",
    href: "https://prtimes.com/main/html/rd/p/000000003.000183425.html",
    external: true,
  },
  {
    date: "2026.06.24",
    category: "REPORT",
    title: "#001 ファン資本の再設計 公開",
    href: "/reports",
    external: false,
  },
];
