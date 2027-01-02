import Link from "next/link";
import type { ReactNode } from "react";
import { FileText, Tv, BookOpen, MessageCircle, Users, Megaphone, Gem, Store, Bot, type LucideIcon } from "lucide-react";
import { CategoryBadge } from "@/components/CategoryIcon";
import type { NewsItem } from "@/data/news";
import type { Report } from "@/data/reports";

export const parseDate = (d: string) => new Date(d.replace(/\./g, "-")).getTime();

const MEDIA_OUTLETS: { name: string; icon: LucideIcon }[] = [
  { name: "Forbes JAPAN", icon: Tv },
  { name: "日経電子版 Think!", icon: MessageCircle },
  { name: "朝日新聞 Business Hub", icon: Tv },
  { name: "広告白書", icon: BookOpen },
];

const THEMES: { label: string; en: string; href: string; icon: LucideIcon }[] = [
  { label: "ファン資本", en: "Fandomain Capital", href: "/reports/001", icon: Users },
  { label: "インフルエンサー施策の資産化", en: "After the Campaign", href: "/reports/002", icon: Megaphone },
  { label: "無形資産の統合", en: "Intangible Integration", href: "/reports/003", icon: Gem },
  { label: "クリエイターの事業化", en: "Creator Enterprise", href: "/reports/004", icon: Store },
  { label: "AI時代の生活者行動", en: "Double Decoding", href: "/reports/005", icon: Bot },
];

// light: 紺地の上で使うラベル。現状は同じ gold だが、呼び出し側の意図を残す
function Label({ children }: { children: ReactNode; light?: boolean }) {
  return (
    <span className="font-inter text-xs font-semibold tracking-[0.2em] text-gold uppercase">
      {children}
    </span>
  );
}

