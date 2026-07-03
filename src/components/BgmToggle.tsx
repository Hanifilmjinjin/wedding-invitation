"use client";

import { useEffect, useRef, useState } from "react";

export default function BgmToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const startedRef = useRef(false);

  useEffect(() => {
    const audio = new Audio("/bgm.mp3");
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // 첫 터치(또는 클릭)에서 자동 재생을 시도합니다.
    // 브라우저 자동재생 정책상 사용자 제스처가 필요합니다.
    const startOnFirstInteraction = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    };

    window.addEventListener("touchstart", startOnFirstInteraction, { once: true });
    window.addEventListener("click", startOnFirstInteraction, { once: true });

    return () => {
      window.removeEventListener("touchstart", startOnFirstInteraction);
      window.removeEventListener("click", startOnFirstInteraction);
      audio.pause();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true));
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? "배경음악 끄기" : "배경음악 켜기"}
      className="fixed bottom-5 right-5 z-[998] flex h-11 w-11 items-center justify-center rounded-full bg-white/85 shadow-md backdrop-blur-sm transition-transform active:scale-90"
    >
      {playing ? (
        <span className="flex items-end gap-[2px] h-4">
          <span className="w-[3px] bg-[#9c7c46] animate-[shimmer_1s_ease-in-out_infinite]" style={{ height: "60%" }} />
          <span className="w-[3px] bg-[#9c7c46] h-full" />
          <span className="w-[3px] bg-[#9c7c46]" style={{ height: "40%" }} />
        </span>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9c7c46" strokeWidth="2">
          <path d="M11 5 6 9H2v6h4l5 4V5Z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
  );
}
