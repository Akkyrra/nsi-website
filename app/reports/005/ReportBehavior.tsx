"use client";

import { useEffect } from "react";

// Port of the inline script in the source HTML: mobile TOC drawer, desktop TOC rail
// scroll-spy, and the mobile "see whole / zoom" toggle on wide SVG figures.
// The markup is injected via dangerouslySetInnerHTML, so everything is wired up
// imperatively here and fully undone on cleanup (safe under StrictMode double-mount).
const IDS = ["summary", "s1", "s2", "s3", "s4", "s5", "s6", "dl"];

export default function ReportBehavior() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".nsi005");
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const on = (el: Element | null, type: string, fn: EventListener) => {
      if (!el) return;
      el.addEventListener(type, fn);
      cleanups.push(() => el.removeEventListener(type, fn));
    };

    // --- mobile drawer ---
    const drawer = root.querySelector<HTMLElement>("#tocDrawer");
    const open = () => drawer?.classList.add("is-open");
    const close = () => drawer?.classList.remove("is-open");
    on(root.querySelector("#tocOpen"), "click", open);
    on(root.querySelector("#tocClose"), "click", close);
    on(drawer, "click", (e) => {
      if (e.target === drawer) close();
    });
    drawer?.querySelectorAll("a").forEach((a) => on(a, "click", close));
    cleanups.push(close);

    // --- desktop rail: click to scroll + scroll-spy ---
    const railButtons = Array.from(root.querySelectorAll<HTMLButtonElement>(".toc-rail button[data-toc]"));
    railButtons.forEach((btn) => {
      const target = document.getElementById(btn.getAttribute("data-toc") || "");
      if (target) on(btn, "click", () => target.scrollIntoView({ behavior: "smooth" }));
    });

    if ("IntersectionObserver" in window) {
      const targets = IDS.map((id) => ({ id, el: document.getElementById(id) })).filter(
        (t): t is { id: string; el: HTMLElement } => !!t.el
      );
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const hit = targets.find((t) => t.el === entry.target);
            if (hit) {
              railButtons.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-toc") === hit.id));
            }
          });
        },
        { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
      );
      targets.forEach((t) => obs.observe(t.el));
      cleanups.push(() => obs.disconnect());
    }

    // --- mobile figure fit/scroll toggle ---
    const scrollers = Array.from(root.querySelectorAll<HTMLElement>(".fig-scroll"));
    scrollers.forEach((scroller) => {
      if (scroller.previousElementSibling?.classList.contains("fig-toggle")) return;
      const toggle = document.createElement("div");
      toggle.className = "fig-toggle";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = "全体を見る";
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", () => {
        const fit = scroller.classList.toggle("is-fit");
        btn.textContent = fit ? "拡大して読む" : "全体を見る";
        btn.setAttribute("aria-pressed", String(fit));
      });
      toggle.appendChild(btn);
      scroller.parentNode?.insertBefore(toggle, scroller);
      cleanups.push(() => {
        toggle.remove();
        scroller.classList.remove("is-fit");
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
