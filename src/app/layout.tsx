import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://humanoids.psyverse.fun"),
  title: "Humanoid Robots · Ranked | 人形机器人排行榜",
  description:
    "35 humanoid robots scored on capability, dexterity, and unit volume — Tesla Optimus, Figure, Boston Dynamics Atlas, Unitree, Fourier, AGIBOT, 1X NEO and the global field. Bilingual EN/中文.",
  keywords: ["humanoid robot", "Tesla Optimus", "Figure 03", "Boston Dynamics Atlas", "Unitree H1", "Unitree G1", "Fourier GR-1", "AGIBOT", "1X NEO", "Apptronik Apollo", "Digit", "humanoid robot ranking", "人形机器人", "宇树", "傅利叶", "智元", "优必选"],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Humanoid Robots · Ranked" }],
    title: "Humanoid Robots · Ranked",
    description: "35 humanoid robots from US, China, Norway, Japan, Korea, Israel, EU. Scored on capability, DoF, unit volume.",
    url: "https://humanoids.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Humanoid Robots · Ranked",
    description: "35 humanoid robots ranked by capability + dexterity + unit volume. Optimus, Figure, Atlas, Unitree, Fourier and more. Bilingual EN/中文.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0f172a" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
        {children}
      </body>
    </html>
  );
}
