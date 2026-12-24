import type { NewsItem } from "@/data/news";

// トップページ用 NEWS & MEDIA セクション。
// 左カード = MEDIA / BOOK の最新1件（無ければ全体の最新1件）
// 右リスト = 左カード以外の全カテゴリ最新3件
// 媒体名の帯 = MEDIA / BOOK の outlet を新しい順に重複なしで最大4つ（無ければ非表示）

const parseDate = (d: string) => new Date(d.replace(/\./g, "-")).getTime();

const isMedia = (n: NewsItem) => n.category === "MEDIA" || n.category === "BOOK";

function ItemLink({
  item,
  className,
  children,
}: {
  item: NewsItem;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={item.href}
      className={className}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

export default function NewsMediaSection({ news }: { news: NewsItem[] }) {
  const sorted = [...news].sort((a, b) => parseDate(b.date) - parseDate(a.date));
  if (sorted.length === 0) return null;

  const featured = sorted.find(isMedia) ?? sorted[0];
  const rest = sorted.filter((n) => n !== featured).slice(0, 3);
  const outlets = Array.from(
    new Set(sorted.filter(isMedia).map((n) => n.outlet).filter(Boolean) as string[])
  ).slice(0, 4);

  const featuredLabel = featured.outlet
    ? `${featured.outlet} ${featured.category === "BOOK" ? "執筆" : "寄稿"}`
    : featured.category;

  return (
    <section
      className="py-20 lg:py-24 border-t border-navy/10"
      style={{ backgroundColor: "#f9f8f5" }}
      aria-labelledby="news-media-heading"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-10 flex items-baseline justify-between pb-4 border-b border-navy/10">
          <h2
            id="news-media-heading"
            className="font-inter text-xs font-semibold tracking-[0.2em] text-gold uppercase"
          >
            News &amp; Media
          </h2>
          <a
            href="/news"
            className="font-inter text-xs font-semibold text-navy tracking-widest uppercase hover:text-gold transition-colors"
          >
            All News →
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12">
          {/* 左：注目のメディア実績 */}
          <ItemLink
            item={featured}
            className="group flex flex-col justify-between rounded-sm bg-navy p-8 md:p-10 text-white transition-colors hover:bg-navy/90"
          >
            <div>
              <span className="font-inter text-[11px] font-semibold tracking-[0.16em] text-gold uppercase">
                {isMedia(featured) ? "Latest Media" : "Latest"} · {featured.date}
              </span>
              <p className="mt-5 font-playfair text-2xl md:text-[28px] font-bold leading-relaxed">
                {featured.headline ?? featured.title}
              </p>
              <span className="mt-6 inline-block font-inter text-sm text-white/60 group-hover:text-white transition-colors">
                {featuredLabel} →
              </span>
            </div>

            {outlets.length > 0 && (
              <div className="mt-10 border-t border-white/25 pt-5 font-inter text-xs tracking-[0.1em] text-white/60">
                {outlets.join("  ／  ")}
              </div>
            )}
          </ItemLink>

          {/* 右：最新3件 */}
          <ul className="border-b border-navy/10">
            {rest.map((item) => (
              <li key={`${item.date}-${item.title}`} className="border-t border-navy/10">
                <ItemLink item={item} className="block py-5 transition-opacity hover:opacity-70">
                  <span className="font-inter text-[11px] font-semibold tracking-[0.1em] text-navy/45 uppercase">
                    {item.date} · {item.category}
                  </span>
                  <p className="mt-1.5 font-inter text-base leading-relaxed text-navy">
                    {item.title}
                  </p>
                </ItemLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
