export interface Report {
  number: string; // "#004"
  category: string; // "CREATOR ECONOMY"
  title: string;
  subtitle?: string;
  summary?: string; // トップの Featured 用の要約
  href: string;
  date: string; // "2026.12.24"（公開日。/news と揃える）
}

// 新しいレポートは配列に追加する（並びはトップ側で日付の降順に整える）
export const reports: Report[] = [
  {
    number: "#005",
    category: "AI & CONSUMERS",
    title: "AI×生活者の「二重デコーディング（Double Decoding）」",
    subtitle: "「AIに選ばれる」の誤解を超えて",
    summary:
      "生活者はAIに買い物を「代行」させているのではない。機械が読み換えた世界を、もう一度自分の文脈で読み直している。AIと生活者が入れ子になって読み合う構造を「二重デコーディング」として定式化し、企業コミュニケーションとブランド資産の再設計を論じる。",
    href: "/reports/005",
    date: "2026.12.29",
  },
  {
    number: "#004",
    category: "CREATOR ECONOMY",
    title: "クリエイターは企業になる",
    subtitle: "人気が事業を生み、資本として値付けされる回路",
    summary:
      "クリエイターは、商品をつくり、販路を持ち、企業として買収される存在になった。インフルエンサー活用が4P全体へ広がる構図と、人気が事業になり資本として値付けされる市場の現在を描き、その統合の担い手は誰かを問う。",
    href: "/reports/004",
    date: "2026.12.24",
  },
  {
    number: "#003",
    category: "INTANGIBLE ASSETS",
    title: "Intangible Integration",
    subtitle: "「伝え方の統合」から「無形資産の統合」へ",
    summary:
      "広告産業のインテグレーション史から、Intangible IntegrationとMultiplier Deploymentという新しい経営実践を構想する。",
    href: "/reports/003",
    date: "2026.10.02",
  },
  {
    number: "#002",
    category: "INFLUENCER MARKETING",
    title: "インフルエンサー施策が終わったあと、ブランドに何が残るか",
    href: "/reports/002",
    date: "2026.08.31",
  },
  {
    number: "#001",
    category: "SNS MARKETING",
    title: "ファン資本の再設計",
    subtitle: "AI時代のSNSマーケティングを、運用から資本形成へ",
    href: "/reports/001",
    date: "2026.06.24",
  },
];
