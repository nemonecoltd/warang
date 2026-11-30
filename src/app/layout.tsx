import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/noto-serif-kr/400.css";
import "./pretendard.css";   // Pretendard 정적 Regular 조각(가변 폰트보다 약 60% 가벼움)
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { INDEXABLE, OG_BASE, RSS_TYPES, SITE_URL } from "@/lib/site";
import { SNS } from "@/content/links";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "와랑스튜디오 (WARANG STUDIO) | 제주 중산간 공유 워케이션 스튜디오",
  description:
    "제주도 한적한 중산간 마을에 위치한 공유 워케이션 스튜디오, 와랑스튜디오. 감각적인 건축과 인테리어 속에서 집중하여 창작과 업무를 하고, 고즈넉한 휴식과 힐링을 함께 할 수 있는 곳입니다. 제주공항에서 1시간 이내, 무료 주차 가능.",
  // 공개 상태(기본). 비공개 점검 빌드만 NEXT_PUBLIC_INDEXABLE=0 으로 색인을 막는다
  robots: INDEXABLE ? { index: true, follow: true } : { index: false, follow: false },
  applicationName: "와랑스튜디오",
  verification: { google: "eHAc5WBdeiR9-l5T2HvCw1v4XTdjKghnA3JCCSz-YAk", other: { "naver-site-verification": "4d94543330b6f1e9ab93f29f5816f2a3de181585" } },
  openGraph: { ...OG_BASE, url: SITE_URL, title: "와랑스튜디오 | 제주 중산간 공유 워케이션 스튜디오", description: "제주도 한적한 중산간 마을에 위치한 공유 워케이션 스튜디오입니다. 감각적인 건축과 인테리어 속에서 집중하여 창작과 업무를 할 수 있고, 고즈넉한 휴식과 힐링을 함께 할 수 있는 곳입니다. 주변에 다양한 맛집과 힐링을 위한 스팟, 예술가 마을이 있습니다. 제주공항에서 1시간 이내 도착 가능하며, 무료 주차가 가능합니다." },
  twitter: { card: "summary_large_image" },
  alternates: { types: RSS_TYPES },
};

// 사이트 전체 구조화 데이터: 조직 + 웹사이트(SNS는 sameAs로 연결)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      description: "제주도 한적한 중산간 마을에 위치한 공유 워케이션 스튜디오입니다. 감각적인 건축과 인테리어 속에서 집중하여 창작과 업무를 할 수 있고, 고즈넉한 휴식과 힐링을 함께 할 수 있는 곳입니다. 주변에 다양한 맛집과 힐링을 위한 스팟, 예술가 마을이 있습니다. 제주공항에서 1시간 이내 도착 가능하며, 무료 주차가 가능합니다.",
      amenityFeature: [{ "@type": "LocationFeatureSpecification", name: "무료 주차", value: true }],
      name: "와랑스튜디오",
      alternateName: ["WARANG STUDIO", "와랑 스튜디오", "와랑"],
      url: SITE_URL,
      logo: `${SITE_URL}/icon.png`,
      email: "contact@nemoneai.com",
      address: { "@type": "PostalAddress", addressCountry: "KR", addressRegion: "제주특별자치도", addressLocality: "제주시", streetAddress: "한경면 낙조길 196-18" },
      geo: { "@type": "GeoCoordinates", latitude: 33.3081199, longitude: 126.2253053 },
      hasMap: SNS.naverMap,
      parentOrganization: { "@type": "Organization", name: "네모네주식회사", url: SNS.nemone },
      sameAs: [SNS.instagram, SNS.youtube, SNS.blog, SNS.facebook],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "와랑스튜디오", alternateName: "WARANG STUDIO", inLanguage: "ko", publisher: { "@id": `${SITE_URL}/#organization` } },
  ],
};
export const viewport: Viewport = { themeColor: "#f2efea" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col bg-paper text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-3 focus:text-sm focus:text-ink">
          본문으로 건너뛰기
        </a>
        {/* usePathname을 쓰는 헤더는 /story/[id] 같은 동적 경로에서 Suspense가 필요하다 */}
        <Suspense fallback={<div className="fixed inset-x-0 top-0 z-40 h-16 border-b border-line bg-paper md:h-20" />}>
          <Header />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
