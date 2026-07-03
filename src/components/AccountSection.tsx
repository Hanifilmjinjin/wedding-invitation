"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import { accounts } from "@/lib/weddingInfo";
import { useToast } from "@/context/ToastContext";

export default function AccountSection() {
  const { showToast } = useToast();
  const [openSide, setOpenSide] = useState<"groom" | "bride" | null>(null);

  const copy = async (bank: string, number: string) => {
    try {
      await navigator.clipboard.writeText(number.replace(/-/g, ""));
      showToast(`${bank} 계좌번호가 복사되었습니다`);
    } catch {
      showToast("복사에 실패했습니다");
    }
  };

  const renderGroup = (side: "groom" | "bride", label: string, list: typeof accounts.groomSide) => (
    <div className="rounded-2xl bg-white/60">
      <button
        type="button"
        onClick={() => setOpenSide(openSide === side ? null : side)}
        className="flex w-full items-center justify-between px-5 py-4"
      >
        <span className="text-sm font-medium text-[#3c2f1c]">{label}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={`transition-transform ${openSide === side ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {openSide === side && (
        <div className="flex flex-col gap-3 px-5 pb-5">
          {list.map((acc, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg bg-white px-4 py-3">
              <div>
                <p className="text-xs text-[#8a8a7a]">
                  {acc.bank} · {acc.holder}
                </p>
                <p className="mt-0.5 font-mono text-sm text-[#2c2c24]">{acc.number}</p>
              </div>
              <button
                type="button"
                onClick={() => copy(acc.bank, acc.number)}
                className="rounded-md bg-[#3c2f1c] px-3 py-1.5 text-xs text-white"
              >
                복사
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section className="bg-[#d9c7a0] px-6 py-16">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#3c2f1c]/70">
          ACCOUNT
        </p>
        <h2 className="mt-2 text-center font-serif text-2xl italic text-[#3c2f1c]">
          마음 전하실 곳
        </h2>
        <p className="mt-2 text-center text-xs leading-relaxed text-[#3c2f1c]/70">
          참석이 어려우신 분들을 위해 안내드립니다.
        </p>
      </FadeIn>

      <FadeIn delay={100}>
        <div className="mt-8 flex flex-col gap-3">
          {renderGroup("groom", "신랑측 계좌번호", accounts.groomSide)}
          {renderGroup("bride", "신부측 계좌번호", accounts.brideSide)}
        </div>
      </FadeIn>
    </section>
  );
}
