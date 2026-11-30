"use client";

import { useEffect, useState } from "react";
import Image from "@/components/Img";

// Upcoming product lines ("أصناف جديدة"), shown blurred as a teaser below the lineup.
// Pictures live in /public/products/soon/<line>-<n>.jpg (800×1000).
// `flavors` are the colours of each flavour, shown as a strip — a hint, without names.
const SOON = [
  { n: 1, ar: "عصائر الفواكه", en: "Fruit Drinks", count: "06", images: 6,
    flavors: ["#b3122e", "#f28c1b", "#f5c518", "#f6a21a", "#f4a27c", "#8e3b8f"] },
  { n: 2, ar: "شاي مثلّج", en: "Iced Tea", count: "04", images: 4,
    flavors: ["#e8445a", "#f3dd1c", "#f39a4a", "#f28c8c"] },
  { n: 3, ar: "قهوة مثلّجة", en: "Iced Coffee", count: "02", images: 1,
    flavors: ["#e9dcc5", "#6b3f2a"] },
  { n: 4, ar: "مشروب غازي", en: "Soda", count: "01", images: 1,
    flavors: ["#5b2463"] },
];

const TAPE = ["قريباً", "Coming Soon", "أصناف جديدة", "New Lines"];

function SoonCard({ item, index }: { item: (typeof SOON)[number]; index: number }) {
  const [shown, setShown] = useState(0);

  // Lines with several flavours slowly cross-fade between their pictures.
  useEffect(() => {
    if (item.images < 2) return;
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      timer = setInterval(() => setShown((s) => (s + 1) % item.images), 2800);
    }, index * 700);
    return () => { clearTimeout(start); clearInterval(timer); };
  }, [item.images, index]);

  return (
    <article className={`soon-card group relative ${index % 2 === 1 ? "lg:mt-16" : ""}`}>
      {/* Hover only animates transform + opacity (cheap for the GPU), like the lineup cards */}
      <div className="soon-lift relative">
        {/* Lime glow under the card, faded in on hover */}
        <div
          aria-hidden="true"
          className="soon-fade pointer-events-none absolute inset-x-6 bottom-0 top-1/3 rounded-[14px] bg-[var(--lime)]/25 opacity-0 blur-2xl group-hover:opacity-100"
        />

        <div className="relative isolate aspect-[4/5] overflow-hidden rounded-[14px] bg-[#0c0d10] ring-1 ring-white/10">
          {/* Blurred pictures — enough to hint at the product, not enough to read it.
              Two layers: 4px (phone) / 8px blur, and a ~20% clearer one that fades in on hover
              (fading opacity is smooth; animating the blur itself stutters). */}
          {[
            "blur-[4px] md:blur-[8px]",
            "soon-fade blur-[3px] md:blur-[6.5px] opacity-0 group-hover:opacity-100",
          ].map((layer) => (
            <div key={layer} aria-hidden="true" className={`absolute inset-0 scale-[1.15] ${layer}`}>
              {Array.from({ length: item.images }, (_, i) => (
                <Image
                  key={i}
                  src={`/products/soon/${item.n}-${i + 1}.jpg`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-opacity duration-1000 ease-in-out"
                  style={{ opacity: i === shown ? 1 : 0 }}
                />
              ))}
            </div>
          ))}

          {/* Dark shade (lifts a little on hover so the picture shows more) */}
          <div className="soon-fade absolute inset-0 bg-[linear-gradient(to_top,#05060a_0%,rgba(5,6,10,0.3)_45%,transparent_65%,rgba(5,6,10,0.45)_100%)] group-hover:opacity-80" />

          {/* Big line number */}
          <span
            className="display absolute right-3 top-2 select-none text-[44px] text-transparent md:right-4 md:text-[84px]"
            style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.55)" }}
            dir="ltr"
          >
            {String(item.n).padStart(2, "0")}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-4 md:p-5" dir="rtl">
            <h3 className="readex text-xl leading-tight text-white md:text-[26px]">{item.ar}</h3>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <p className="space whitespace-nowrap text-xs font-semibold uppercase tracking-wide text-white/45 max-md:hidden" dir="ltr">
                {item.en}
              </p>
              <p className="readex whitespace-nowrap text-xs text-white/60">
                <span className="display text-base text-[var(--lime)]" dir="ltr">{item.count}</span>{" "}
                {item.count === "01" ? "نكهة" : "نكهات"}
              </p>
            </div>
          </div>

          {/* Lime edge, faded in on hover */}
          <div
            aria-hidden="true"
            className="soon-fade pointer-events-none absolute inset-0 rounded-[14px] opacity-0 ring-1 ring-inset ring-[var(--lime)]/50 group-hover:opacity-100"
          />
        </div>
      </div>

      {/* Flavour colours */}
      <div className="soon-bar mt-3 flex h-1.5 gap-1 overflow-hidden rounded-full" dir="ltr" aria-hidden="true">
        {item.flavors.map((c, i) => (
          <span key={i} className="flex-1" style={{ backgroundColor: c }} />
        ))}
      </div>
    </article>
  );
}

