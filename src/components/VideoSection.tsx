"use client";

import { useRef, useState } from "react";
import FadeIn from "./FadeIn";
import { videoInfo } from "@/lib/weddingInfo";
import { extractYoutubeId } from "@/lib/youtube";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlayLocal = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const youtubeId = videoInfo.type === "youtube" ? extractYoutubeId(videoInfo.youtubeUrl) : null;

  return (
    <section className="bg-[#f2f8ed] px-6 py-16">
      <FadeIn>
        <p className="text-center font-mono text-xs tracking-[0.25em] text-[#9c7c46]">
          OUR FILM
        </p>
        <h2 className="mt-2 text-center font-serif text-2xl italic text-[#2c2c24]">
          {videoInfo.title}
        </h2>
        {videoInfo.caption && (
          <p className="mt-2 text-center text-xs text-[#8a8a7a]">{videoInfo.caption}</p>
        )}
      </FadeIn>

      <FadeIn delay={100}>
        <div className="relative mt-7 overflow-hidden rounded-2xl bg-black shadow-sm">
          {videoInfo.type === "youtube" && youtubeId ? (
            <div className="aspect-video w-full">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
                title={videoInfo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <>
              <video
                ref={videoRef}
                src={videoInfo.localSrc}
                poster={videoInfo.poster}
                playsInline
                controls={playing}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                className="aspect-[9/16] w-full object-cover"
              />
              {!playing && (
                <button
                  type="button"
                  onClick={handlePlayLocal}
                  aria-label="영상 재생"
                  className="absolute inset-0 flex items-center justify-center bg-black/25"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-md">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="#2c2c24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </>
          )}
        </div>
      </FadeIn>
    </section>
  );
}
