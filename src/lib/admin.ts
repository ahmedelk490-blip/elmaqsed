// Admin schemas: which fields each collection / single document exposes in the control panel.
export type FieldType = "text" | "textarea" | "number" | "select" | "lines" | "pairs" | "image" | "range";
export type Field = { name: string; label: string; type?: FieldType; options?: string[]; hint?: string; required?: boolean; min?: number; max?: number; def?: number };
export type Coll = { label: string; single: string; title: string; fields: Field[] };

const t = (name: string, label: string, extra: Partial<Field> = {}): Field => ({ name, label, ...extra });

export const collections: Record<string, Coll> = {
  countries: {
    label: "الوجهات", single: "وجهة", title: "name",
    fields: [
      t("name", "الاسم بالعربي", { required: true }), t("en", "الاسم بالإنجليزي"),
      t("slug", "الرابط (slug)", { hint: "حروف إنجليزية صغيرة بدون مسافات، مثل: schengen" }),
      t("code", "رمز العلم", { hint: "رمز الدولة ISO بحرفين مثل: us, gb, eu" }),
      t("kind", "نوع التقديم", { type: "select", options: ["سفارة", "إلكترونية", "مركز تأشيرات"] }),
      t("group", "التصنيف", { type: "select", options: ["", "شنغن", "للمقيمين"] }), t("price", "السعر (اختياري)", { hint: "مثل: 450 ريال. يظهر في صفحة الوجهة ونموذج الطلب" }),
      t("time", "المدة التقريبية", { hint: "لا تظهر على الموقع حالياً" }),
      t("img", "صورة الوجهة", { type: "image", hint: "ارفع صورة من جهازك أو اكتب مسار صورة" }),
      t("types", "أنواع التأشيرة", { type: "lines", hint: "سطر لكل نوع" }),
      t("reqs", "المستندات المطلوبة", { type: "lines", hint: "سطر لكل مستند" }),
      t("note", "نبذة قصيرة", { type: "textarea" }),
    ],
  },
  esim: {
    label: "وجهات eSIM", single: "وجهة", title: "name",
    fields: [t("name", "الاسم بالعربي", { required: true }), t("en", "الاسم بالإنجليزي"), t("code", "رمز العلم", { hint: "رمز الدولة ISO بحرفين مثل: tr, ae, jp" })],
  },
  services: {
    label: "الخدمات", single: "خدمة", title: "title",
    fields: [
      t("title", "العنوان", { required: true }),
      t("icon", "الأيقونة", { type: "select", options: ["compass", "docs", "form", "calendar", "letter", "shield"] }),
      t("img", "صورة الخدمة", { type: "image", hint: "ارفع صورة من جهازك أو اختر مساراً مثل /img/p03.jpg" }),
      t("text", "الوصف", { type: "textarea" }), t("bullets", "ماذا تشمل الخدمة", { type: "lines", hint: "سطر لكل بند" }),
    ],
  },
  steps: { label: "خطوات العمل", single: "خطوة", title: "title", fields: [t("n", "الرقم", { hint: "مثل 01" }), t("title", "العنوان", { required: true }), t("text", "الوصف", { type: "textarea" })] },
  why: { label: "لماذا المقصد", single: "سبب", title: "title", fields: [t("title", "العنوان", { required: true }), t("text", "الوصف", { type: "textarea" })] },
  faq: {
    label: "الأسئلة الشائعة", single: "سؤال", title: "q",
    fields: [t("q", "السؤال", { required: true }), t("cat", "التصنيف", { type: "select", options: ["عام", "المستندات", "الرسوم", "بعد الرفض"] }), t("a", "الإجابة", { type: "textarea" })],
  },
  testimonials: { label: "شهادات العملاء", single: "شهادة", title: "name", fields: [t("name", "الاسم"), t("city", "المدينة"), t("visa", "التأشيرة"), t("text", "النص", { type: "textarea" })] },
  stats: { label: "الإحصائيات", single: "إحصائية", title: "label", fields: [t("label", "العنوان"), t("value", "القيمة", { type: "number" }), t("suffix", "اللاحقة", { hint: "مثل +" }), t("decimals", "عدد الكسور العشرية", { type: "number" })] },
  nav: { label: "القائمة الرئيسية", single: "رابط", title: "label", fields: [t("label", "النص"), t("href", "الرابط", { hint: "مثل /services" })] },
};

import { LEGAL_DEFAULT } from "./legal";

const LEGAL_HINT = "سطر لكل فقرة. ابدأ السطر بـ # ليظهر كعنوان. اترك الخانة فارغة لعرض النص الأصلي";

