"use client";

import FadeIn from "./FadeIn";
import { useCountdown } from "@/hooks/useCountdown";
import { weddingDate, venue } from "@/lib/weddingInfo";

export default function WhenWhereSection() {
  const { label } = useCountdown();

  return (
    <section className="bg-[#a8d96c] px-6 py-20 text-[#20301a]">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#20301a]/70">
          WHEN &amp; WHERE
        </p>
      </FadeIn>

      <FadeIn delay={100}>
        <h2 className="mt-3 text-center font-serif text-3xl italic">
          {weddingDate.year}. {String(weddingDate.month).padStart(2, "0")}.{" "}
          {String(weddingDate.day).padStart(2, "0")}
        </h2>
        <p className="mt-1 text-center font-mono text-sm">
          {weddingDate.weekdayLabel} 오전 {weddingDate.hour}시
          {weddingDate.minute ? ` ${weddingDate.minute}분` : ""}
        </p>
      </FadeIn>

      <FadeIn delay={200}>
        <div className="mx-auto mt-8 w-fit rounded-full bg-white/40 px-6 py-2 font-mono text-sm tracking-widest">
          {label}
        </div>
      </FadeIn>

      <FadeIn delay={300}>
        <div className="mx-auto mt-10 max-w-[280px] text-center">
          <p className="font-serif text-xl">{venue.name}</p>
          <p className="mt-1 text-sm">{venue.hallDetail}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#20301a]/80">{venue.roadAddress}</p>
        </div>
      </FadeIn>
    </section>
  );
}
