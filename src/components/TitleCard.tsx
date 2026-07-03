import Image from "next/image";
import { groom, bride, weddingDate } from "@/lib/weddingInfo";

export default function TitleCard() {
  return (
    <section className="relative flex h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-[#f2f8ed]">
      <div className="absolute inset-0">
        <Image
          src="/main-photo.jpg"
          alt={`${groom.name}와 ${bride.name}의 메인 사진`}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-3 pb-14 text-center text-white">
        <p className="font-serif text-sm italic tracking-[0.3em] text-white/85">
          We Are Getting Married
        </p>
        <h1 className="font-script text-6xl leading-tight tracking-wide drop-shadow-sm">
          {groom.engName} <span className="mx-1 align-middle text-4xl">&amp;</span> {bride.engName}
        </h1>
        <p className="font-mono text-xs tracking-widest text-white/80">
          {weddingDate.year}. {String(weddingDate.month).padStart(2, "0")}.{" "}
          {String(weddingDate.day).padStart(2, "0")} {weddingDate.weekdayLabel}
        </p>
      </div>

      <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white/70">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
    </section>
  );
}
