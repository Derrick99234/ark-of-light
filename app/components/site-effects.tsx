"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Site-wide scroll animations and small interactions, driven by classes and data attributes in the page markup:
 *   .rv               fades/rises in when scrolled into view (gets .in)
 *   [data-words]      its .w words light up as the heading scrolls through the viewport
 *   [data-parallax]   image drifts gently against the scroll
 *   .track            draggable photo row; buttons in the .track-ctrl just before it scroll it
 *   .progress         reading-progress bar on blog posts
 *   [data-lightbox]   images inside open full-screen when clicked
 * A MutationObserver picks up elements added by client-side navigation.
 */
export function SiteEffects() {
  const [lb, setLb] = useState<{ items: { src: string; alt: string }[]; i: number } | null>(null);

  const openLightbox = useCallback((img: HTMLImageElement) => {
    const imgs = [...document.querySelectorAll<HTMLImageElement>("[data-lightbox] img")];
    setLb({ items: imgs.map((x) => ({ src: x.src, alt: x.alt })), i: Math.max(0, imgs.indexOf(img)) });
  }, []);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bound = new WeakSet<Element>();
    const cleanups: (() => void)[] = [];

    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    let words: HTMLElement[] = [];
    let parallax: HTMLElement[] = [];
    let progress: HTMLElement[] = [];

    const onScroll = () => {
      const vh = innerHeight;
      for (const st of words) {
        const ws = st.querySelectorAll(".w");
        const r = st.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55)));
        const n = reduce ? ws.length : Math.round(p * ws.length);
        ws.forEach((w, i) => w.classList.toggle("on", i < n));
      }
      if (!reduce)
        for (const img of parallax) {
          const r = img.parentElement!.getBoundingClientRect();
          const p = (r.top + r.height / 2 - vh / 2) / vh;
          img.style.transform = `translateY(${-p * 60 - 30}px)`;
        }
      if (progress.length) {
        const h = document.documentElement;
        const pct = (h.scrollTop / Math.max(1, h.scrollHeight - vh)) * 100;
        progress.forEach((el) => (el.style.width = pct + "%"));
      }
    };

    const bindTrack = (tr: HTMLElement) => {
      const ctrl = tr.previousElementSibling?.querySelector(".track-ctrl");
      ctrl?.querySelectorAll<HTMLButtonElement>("button[data-dir]").forEach((b) => {
        b.onclick = () => tr.scrollBy({ left: Number(b.dataset.dir) * 360, behavior: "smooth" });
      });
      let down = false;
      let sx = 0;
      let sl = 0;
      const pd = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        down = true;
        sx = e.clientX;
        sl = tr.scrollLeft;
        tr.classList.add("drag");
      };
      const pm = (e: PointerEvent) => {
        if (down) tr.scrollLeft = sl - (e.clientX - sx);
      };
      const pu = () => {
        down = false;
        tr.classList.remove("drag");
      };
      tr.addEventListener("pointerdown", pd);
      tr.addEventListener("pointermove", pm);
      addEventListener("pointerup", pu);
      cleanups.push(() => removeEventListener("pointerup", pu));
    };

    const scan = () => {
      document.querySelectorAll(".rv:not(.in)").forEach((el) => {
        if (!bound.has(el)) {
          bound.add(el);
          io.observe(el);
        }
      });
      document.querySelectorAll<HTMLElement>(".track").forEach((tr) => {
        if (!bound.has(tr)) {
          bound.add(tr);
          bindTrack(tr);
        }
      });
      document.querySelectorAll<HTMLImageElement>("[data-lightbox] img").forEach((img) => {
        if (!bound.has(img)) {
          bound.add(img);
          img.addEventListener("click", () => openLightbox(img));
        }
      });
      words = [...document.querySelectorAll<HTMLElement>("[data-words]")];
      parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax]")];
      progress = [...document.querySelectorAll<HTMLElement>(".progress")];
      onScroll();
    };

    let queued = 0;
    const mo = new MutationObserver(() => {
      if (!queued) queued = requestAnimationFrame(() => ((queued = 0), scan()));
    });
    mo.observe(document.body, { childList: true, subtree: true });
    scan();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(queued);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cleanups.forEach((f) => f());
    };
  }, [openLightbox]);

  // lightbox keyboard + scroll lock
  useEffect(() => {
    if (!lb) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      if (e.key === "ArrowLeft") setLb((s) => s && { ...s, i: (s.i - 1 + s.items.length) % s.items.length });
      if (e.key === "ArrowRight") setLb((s) => s && { ...s, i: (s.i + 1) % s.items.length });
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [lb]);

  if (!lb) return null;
  const cur = lb.items[lb.i];
  const go = (d: number) => setLb((s) => s && { ...s, i: (s.i + d + s.items.length) % s.items.length });
  return (
    <div className="lightbox open" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={(e) => e.target === e.currentTarget && setLb(null)}>
      <button className="lb-x" aria-label="Close" onClick={() => setLb(null)} autoFocus>
        ✕
      </button>
      <button className="lb-p" aria-label="Previous" onClick={() => go(-1)}>
        ←
      </button>
      {/* eslint-disable-next-line @next/next/no-img-element -- full-size view of an image already on the page */}
      <img src={cur.src} alt={cur.alt} />
      <button className="lb-n" aria-label="Next" onClick={() => go(1)}>
        →
      </button>
    </div>
  );
}
