import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getContent } from "@/lib/content";
import { getT, getLang } from "@/lib/i18n";
import { legalOf, type Legal } from "@/lib/legal";
import { contactLines } from "@/lib/types";
import PageHero from "@/components/PageHero";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return pageMeta({ lang: await getLang(), path: "/terms", title: t("الشروط والأحكام", "Terms and conditions"), description: t("الشروط والأحكام وسياسة الاسترداد وسياسة الخصوصية لشركة المقصد للسياحة والسفر في السعودية والإمارات: الحجز والدفع والإلغاء وحماية بياناتك.", "ELMAQSED terms and conditions, refund policy and privacy policy: bookings, payment, cancellation and how we protect your data in Saudi Arabia and the UAE.") });
}

/** Lines that start with "# " become headings, the rest paragraphs. */
function Body({ lines }: { lines: string[] }) {
  return lines.map((l, i) =>
    l.startsWith("# ")
      ? <h3 key={i} className="mt-8 text-lg font-bold text-white first:mt-0">{l.slice(2)}</h3>
      : <p key={i} className="mt-3 leading-8 text-mist/80">{l}</p>,
  );
}

export default async function TermsPage() {
  const t = await getT();
  const lang = await getLang();
  const c = await getContent();
  const legal = legalOf((c as unknown as { legal?: Partial<Legal> }).legal);
  const s = c.site, en = lang === "en";
  const parts = [
    { id: "terms", title: t("الشروط والأحكام", "Terms and conditions"), lines: en ? legal.termsEn : legal.terms },
    { id: "refund", title: t("سياسة الإلغاء والاسترداد", "Cancellation and refund policy"), lines: en ? legal.refundEn : legal.refund },
    { id: "privacy", title: t("سياسة الخصوصية", "Privacy policy"), lines: en ? legal.privacyEn : legal.privacy },
  ];
  const { calls } = contactLines(s);
  const facts = [
    [t("الشركة", "Company"), en ? s.nameEn : s.name],
    [t("السجل التجاري", "Commercial registration"), s.cr],
    [t("رقم ترخيص السياحة", "Tourism licence"), s.license],
    [t("العنوان", "Address"), s.city],
    [t("البريد", "Email"), s.email],
  ].filter(([, v]) => v?.trim());
  return (
    <>
      <PageHero eyebrow="Legal" title={t("الشروط والأحكام", "Terms and conditions")} text={t("كل ما تحتاج معرفته قبل الحجز: شروط الخدمة، سياسة الإلغاء والاسترداد، وكيف نحمي بياناتك.", "Everything to know before you book: our terms of service, the cancellation and refund policy, and how we protect your data.")} />
      <section className="pb-20 md:pb-28">
        <div className="container-x grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label={t("أقسام الصفحة", "Sections")} className="flex gap-2 overflow-x-auto lg:sticky lg:top-28 lg:flex-col lg:self-start">
            {parts.map((p) => <a key={p.id} href={`#${p.id}`} className="badge shrink-0 px-4 py-2 text-sm hover:border-sky/50">{p.title}</a>)}
          </nav>
          <div className="min-w-0 space-y-8">
            {parts.map((p) => (
              <article key={p.id} id={p.id} className="scroll-mt-28 rounded-3xl border border-white/10 bg-white/[.03] p-6 md:p-10">
                <h2 className="mb-6 text-2xl font-bold leading-[1.4] md:text-3xl">{p.title}</h2>
                <Body lines={p.lines} />
              </article>
            ))}
            <article className="rounded-3xl border border-sky/30 bg-sky/5 p-6 md:p-10">
              <h2 className="mb-4 text-2xl font-bold leading-[1.4]">{t("بيانات الشركة والتواصل", "Company details and contact")}</h2>
              <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-mist/55">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
                {calls.map((l) => <div key={l.dial}><dt className="text-sm text-mist/55">{t("الهاتف", "Phone")}{l.flag && <> · {t(l.ar, l.en)}</>}</dt><dd className="font-semibold" dir="ltr"><a href={`tel:+${l.dial}`}>{l.shown}</a></dd></div>)}
              </dl>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
