"use client";

import { useState, type FormEvent } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import FadeIn from "./FadeIn";
import { getFirebaseDb } from "@/lib/firebase";
import { rsvpCollectionName } from "@/lib/weddingInfo";
import { useToast } from "@/context/ToastContext";

type Side = "groom" | "bride";
type Attendance = "yes" | "no";

export default function RSVPSection() {
  const { showToast } = useToast();
  const [name, setName] = useState("");
  const [side, setSide] = useState<Side>("groom");
  const [attendance, setAttendance] = useState<Attendance>("yes");
  const [guestCount, setGuestCount] = useState(1);
  const [mealOption, setMealOption] = useState<"yes" | "no" | "undecided">("yes");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast("성함을 입력해주세요");
      return;
    }
    setSubmitting(true);
    try {
      const db = getFirebaseDb();
      await addDoc(collection(db, rsvpCollectionName), {
        name: name.trim(),
        side,
        attendance,
        guestCount: attendance === "yes" ? guestCount : 0,
        mealOption: attendance === "yes" ? mealOption : "no",
        message: message.trim(),
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch {
      showToast("전송 중 오류가 발생했습니다. 다시 시도해주세요");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="bg-[#f2f8ed] px-6 py-16">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#9c7c46]">RSVP</p>
        <h2 className="mt-2 text-center font-serif text-2xl italic text-[#2c2c24]">
          참석 의사를 전해주세요
        </h2>
        <p className="mx-auto mt-2 max-w-[280px] text-center text-xs leading-relaxed text-[#8a8a7a]">
          원활한 예식 준비를 위해 참석 여부를 미리 알려주시면 큰 도움이 됩니다.
        </p>
      </FadeIn>

      <FadeIn delay={100}>
        {submitted ? (
          <div className="mt-7 rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="font-serif text-lg italic text-[#2c2c24]">감사합니다</p>
            <p className="mt-2 text-sm leading-relaxed text-[#6a6a5a]">
              전달해주신 답변이 정상적으로 접수되었습니다.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-7 flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm">
            {/* 신랑측/신부측 */}
            <div>
              <p className="mb-2 text-xs font-medium text-[#9c7c46]">구분</p>
              <div className="flex gap-2">
                {(["groom", "bride"] as Side[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSide(s)}
                    className={`flex-1 rounded-lg border py-2.5 text-sm transition-colors ${
                      side === s
                        ? "border-[#d9c7a0] bg-[#f6efe0] text-[#3c2f1c]"
                        : "border-[#e0e6d8] bg-white text-[#8a8a7a]"
                    }`}
                  >
                    {s === "groom" ? "신랑측 하객" : "신부측 하객"}
                  </button>
                ))}
              </div>
            </div>

            {/* 이름 */}
            <div>
              <p className="mb-2 text-xs font-medium text-[#9c7c46]">성함</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="이름을 입력해주세요"
                maxLength={20}
                className="w-full rounded-lg border border-[#e0e6d8] bg-[#f8fbf4] px-3 py-2.5 text-sm outline-none focus:border-[#d9c7a0]"
              />
            </div>

            {/* 참석 여부 */}
            <div>
              <p className="mb-2 text-xs font-medium text-[#9c7c46]">참석 여부</p>
              <div className="flex gap-2">
                {([
                  { key: "yes", label: "참석합니다" },
                  { key: "no", label: "참석이 어려워요" },
                ] as { key: Attendance; label: string }[]).map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setAttendance(opt.key)}
                    className={`flex-1 rounded-lg border py-2.5 text-sm transition-colors ${
                      attendance === opt.key
                        ? "border-[#d9c7a0] bg-[#f6efe0] text-[#3c2f1c]"
                        : "border-[#e0e6d8] bg-white text-[#8a8a7a]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 참석 시에만: 인원수 / 식사여부 */}
            {attendance === "yes" && (
              <>
                <div>
                  <p className="mb-2 text-xs font-medium text-[#9c7c46]">참석 인원 (본인 포함)</p>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                      className="h-9 w-9 rounded-full border border-[#e0e6d8] text-[#9c7c46]"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-mono text-sm">{guestCount}</span>
                    <button
                      type="button"
                      onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                      className="h-9 w-9 rounded-full border border-[#e0e6d8] text-[#9c7c46]"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-medium text-[#9c7c46]">식사 여부</p>
                  <div className="flex gap-2">
                    {([
                      { key: "yes", label: "식사함" },
                      { key: "no", label: "식사 안 함" },
                      { key: "undecided", label: "미정" },
                    ] as { key: "yes" | "no" | "undecided"; label: string }[]).map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setMealOption(opt.key)}
                        className={`flex-1 rounded-lg border py-2 text-xs transition-colors ${
                          mealOption === opt.key
                            ? "border-[#d9c7a0] bg-[#f6efe0] text-[#3c2f1c]"
                            : "border-[#e0e6d8] bg-white text-[#8a8a7a]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* 전달 메시지 */}
            <div>
              <p className="mb-2 text-xs font-medium text-[#9c7c46]">전하고 싶은 말 (선택)</p>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={2}
                maxLength={200}
                placeholder="축하 인사나 전달사항을 남겨주세요"
                className="w-full resize-none rounded-lg border border-[#e0e6d8] bg-[#f8fbf4] px-3 py-2.5 text-sm outline-none focus:border-[#d9c7a0]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-1 w-full rounded-lg bg-[#d9c7a0] py-3 text-sm font-medium text-[#3c2f1c] disabled:opacity-60"
            >
              {submitting ? "전송 중..." : "참석 여부 전달하기"}
            </button>
          </form>
        )}
      </FadeIn>
    </section>
  );
}
