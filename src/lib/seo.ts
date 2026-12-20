import type { Metadata } from "next";
import type { Lang } from "./lang";

const SITE = "المقصد ELMAQSED";
export const DEFAULT_TITLE = "المقصد | شركة سياحة وسفر في السعودية والإمارات";
export const DEFAULT_TITLE_EN = "ELMAQSED | Travel & Tourism Company in Saudi Arabia & UAE";
// Site-wide search description: a travel and tourism company serving Saudi Arabia and the UAE (120-155 characters each).
export const HOME_DESC = "المقصد شركة سياحة وسفر في السعودية والإمارات: باقات سياحية، حجز فنادق، تأجير سيارات، توصيل من وإلى المطار، شرائح eSIM وتأشيرات سفر بخدمة واضحة.";
export const HOME_DESC_EN = "ELMAQSED is a travel and tourism company in Saudi Arabia and the UAE: holiday packages, hotel bookings, car rental, airport transfers, eSIM and visas.";

/** Canonical URL, Open Graph and Twitter card for one page. Images are 1200×630 files in /public/og (scripts/og-images.mjs). */
export function pageMeta({ path, title, description, image = "/og/default.jpg", lang = "ar" }: { path: string; title?: string; description: string; image?: string; lang?: Lang }): Metadata {
  const en = lang === "en";
  const full = title ? `${title} | ${en ? "ELMAQSED" : "المقصد"}` : en ? DEFAULT_TITLE_EN : DEFAULT_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: en ? "en_US" : "ar_SA", alternateLocale: en ? ["en_AE"] : ["ar_AE"], siteName: en ? "ELMAQSED" : SITE, url: path, title: full, description, images: [{ url: image, width: 1200, height: 630, alt: full }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
