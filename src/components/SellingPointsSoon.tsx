"use client";

import dynamic from "next/dynamic";
import { CITIES } from "@/data/sellingPoints";
import "./SellingPointsMap.css";

const SellingPointsMap = dynamic(() => import("./SellingPointsMap"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-[var(--bg-2)]" />,
});

const noop = () => {};

// "Coming soon" state of the selling points: the map stays as a blurred
// backdrop with no shops on it, under a clean "soon" message.
export default function SellingPointsSoon() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-16 md:px-10 md:pb-24">
      <div className="relative isolate h-[62svh] max-h-[640px] min-h-[420px] overflow-hidden rounded-2xl border border-white/10 md:h-[min(640px,calc(100svh-130px))] md:max-h-none">
        {/* Blurred map backdrop — not interactive */}
        <div
          aria-hidden="true"
          inert
          className="pointer-events-none absolute -inset-6 scale-105 blur-[3px] brightness-[1.35]"
        >
          <SellingPointsMap
            cities={CITIES}
            city={null}
            points={[]}
            selectedId={null}
            userLocation={null}
            onSelect={noop}
            onBackgroundClick={noop}
          />
        </div>

        {/* Soft dark wash so the message reads cleanly */}
        <div className="absolute inset-0 z-[1001] bg-[radial-gradient(ellipse_at_center,rgba(5,6,10,0.7)_0%,rgba(5,6,10,0.25)_75%)]" />

        {/* Message */}
        <div className="absolute inset-0 z-[1002] grid place-items-center px-6 text-center" dir="rtl">
          <div className="flex max-w-md flex-col items-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--lime)]/40 bg-black/50 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--lime)] backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lime)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lime)]" />
              </span>
              <span dir="ltr">Coming Soon</span>
            </span>
            <h2 className="readex text-6xl leading-none text-white md:text-8xl">
              قريباً
            </h2>
            <p className="ar mt-5 text-base leading-relaxed text-white/70 md:text-lg">
              نجهّز لكم خريطة كاملة لكل نقاط بيع إكسترون في فلسطين، مع صور لكل محل.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