export const singles: Record<string, { label: string; fields: Field[]; defaults?: Record<string, unknown> }> = {
  site: {
    label: "إعدادات الموقع",
    fields: [
      t("name", "اسم الشركة"), t("nameEn", "الاسم بالإنجليزي"), t("tagline", "الشعار النصي"), t("description", "وصف مختصر للشركة", { type: "textarea", hint: "وصف محركات البحث ثابت في الكود: شركة سياحة وسفر في السعودية والإمارات" }),
      t("url", "رابط الموقع", { hint: "https://..." }), t("whatsapp", "رقم واتساب (الأساسي)", { hint: "بصيغة دولية بدون + مثل 9665xxxxxxxx. يُستخدم في كل أزرار واتساب بالموقع" }), t("whatsapp2", "رقم واتساب الثاني", { hint: "اختياري، مثل 9715xxxxxxxx للإمارات. زر واتساب العائم يعرض الرقمين جنب بعض بعلم كل دولة؛ اتركه فارغاً لإخفائه" }),
      t("phone", "رقم الاتصال", { hint: "مثل +966 50 000 0000. يُستخدم في زر الاتصال على الموبايل وكل روابط الاتصال" }), t("phone2", "رقم الاتصال الثاني", { hint: "اختياري، مثل +971 50 000 0000 للإمارات. زر الاتصال العائم يعرض الرقمين جنب بعض بعلم كل دولة (الدولة تُعرف من مفتاح الرقم)؛ اتركه فارغاً لإخفائه" }), t("email", "البريد"), t("city", "المدينة / العنوان"), t("hours", "ساعات العمل"),
      t("cr", "السجل التجاري"), t("license", "رقم ترخيص السياحة"),
      t("social.instagram", "إنستغرام"), t("social.x", "منصة X"), t("social.tiktok", "تيك توك"), t("social.snapchat", "سناب شات"),
      t("priceIncludes", "السعر يشمل", { type: "textarea" }), t("priceExcludes", "السعر لا يشمل", { type: "textarea" }),
      t("footerNote", "نص الفوتر", { type: "textarea" }), t("disclaimer", "إخلاء المسؤولية", { type: "textarea" }),
    ],
  },
  images: {
    label: "صور الموقع",
    fields: [
      t("hero", "صورة الصفحة الرئيسية", { type: "image", hint: "خلفية أول قسم في الرئيسية. يُفضّل صورة عرضية 1920 بكسل أو أكبر" }),
      t("services", "صورة صفحة الخدمات", { type: "image" }), t("destinations", "صورة صفحة الوجهات", { type: "image" }),
      t("process", "صورة صفحة خطوات العمل", { type: "image" }), t("about", "صورة صفحة من نحن", { type: "image" }),
      t("faq", "صورة صفحة الأسئلة", { type: "image" }), t("contact", "صورة صفحة التواصل", { type: "image" }),
      t("look.heroDim", "تعتيم صورة الرئيسية", { type: "range", min: 0, max: 100, def: 50, hint: "أقل = الصورة أوضح وألمع، أعلى = الكلام أوضح فوقها" }),
      t("look.heroBright", "سطوع صورة الرئيسية", { type: "range", min: 60, max: 160, def: 105 }),
      t("look.heroSat", "قوة ألوان صورة الرئيسية", { type: "range", min: 40, max: 180, def: 110 }),
      t("look.heroContrast", "تباين صورة الرئيسية", { type: "range", min: 70, max: 150, def: 105 }),
      t("look.heroGlow", "الإضاءة الزرقاء فوق الصورة", { type: "range", min: 0, max: 100, def: 100, hint: "0 = بدون إضاءة ملونة" }),
      t("look.heroPos", "الجزء الظاهر من صورة الرئيسية", { type: "select", options: ["وسط", "أعلى", "أسفل", "يمين", "يسار"] }),
      t("look.heroMotion", "حركة تقريب بطيئة للصورة", { type: "select", options: ["تشغيل", "إيقاف"] }),
      t("look.pagesBright", "سطوع صور باقي الصفحات", { type: "range", min: 60, max: 160, def: 100 }),
      t("look.pagesSat", "قوة ألوان صور باقي الصفحات", { type: "range", min: 40, max: 180, def: 100 }),
      t("look.pagesDim", "تعتيم أسفل صور باقي الصفحات", { type: "range", min: 0, max: 100, def: 75 }),
    ],
  },
  legal: {
    label: "الشروط والأحكام والسياسات",
    defaults: LEGAL_DEFAULT,
    fields: [
      t("terms", "الشروط والأحكام", { type: "lines", hint: LEGAL_HINT }), t("refund", "سياسة الإلغاء والاسترداد", { type: "lines", hint: LEGAL_HINT + ". اكتب هنا نسب الاسترداد ومواعيد الإلغاء المعتمدة لديكم" }),
      t("privacy", "سياسة الخصوصية", { type: "lines", hint: LEGAL_HINT }),
      t("termsEn", "Terms and conditions (English)", { type: "lines" }), t("refundEn", "Refund policy (English)", { type: "lines" }), t("privacyEn", "Privacy policy (English)", { type: "lines" }),
    ],
  },
  about: {
    label: "صفحة من نحن",
    fields: [t("title", "العنوان الرئيسي"), t("intro", "المقدمة", { type: "textarea" }), t("story", "القصة", { type: "lines", hint: "فقرة لكل سطر" }), t("values", "القيم", { type: "pairs", hint: "سطر لكل قيمة بصيغة: العنوان | النص" })],
  },
};

export function getPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((o, k) => (o && typeof o === "object" ? (o as Record<string, unknown>)[k] : undefined), obj);
}
export function setPath(obj: Record<string, unknown>, path: string, val: unknown) {
  const keys = path.split(".");
  let o = obj;
  for (const k of keys.slice(0, -1)) o = (o[k] ??= {}) as Record<string, unknown>;
  o[keys[keys.length - 1]] = val;
}
export function toInput(f: Field, v: unknown): string {
  if (f.type === "lines") return Array.isArray(v) ? v.join("\n") : "";
  if (f.type === "pairs") return Array.isArray(v) ? (v as { title: string; text: string }[]).map((p) => `${p.title} | ${p.text}`).join("\n") : "";
  return v == null ? "" : String(v);
}
export function fromInput(f: Field, raw: FormDataEntryValue | null): unknown {
  const v = String(raw ?? "").trim();
  if (f.type === "number") return Number(v) || 0;
  if (f.type === "range") return v === "" ? f.def : Number(v);
  if (f.type === "lines") return v.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  if (f.type === "pairs") return v.split(/\r?\n/).map((l) => l.split("|")).filter((p) => p[0]?.trim()).map(([a, b]) => ({ title: a.trim(), text: (b || "").trim() }));
  return v;
}
