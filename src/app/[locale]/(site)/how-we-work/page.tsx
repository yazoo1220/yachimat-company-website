import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getLocale, getTranslations } from "next-intl/server";

export default async function HowWeWorkPage() {
  const locale = await getLocale();
  const t = await getTranslations("how");

  const steps = (t.raw("steps") as any[]).map((step, idx) => ({
    number: step.number ?? `0${idx + 1}`,
    phase: step.phase,
    title: step.title,
    description: step.desc ?? step.description ?? step.desc
  }));

  const pros = t.raw("pros") as string[];
  const cons = t.raw("cons") as string[];

  return (
    <div className="min-h-screen bg-surface">
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <Container className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">{t("kicker")}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">{t("title")}</h1>
          <p className="text-base text-muted max-w-2xl">{t("description")}</p>
        </Container>
      </section>

      <section className="px-6 py-20 lg:px-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {steps.map((step) => (
              <div key={step.number} className="p-6 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="text-3xl font-bold text-white/30 flex-shrink-0">{step.number}</div>
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">{step.phase}</p>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-black/30 rounded-lg p-12 my-20 border border-white/10">
            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">{t("kicker")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-6">{t("prosTitle")}</h3>
                <ul className="space-y-3">
                  {pros.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted">
                      <span className="text-accent flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-6">{t("consTitle")}</h3>
                <ul className="space-y-3">
                  {cons.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted">
                      <span className="text-white/40 flex-shrink-0">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="max-w-3xl mx-auto text-center space-y-6 py-12 border-t border-b border-white/10">
            <h2 className="text-2xl md:text-3xl font-semibold">{t("whyTitle")}</h2>
            <p className="text-muted leading-relaxed">{t("whyDescription")}</p>
          </div>
        </Container>
      </section>

      <section className="px-6 py-16 lg:px-12 bg-black/30 border-t border-b border-white/10">
        <Container className="text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold">{t("ctaTitle")}</h2>
          <p className="text-muted max-w-2xl mx-auto">{t("ctaDescription")}</p>
          <Button href={`/${locale}/contact`}>{t("ctaButton")}</Button>
        </Container>
      </section>
    </div>
  );
}
