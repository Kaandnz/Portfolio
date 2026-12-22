import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Familjen_Grotesk } from "next/font/google";
import "../globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import MotionProvider from "@/components/ui/MotionProvider";
import { languageFromSegments, languagePaths, languageRedirectScript } from "@/lib/i18n";
import { scrollRestoreScript } from "@/lib/scrollAnchor";

// latin-ext carries the Turkish glyphs (ğ, ş, ı, İ, ö, ü, ç)
const familjen = Familjen_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-familjen",
  display: "swap",
});

// Only "/" (Turkish) and "/en/" (English) exist; everything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: [] }, { lang: ["en"] }];
}

const meta = {
  tr: {
    title: "Kağan Deniz, Full Stack Geliştirici",
    description:
      "Ben Kağan Deniz, İstanbul'da Full Stack Geliştiriciyim. Düzey'de .NET Core / C# ve Java Spring Boot ile B2B, e-ticaret ve rota optimizasyonu sistemleri geliştiriyorum; kendi zamanımda WebRTC, yapay zekâ, Android, Windows ve macOS üzerinde ürünler yayınlıyorum.",
    locale: "tr_TR",
  },
  en: {
    title: "Kağan Deniz, Full Stack Developer",
    description:
      "I'm Kağan Deniz, a Full Stack Developer in Istanbul. I build B2B, e-commerce and route optimization systems at Düzey with .NET Core / C# and Java Spring Boot, and ship my own products across WebRTC, AI, Android, Windows and macOS.",
    locale: "en_US",
  },
} as const;

type LayoutParams = { params: Promise<{ lang?: string[] }> };

export async function generateMetadata({ params }: LayoutParams): Promise<Metadata> {
  const lang = languageFromSegments((await params).lang) ?? "tr";
  const m = meta[lang];
  return {
    metadataBase: new URL("https://kagandeniz.com"),
    title: m.title,
    description: m.description,
    authors: [{ name: "Kağan Deniz" }],
    creator: "Kağan Deniz",
    alternates: {
      canonical: languagePaths[lang],
      languages: { tr: languagePaths.tr, en: languagePaths.en, "x-default": languagePaths.tr },
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: languagePaths[lang],
      siteName: "Kağan Deniz",
      locale: m.locale,
      alternateLocale: lang === "tr" ? "en_US" : "tr_TR",
      type: "website",
      images: [{ url: `/images/og-${lang}.jpg`, width: 1200, height: 630, alt: m.title }],
    },
    // X fills in title, description and image from openGraph.
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = {
  themeColor: "#111110",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutParams & { children: React.ReactNode }) {
  const lang = languageFromSegments((await params).lang);
  if (!lang) notFound();

  return (
    <html lang={lang} className={familjen.variable}>
      <body>
        {lang === "tr" && (
          // Before first paint: send saved-English or non-Turkish first-time visitors to /en/.
          <script dangerouslySetInnerHTML={{ __html: languageRedirectScript }} />
        )}
        <LanguageProvider language={lang}>
          <MotionProvider>{children}</MotionProvider>
        </LanguageProvider>
        {/* After the page markup so it can measure it: puts a reader who just switched language back in place before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: scrollRestoreScript }} />
      </body>
    </html>
  );
}