function SmartLink({
  href,
  external,
  className,
  children,
}: {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/* ① Hero：ミッション + Featured Report */
export function Hero({ featured }: { featured: Report }) {
  return (
    <section className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 lg:py-28 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-between">
          <div>
            <Label light>New Strategy Institute — Our Mission</Label>
            <h1 className="mt-6 font-playfair text-3xl lg:text-[44px] font-bold leading-snug lg:leading-[1.4]">
              事業価値を蓄積するための戦略を再設計する
            </h1>
            <p className="mt-6 max-w-xl font-inter text-base leading-loose text-white/70">
              ファイナンスからナラティブまで、我々はその全体を構想します。New Strategy Institute by
              DCXforceは、ソーシャル、ファイナンス、AI、ナラティブの交差点から、企業・事業のグロース戦略を研究するシンクタンクです。
            </p>
            <Link
              href="/about"
              id="gtm-about-nsi"
              className="mt-8 inline-flex items-center gap-2 border border-white/40 px-6 py-3 font-inter text-sm font-semibold hover:bg-white hover:text-navy transition-colors"
            >
              About NSI →
            </Link>
          </div>
          <p className="mt-14 font-playfair text-lg lg:text-xl italic text-gold">
            Strategy, done right, creates resonance.
          </p>
        </div>

        <Link
          href={featured.href}
          className="group flex flex-col justify-between rounded-sm border border-white/25 bg-white/[0.04] p-8 lg:p-10 transition-colors hover:bg-white/[0.08]"
        >
          <div>
            <Label light>Featured Report</Label>
            <p className="mt-4 font-inter text-xs tracking-[0.16em] text-white/50 uppercase">
              {featured.category} · {featured.number}
            </p>
            <h2 className="mt-4 font-playfair text-2xl lg:text-[30px] font-bold leading-snug">
              {featured.title}
              {featured.subtitle && (
                <span className="mt-2 block text-lg lg:text-xl font-medium text-white/75">
                  {featured.subtitle}
                </span>
              )}
            </h2>
            {featured.summary && (
              <p className="mt-6 font-inter text-sm leading-loose text-white/65">{featured.summary}</p>
            )}
          </div>
          <span className="mt-8 border-t border-white/20 pt-5 font-inter text-sm font-semibold tracking-[0.14em] text-gold uppercase group-hover:text-white transition-colors">
            Read Report →
          </span>
        </Link>
      </div>
    </section>
  );
}

/* ② NewsStrip：最新3件の帯 */
export function NewsStrip({ news }: { news: NewsItem[] }) {
  const latest = [...news].sort((a, b) => parseDate(b.date) - parseDate(a.date)).slice(0, 3);
  if (latest.length === 0) return null;
  return (
    <section className="border-b border-navy/10 bg-[#f9f8f5]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
        <Label>News</Label>
        <ul className="grid flex-1 gap-4 lg:grid-cols-3 lg:gap-8">
          {latest.map((n) => (
            <li key={`${n.date}-${n.title}`}>
              <SmartLink href={n.href} external={n.external} className="flex gap-3 hover:opacity-70 transition-opacity">
                <CategoryBadge category={n.category} />
                <span className="min-w-0">
                  <span className="font-inter text-[11px] font-semibold tracking-[0.1em] text-navy/45 uppercase">
                    {n.date} · {n.category}
                  </span>
                  <p className="mt-1 line-clamp-2 font-inter text-sm leading-relaxed text-navy">{n.title}</p>
                </span>
              </SmartLink>
            </li>
          ))}
        </ul>
        <Link
          href="/news"
          className="shrink-0 font-inter text-xs font-semibold tracking-widest text-navy uppercase hover:text-gold transition-colors"
        >
          All News →
        </Link>
      </div>
    </section>
  );
}

/* ③ ReportsGrid：全レポート（最新が左） */
export function ReportsGrid({ reports }: { reports: Report[] }) {
  const sorted = [...reports].sort((a, b) => parseDate(b.date) - parseDate(a.date));
  return (
    <section className="bg-white py-20 lg:py-28" id="reports">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="mb-10 flex items-baseline justify-between pb-4 border-b border-navy/10">
          <Label>Reports</Label>
          <Link
            href="/reports"
            className="font-inter text-xs font-semibold tracking-widest text-navy uppercase hover:text-gold transition-colors"
          >
            All Reports →
          </Link>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((r, i) => (
            <Link
              key={r.number}
              href={r.href}
              style={{ clipPath: "polygon(0 0, 84% 0, 100% 12%, 100% 100%, 0 100%)" }}
              className={`group relative flex min-h-[260px] flex-col p-7 transition-transform hover:-translate-y-1 ${
                i === 0 ? "bg-navy text-white" : "bg-[#eef1f6] text-navy"
              }`}
            >
              {/* 角の折り返し */}
              <span
                aria-hidden="true"
                className={`absolute right-0 top-0 h-[12%] w-[16%] ${i === 0 ? "bg-[#26407a]" : "bg-[#d7dde8]"}`}
                style={{ clipPath: "polygon(0 0, 0 100%, 100% 100%)" }}
              />
              <FileText
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className={i === 0 ? "text-gold" : "text-navy"}
              />
              <span className={`mt-4 font-playfair text-3xl font-bold ${i === 0 ? "text-gold" : "text-navy"}`}>
                {r.number}
              </span>
              <span
                className={`mt-3 font-inter text-[11px] font-semibold tracking-[0.16em] uppercase ${
                  i === 0 ? "text-white/70" : "text-gold"
                }`}
              >
                {r.category}
              </span>
              <h3 className="mt-3 font-playfair text-xl font-bold leading-snug group-hover:underline">{r.title}</h3>
              {r.subtitle && (
                <p className={`mt-2 font-inter text-sm leading-relaxed ${i === 0 ? "text-white/70" : "text-navy/60"}`}>
                  {r.subtitle}
                </p>
              )}
              <span className={`mt-auto pt-6 font-inter text-xs tracking-widest ${i === 0 ? "text-white/55" : "text-navy/45"}`}>
                {i === 0 ? "LATEST · " : ""}
                {r.date}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ④⑤ MediaThemes：媒体名一覧 + 研究テーマ */
export function MediaThemes() {
  return (
    <section className="border-t border-navy/10 bg-[#f9f8f5] py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <Label>Media &amp; Writing</Label>
          <p className="mt-3 font-inter text-sm text-navy/55">寄稿・執筆・コメンテーターとしての主な発信先</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {MEDIA_OUTLETS.map(({ name, icon: Icon }) => (
              <li
                key={name}
                className="inline-flex items-center gap-2 rounded-full border border-navy px-4 py-2 font-playfair text-base font-semibold text-navy"
              >
                <Icon size={16} strokeWidth={1.75} aria-hidden="true" className="text-gold" />
                {name}
              </li>
            ))}
          </ul>
          <Link
            href="/news?category=MEDIA"
            className="mt-6 inline-block font-inter text-xs font-semibold tracking-widest text-navy uppercase hover:text-gold transition-colors"
          >
            Media Archive →
          </Link>
        </div>

        <div>
          <Label>Research Themes</Label>
          <p className="mt-3 font-inter text-sm text-navy/55">ソーシャル、ファイナンス、AI、ナラティブの交差点</p>
          <ul className="mt-6">
            {THEMES.map((t) => (
              <li key={t.en} className="border-t border-navy/10 last:border-b">
                <Link
                  href={t.href}
                  className="flex items-baseline justify-between gap-4 py-4 hover:opacity-70 transition-opacity"
                >
                  <span className="flex items-center gap-3 font-playfair text-lg font-semibold text-navy">
                    <t.icon size={20} strokeWidth={1.6} aria-hidden="true" className="text-gold" />
                    {t.label}
                  </span>
                  <span className="shrink-0 font-inter text-xs font-semibold tracking-[0.1em] text-gold">
                    {t.en} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ⑥ CtaBand：ニュースレター + 相談 + Podcast */
export function CtaBand({ NewsletterSlot }: { NewsletterSlot: ReactNode }) {
  return (
    <section className="bg-navy py-16 text-white lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div id="newsletter">
          <Label light>NSI Newsletter</Label>
          <p className="mt-4 font-playfair text-2xl font-bold leading-snug">
            AIが駆動するソーシャルトレンド、熱狂を生むナラティブ、マーケティング戦略を読み解く。
          </p>
          <div className="mt-8 max-w-md">{NewsletterSlot}</div>
        </div>
        <div className="flex flex-col gap-8 lg:border-l lg:border-white/20 lg:pl-12">
          <div>
            <Label light>Contact</Label>
            <p className="mt-3 font-inter text-sm leading-relaxed text-white/70">
              研究テーマに関するご相談、取材・登壇のご依頼はこちらから。
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-block bg-gold px-6 py-3 font-inter text-sm font-bold text-navy hover:opacity-90 transition-opacity"
            >
              相談する →
            </Link>
          </div>
          <div id="podcast" className="border-t border-white/20 pt-6">
            <Label light>Podcast</Label>
            <p className="mt-2 font-inter text-sm text-white/55">Coming soon — まもなく配信開始予定</p>
          </div>
        </div>
      </div>
    </section>
  );
}
