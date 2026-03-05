import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";


export const metadata: Metadata = {
  title: {
    default: "よていくん - 無料・登録不要の日程調整ツール",
    template: "%s | よていくん",
  },
  description: "URLをシェアするだけで日程調整ができる完全無料ツール。アカウント登録不要で名前だけで回答できます。LINEやSlackでのグループ調整・飲み会・MTG・イベント日程決めに最適。",
  metadataBase: new URL("https://yotei-kun.jp"),
  openGraph: {
    siteName: "よていくん - 日程調整ツール",
    locale: "ja_JP",
    images: [{ url: "/assets/OGP_image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@yoteikun",
    creator: "@yoteikun",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet" />
        <link rel="icon" type="image/png" href="/assets/icon.png" />
        {/* Google Analytics GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MZW4ZD5QBE"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-MZW4ZD5QBE');
        `}</Script>
        {/* Firebase domain redirect */}
        <Script id="firebase-redirect" strategy="beforeInteractive">{`
          if (location.hostname === 'yotei-kun-6f3c9.web.app') {
            location.replace('https://yotei-kun.jp' + location.pathname + location.search + location.hash);
          }
        `}</Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
