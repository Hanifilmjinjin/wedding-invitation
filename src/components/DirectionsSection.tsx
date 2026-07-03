import FadeIn from "./FadeIn";
import { directions, venue } from "@/lib/weddingInfo";

const rows = [
  { label: "BUS", value: directions.bus },
  { label: "SUBWAY", value: directions.subway },
  { label: "CAR", value: directions.car },
];

export default function DirectionsSection() {
  return (
    <section className="bg-[#f2f8ed] px-6 py-16">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#9c7c46]">
          DIRECTIONS
        </p>
        <h2 className="mt-2 text-center font-serif text-2xl italic text-[#2c2c24]">
          오시는 길
        </h2>
      </FadeIn>

      <FadeIn delay={100}>
        <div className="mt-8 flex flex-col divide-y divide-[#e0e6d8] rounded-2xl bg-white/70 px-5">
          {rows.map((r) => (
            <div key={r.label} className="py-4">
              <p className="font-mono text-[11px] tracking-widest text-[#9c7c46]">{r.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4a4a3e]">{r.value}</p>
            </div>
          ))}
        </div>
      </FadeIn>

      <FadeIn delay={200}>
        <div className="mt-5 flex gap-2">
          <a
            href={directions.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg bg-[#2c2c24] py-3 text-center text-sm text-white"
          >
            카카오맵
          </a>
          <a
            href={directions.naverMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-lg border border-[#2c2c24] py-3 text-center text-sm text-[#2c2c24]"
          >
            네이버지도
          </a>
        </div>
        <p className="mt-3 text-center text-xs text-[#8a8a7a]">{venue.name} · {venue.roadAddress}</p>
      </FadeIn>
    </section>
  );
}
