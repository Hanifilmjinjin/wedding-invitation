import Image from "next/image";
import FadeIn from "./FadeIn";
import { groom, bride } from "@/lib/weddingInfo";

export default function CastingSection() {
  return (
    <section className="bg-[#f2f8ed] px-6 py-16">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#9c7c46]">
          CASTING
        </p>
        <h2 className="mt-2 text-center font-serif text-2xl italic text-[#2c2c24]">
          우리를 소개합니다
        </h2>
      </FadeIn>

      <div className="mt-10 flex flex-col gap-8">
        <FadeIn delay={100}>
          <div className="flex items-center gap-5">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-sm">
              <Image src="/groom.jpg" alt="신랑 사진" fill className="object-cover" />
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-widest text-[#9c7c46]">GROOM</p>
              <p className="mt-1 font-serif text-xl text-[#2c2c24]">{groom.name}</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={200}>
          <div className="flex flex-row-reverse items-center gap-5 text-right">
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-sm">
              <Image src="/bride.jpg" alt="신부 사진" fill className="object-cover" />
            </div>
            <div>
              <p className="font-mono text-[11px] tracking-widest text-[#9c7c46]">BRIDE</p>
              <p className="mt-1 font-serif text-xl text-[#2c2c24]">{bride.name}</p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
