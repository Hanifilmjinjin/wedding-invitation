"use client";

import { useEffect, useState } from "react";
import { weddingDate } from "@/lib/weddingInfo";

export interface CountdownResult {
  label: string; // "D-123" | "D-Day" | "D+5"
  diff: number;
}

function calcDiff(): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(weddingDate.year, weddingDate.month - 1, weddingDate.day);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function toLabel(diff: number): string {
  if (diff > 0) return `D-${diff}`;
  if (diff === 0) return "D-Day";
  return `D+${Math.abs(diff)}`;
}

export function useCountdown(): CountdownResult {
  const [diff, setDiff] = useState<number>(0);

  useEffect(() => {
    setDiff(calcDiff());
    // 자정에 맞춰 자동 갱신 (다음 자정까지 대기 후 갱신)
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5);
    const timeout = nextMidnight.getTime() - now.getTime();
    const timer = setTimeout(() => setDiff(calcDiff()), timeout);
    return () => clearTimeout(timer);
  }, []);

  return { label: toLabel(diff), diff };
}
