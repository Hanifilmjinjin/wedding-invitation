"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import FadeIn from "./FadeIn";
import { galleryPhotoCount } from "@/lib/weddingInfo";

export default function GallerySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const photos = Array.from({ length: galleryPhotoCount }, (_, i) => i + 1);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i - 2 + galleryPhotoCount) % galleryPhotoCount + 1)),
    []
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? null : (i % galleryPhotoCount) + 1)),
    []
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, prev, next]);

  return (
    <section className="bg-[#f2f8ed] px-4 py-16">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#5c7a3a]">GALLERY</p>
        <h2 className="mt-2 text-center font-serif text-2xl italic text-[#2c2c24]">
          우리의 순간들
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <div className="mt-8 grid grid-cols-3 gap-1.5">
          {photos.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setOpenIndex(n)}
              className="relative aspect-square overflow-hidden bg-[#e4edd9]"
              aria-label={`갤러리 사진 ${n}번 크게 보기`}
            >
              <Image
                src={`/gallery/${n}.jpg`}
                alt={`갤러리 사진 ${n}`}
                fill
                sizes="160px"
                className="object-cover transition-transform duration-300 active:scale-95"
              />
            </button>
          ))}
        </div>
      </FadeIn>

      {openIndex !== null && (
        <div
          className="fixed inset-0 z-[1100] flex flex-col items-center justify-center bg-black/92 px-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label="닫기"
            className="absolute right-5 top-6 z-10 text-white/80"
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>

          <div className="relative h-[70vh] w-full">
            <Image
              src={`/gallery/${openIndex}.jpg`}
              alt={`갤러리 사진 ${openIndex} 확대`}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <div className="mt-6 flex items-center gap-10 text-white">
            <button type="button" onClick={prev} aria-label="이전 사진">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <span className="font-mono text-xs tracking-widest">
              {openIndex} / {galleryPhotoCount}
            </span>
            <button type="button" onClick={next} aria-label="다음 사진">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
