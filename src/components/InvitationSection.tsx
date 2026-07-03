import Image from "next/image";
import FadeIn from "./FadeIn";
import { invitationMessage, groom, bride } from "@/lib/weddingInfo";

export default function InvitationSection() {
  return (
    <section className="bg-white px-6 py-20">
      <FadeIn>
        <div className="relative mx-auto h-16 w-40">
          <Image
            src="/invitation.png"
            alt="손글씨 이미지"
            fill
            className="object-contain"
          />
        </div>
      </FadeIn>

      <FadeIn delay={100}>
        <p className="mt-8 text-center font-serif text-lg italic text-[#2c2c24]">
          {invitationMessage.title}
        </p>
      </FadeIn>

      <FadeIn delay={200}>
        <div className="mx-auto mt-6 max-w-[280px] text-center leading-[1.9] text-[#4a4a3e]">
          {invitationMessage.paragraphs.map((line, i) =>
            line === "" ? <br key={i} /> : <p key={i}>{line}</p>
          )}
        </div>
      </FadeIn>

      <FadeIn delay={300}>
        <p className="mt-10 text-center font-mono text-sm tracking-wide text-[#9c7c46]">
          {groom.name} · {bride.name}
        </p>
      </FadeIn>
    </section>
  );
}
