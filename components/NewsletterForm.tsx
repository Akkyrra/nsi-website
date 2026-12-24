"use client";

import { useState } from "react";

type NewsletterState = "idle" | "submitting" | "success" | "error";

const inputBase =
  "font-inter text-sm rounded px-4 py-3 outline-none transition-colors w-full focus:border-gold focus:ring-1 focus:ring-gold";
const inputLight = "text-navy placeholder:text-navy/35 border border-navy/20";
const inputDark = "text-white placeholder:text-white/40 border border-white/30 bg-white/10";

export default function NewsletterForm({ variant = "light" }: { variant?: "light" | "dark" }) {
  const [nlState, setNlState] = useState<NewsletterState>("idle");
  const [nlAgreed, setNlAgreed] = useState(false);
  const dark = variant === "dark";
  const input = `${inputBase} ${dark ? inputDark : inputLight}`;

  async function handleNewsletter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setNlState("submitting");
    const data = new FormData(e.currentTarget);
    try {
      const res = await fetch("https://formspree.io/f/mlgkzjov", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setNlState("success");
        (e.target as HTMLFormElement).reset();
      } else {
        setNlState("error");
      }
    } catch {
      setNlState("error");
    }
  }

  if (nlState === "success") {
    return (
      <div className="border border-gold/30 rounded px-5 py-6 text-center flex flex-col gap-2">
        <p className="font-inter text-xs font-semibold text-gold tracking-widest uppercase">
          Thank You
        </p>
        <p className={`font-inter text-sm leading-relaxed ${dark ? "text-white/80" : "text-navy/70"}`}>
          ご登録ありがとうございます。<br />最新のニュースレターをお届けします。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleNewsletter} className="flex flex-col gap-3">
      <input type="text" name="name" placeholder="お名前" required className={input} />
      <input type="text" name="organization" placeholder="所属（会社名・団体名）" className={input} />
      <input type="email" name="email" placeholder="your@email.com" required className={input} />
      {nlState === "error" && (
        <p className={`font-inter text-xs ${dark ? "text-red-300" : "text-red-500"}`}>
          送信に失敗しました。再度お試しください。
        </p>
      )}
      <label className="flex items-start gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={nlAgreed}
          onChange={(e) => setNlAgreed(e.target.checked)}
          className={`mt-0.5 w-4 h-4 flex-shrink-0 cursor-pointer ${dark ? "accent-gold" : "accent-navy"}`}
        />
        <span className={`font-inter text-xs leading-relaxed ${dark ? "text-white/65" : "text-navy/55"}`}>
          <a
            href="https://dcxforce.co.jp/privacy-policy/#link1"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gold transition-colors"
          >
            プライバシーポリシー
          </a>
          に同意する
        </span>
      </label>
      <button
        type="submit"
        disabled={nlState === "submitting" || !nlAgreed}
        id="gtm-newsletter-submit"
        className={`font-inter text-sm font-semibold px-5 py-3 rounded transition-colors tracking-widest uppercase disabled:opacity-40 ${
          dark ? "bg-gold text-navy hover:bg-gold/85" : "bg-navy text-gold hover:bg-navy/85"
        }`}
      >
        {nlState === "submitting" ? "送信中..." : "登録する"}
      </button>
    </form>
  );
}
