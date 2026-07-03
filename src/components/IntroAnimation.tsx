"use client";

import { useEffect, useMemo, useState } from "react";

const RIBBON_COUNT = 5;

export default function IntroAnimation() {
  const [phase, setPhase] = useState<"ribbons" | "petals" | "done">("ribbons");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("petals"), 1000);
    const t2 = setTimeout(() => setPhase("done"), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  const petals = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: 2.2 + Math.random() * 1.4,
        size: 8 + Math.random() * 10,
        rotate: Math.random() * 360,
      })),
    []
  );

  if (phase === "done") return null;

  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center overflow-hidden bg-[#f2f8ed] transition-opacity duration-700"
      style={{ opacity: phase === "petals" ? 1 : 1 }}
      aria-hidden="true"
    >
      {/* 리본 스트립 */}
      <div className="absolute inset-0 flex">
        {Array.from({ length: RIBBON_COUNT }).map((_, i) => (
          <div
            key={i}
            className="h-full flex-1 origin-top bg-[#a8d96c]"
            style={{
              transform: phase === "petals" ? "scaleY(0)" : "scaleY(1)",
              transition: `transform 0.7s cubic-bezier(0.65,0,0.35,1) ${i * 0.08}s`,
              opacity: 0.9,
            }}
          />
        ))}
      </div>

      {/* 중앙 문구 */}
      <div
        className="relative z-10 text-center transition-opacity duration-500"
        style={{ opacity: phase === "ribbons" ? 1 : 0 }}
      >
        <p className="font-serif text-lg italic tracking-widest text-[#2c2c24]">
          Our Wedding Day
        </p>
      </div>

      {/* 꽃잎 낙하 */}
      {phase === "petals" &&
        petals.map((p, i) => (
          <span
            key={i}
            className="absolute top-0 rounded-[60%_0]"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.8,
              backgroundColor: "#c9e8a0",
              animation: `petalFall ${p.duration}s ease-in ${p.delay}s forwards`,
              transform: `rotate(${p.rotate}deg)`,
            }}
          />
        ))}
    </div>
  );
}
