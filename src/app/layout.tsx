import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Space_Mono, Parisienne } from "next/font/google";
import "./globals.css";
import GrainOverlay from "@/components/GrainOverlay";
import BgmToggle from "@/components/BgmToggle";
import { ToastProvider } from "@/context/ToastContext";
import { shareInfo } from "@/lib/weddingInfo";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

// 청첩장 상단 영문 이름에 쓰이는 우아한 필기체
const parisienne = Parisienne({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: shareInfo.title,
  description: shareInfo.description,
  openGraph: {
    title: shareInfo.title,
    description: shareInfo.description,
    images: [{ url: shareInfo.imagePath, width: 800, height: 800 }],
    locale: "ko_KR",
    type: "website",
  },
  other: {
    // 카카오톡 공유 시 썸네일이 정상 노출되도록 명시적으로 지정합니다.
    "og:image": shareInfo.imagePath,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#f2f8ed",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${cormorant.variable} ${spaceMono.variable} ${parisienne.variable}`}>
      <head>
        {/* Pretendard (한글 웹폰트) - CDN */}
        <link
          rel="stylesheet"
          as="style"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.css"
        />
      </head>
      <body className="font-sans">
        <ToastProvider>
          <GrainOverlay />
          {children}
          <BgmToggle />
        </ToastProvider>
      </body>
    </html>
  );
}
