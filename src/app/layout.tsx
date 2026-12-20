import type { Metadata } from "next";
import { Cormorant_Garamond, Alexandria } from "next/font/google";
import "flag-icons/css/flag-icons.min.css";
import "./globals.css";
import { getLocalContent } from "@/lib/content";
import { getLang } from "@/lib/i18n";
import { DEFAULT_TITLE, DEFAULT_TITLE_EN, HOME_DESC, HOME_DESC_EN } from "@/lib/seo";

// Alexandria: one geometric Arabic family for the whole site (closest free match to the brand's Co Headline)
const alex = Alexandria({ variable: "--font-alex", subsets: ["arabic", "latin"], weight: ["300", "400", "500", "600", "700", "800"] });
const serif = Cormorant_Garamond({ variable: "--font-serif", subsets: ["latin"], weight: ["500", "600"] });

export async function generateMetadata(): Promise<Metadata> {
  const [{ site }, lang] = await Promise.all([getLocalContent(), getLang()]);
  let base: URL | undefined;
  try { base = new URL(site.url); } catch { base = undefined; }
  return {
    metadataBase: base,
    title: { default: lang === "en" ? DEFAULT_TITLE_EN : DEFAULT_TITLE, template: `%s | ${lang === "en" ? site.nameEn : site.name}` },
    description: lang === "en" ? HOME_DESC_EN : HOME_DESC,
    openGraph: { title: lang === "en" ? DEFAULT_TITLE_EN : DEFAULT_TITLE, description: lang === "en" ? HOME_DESC_EN : HOME_DESC, locale: lang === "en" ? "en_US" : "ar_SA", alternateLocale: lang === "en" ? ["en_AE"] : ["ar_AE"], type: "website", siteName: site.name },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang} dir={lang === "en" ? "ltr" : "rtl"} className={`${serif.variable} ${alex.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <noscript><style>{`[data-r],[data-h],.hero-title,.split-h{opacity:1}`}</style></noscript>
        {children}
      </body>
    </html>
  );
}