// One run of the tape's words. Rendered twice side by side; each run is wider than any screen.
function TapeRun() {
  return (
    <div className="flex shrink-0 items-center">
      {Array.from({ length: 6 }, (_, r) =>
        TAPE.map((word, i) => (
          <span key={`${r}-${i}`} className="flex shrink-0 items-center">
            <span
              className={`whitespace-nowrap px-7 text-[13px] font-bold text-black md:px-10 md:text-[15px] ${
                /[a-z]/i.test(word) ? "space uppercase tracking-[0.28em]" : "readex"
              }`}
            >
              {word}
            </span>
            <span className="h-[5px] w-[5px] shrink-0 rotate-45 bg-black/70" />
          </span>
        ))
      )}
    </div>
  );
}

export default function ProductsSoon() {
  return (
    <>
      <style>{`
        @keyframes soon-tape { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
        .soon-tape { animation: soon-tape 70s linear infinite; will-change: transform; }
        .soon-lift { transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; }
        .soon-card:hover .soon-lift { transform: translateY(-8px) scale(1.025); }
        .soon-fade { transition: opacity 600ms cubic-bezier(0.22, 1, 0.36, 1); }
        .soon-bar { transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1); transform-origin: center; }
        .soon-card:hover .soon-bar { transform: translateY(-4px) scaleY(1.4); }
        @media (prefers-reduced-motion: reduce) { .soon-tape { animation: none; } }
      `}</style>

      {/* Lime tape, tilted across the seam between the white lineup and this dark section.
          dir=ltr so the strip starts from the left edge (the page itself is RTL — that is what
          made the old strip "run out"). Two identical runs: sliding by exactly one run loops
          with no gap. */}
      <div className="relative z-20 mt-24 h-0 md:mt-32" dir="ltr" aria-hidden="true" style={{ overflowX: "clip" }}>
        <div className="absolute -left-[5%] top-0 w-[110%] -translate-y-1/2 -rotate-[2deg] overflow-hidden bg-[var(--lime)] py-3 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.5)] md:py-4">
          <div className="soon-tape flex w-max">
            <TapeRun />
            <TapeRun />
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[var(--bg)] pb-24 pt-10 md:pb-32 md:pt-14">
        {/* Giant faint word behind everything */}
        <p
          aria-hidden="true"
          className="display pointer-events-none absolute inset-x-0 top-24 select-none text-center text-[26vw] leading-none text-white/[0.03]"
        >
          SOON
        </p>

        <div className="relative mx-auto max-w-[1600px] px-6 pt-16 md:px-10 md:pt-24">
          <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1fr_auto] md:items-end" dir="rtl">
            <div>
              <p className="space mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[var(--lime)]" dir="ltr" style={{ textAlign: "right" }}>
                Next from Extron
              </p>
              <h2 className="readex text-[9vw] leading-[1.15] text-white md:text-[4.2vw]">
                أصناف جديدة
                <br />
                <span className="text-white/35">على الطريق.</span>
              </h2>
            </div>
            <p className="readex max-w-xs text-sm leading-relaxed text-white/50">
              عصير، شاي مثلّج، قهوة مثلّجة ومشروب غازي — أربع أصناف جاية قريباً. خليك قريب.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6" dir="rtl">
            {SOON.map((item, i) => (
              <SoonCard key={item.n} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
