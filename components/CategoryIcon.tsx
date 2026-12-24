import { FileText, Tv, BookOpen, CalendarDays, Mail, type LucideIcon } from "lucide-react";
import type { NewsCategory } from "@/data/news";

// カテゴリのアイコンはここに一元化する。サイト全体（トップ・/news）でこれを使う
export const CATEGORY_ICON: Record<NewsCategory, LucideIcon> = {
  REPORT: FileText,
  MEDIA: Tv,
  BOOK: BookOpen,
  EVENT: CalendarDays,
  NEWSLETTER: Mail,
};

/** 濃紺の丸＋金のアイコン */
export function CategoryBadge({
  category,
  size = "md",
}: {
  category: NewsCategory;
  size?: "sm" | "md";
}) {
  const Icon = CATEGORY_ICON[category];
  const box = size === "sm" ? "h-6 w-6" : "h-9 w-9";
  const icon = size === "sm" ? 13 : 17;
  return (
    <span
      className={`inline-flex ${box} shrink-0 items-center justify-center rounded-full bg-navy text-gold`}
      aria-hidden="true"
    >
      <Icon size={icon} strokeWidth={1.75} />
    </span>
  );
}
