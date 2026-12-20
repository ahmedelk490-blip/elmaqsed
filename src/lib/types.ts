export type Site = {
  name: string; nameEn: string; tagline: string; description: string; url: string;
  whatsapp: string; whatsapp2?: string; phone: string; phone2?: string; email: string; city: string; cr: string; license: string; hours: string;
  footerNote: string; disclaimer: string; priceIncludes?: string; priceExcludes?: string;
  social: { instagram: string; x: string; tiktok: string; snapchat: string };
};
export type NavItem = { href: string; label: string };
export type Stat = { value: number; suffix: string; label: string; decimals?: number };
export type Service = { icon: string; title: string; text: string; bullets: string[]; img: string };
export type Step = { n: string; title: string; text: string };
export type Country = { slug: string; name: string; en: string; code: string; kind: string; time: string; types: string[]; reqs: string[]; note: string; img: string; group?: string; price?: string };
export type EsimDest = { name: string; en: string; code: string };
export type Why = { title: string; text: string };
export type Faq = { q: string; a: string; cat: string };
export type Testimonial = { name: string; city: string; visa: string; text: string };
export type About = { title: string; intro: string; story: string[]; values: { title: string; text: string }[] };
// How the photos look, set from the control panel (numbers are percentages)
export type Look = { heroDim?: number; heroBright?: number; heroSat?: number; heroContrast?: number; heroGlow?: number; heroPos?: string; heroMotion?: string; pagesBright?: number; pagesSat?: number; pagesDim?: number };
const POS: Record<string, string> = { "وسط": "50% 50%", "أعلى": "50% 15%", "أسفل": "50% 85%", "يمين": "85% 50%", "يسار": "15% 50%" };
const n = (v: number | undefined, d: number) => (typeof v === "number" && !Number.isNaN(v) ? v : d);
/** Ready-to-use values for the photos, with the defaults when nothing was set. */
export function lookOf(l: Look = {}) {
  const dim = n(l.heroDim, 50) / 50, glow = n(l.heroGlow, 100) / 100, a = (x: number) => Math.min(0.98, x * dim).toFixed(3);
  return {
    heroFilter: `brightness(${n(l.heroBright, 105) / 100}) saturate(${n(l.heroSat, 110) / 100}) contrast(${n(l.heroContrast, 105) / 100})`,
    heroOverlay: `linear-gradient(180deg,rgba(11,31,57,${a(0.5)}) 0%,rgba(11,31,57,${a(0.62)}) 35%,rgba(11,31,57,${a(0.8)}) 70%,#0b1f39 100%)`,
    glow,
    heroPos: POS[l.heroPos ?? ""] ?? "50% 50%",
    heroMotion: l.heroMotion !== "إيقاف",
    pagesFilter: `brightness(${n(l.pagesBright, 100) / 100}) saturate(${n(l.pagesSat, 100) / 100})`,
    pagesDim: n(l.pagesDim, 75) / 100,
  };
}
export type Content = {
  site: Site; nav: NavItem[]; stats: Stat[]; services: Service[]; steps: Step[]; countries: Country[];
  why: Why[]; faq: Faq[]; testimonials: Testimonial[]; about: About; esim: EsimDest[];
  images?: Partial<Record<"hero" | "services" | "destinations" | "process" | "about" | "faq" | "contact", string>> & { look?: Look };
};

export const waLink = (whatsapp: string, msg = "السلام عليكم، أرغب في استشارة بخصوص تأشيرة السفر") =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(msg)}`;

// eSIM requests ask how long the trip is; the hero passes the index, the booking form shows the text
// pick-up / departure times offered in the search box and the request form, every half hour
export const TIMES = Array.from({ length: 48 }, (_, i) => `${String(Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
export const TRIP_LENGTHS = ["حتى 7 أيام", "8 – 15 يوماً", "16 – 30 يوماً", "أكثر من شهر"];
export const TRIP_LENGTHS_EN = ["Up to 7 days", "8 – 15 days", "16 – 30 days", "Over a month"];

// Country of a contact number, read from its dialling code, so the floating buttons can show a flag per number.
const REGIONS: [string, string, string, string][] = [
  ["966", "sa", "السعودية", "Saudi Arabia"], ["971", "ae", "الإمارات", "UAE"], ["20", "eg", "مصر", "Egypt"], ["965", "kw", "الكويت", "Kuwait"],
  ["974", "qa", "قطر", "Qatar"], ["973", "bh", "البحرين", "Bahrain"], ["968", "om", "عُمان", "Oman"], ["962", "jo", "الأردن", "Jordan"],
];
export type Line = { dial: string; tel: string; shown: string; flag: string; ar: string; en: string };
const line = (raw: string, plus: boolean): Line => {
  const digits = raw.replace(/\D/g, "");
  const r = REGIONS.find(([code]) => digits.startsWith(code));
  return { dial: digits, tel: plus ? `+${digits}` : raw.replace(/[^\d+]/g, ""), shown: plus ? `+${digits}` : raw.trim(), flag: r?.[1] ?? "", ar: r?.[2] ?? raw.trim(), en: r?.[3] ?? raw.trim() };
};
/** The call numbers and WhatsApp numbers set in the dashboard (the second of each is optional). */
export const contactLines = (site: Pick<Site, "phone" | "phone2" | "whatsapp" | "whatsapp2">) => ({
  calls: [site.phone, site.phone2].filter((p): p is string => !!p?.trim()).map((p) => line(p, false)),
  chats: [site.whatsapp, site.whatsapp2].filter((p): p is string => !!p?.trim()).map((p) => line(p, true)),
});

// Country `group` and `kind` stay Arabic codes in both languages (filters compare them); show them in English with this map.
export const CODE_EN: Record<string, string> = {
  "إلكترونية": "eVisa", "سفارة": "Embassy", "مركز تأشيرات": "Visa centre", "شنغن": "Schengen", "للمقيمين": "For residents", "الكل": "All", "وجهات أخرى": "Other destinations",
};
