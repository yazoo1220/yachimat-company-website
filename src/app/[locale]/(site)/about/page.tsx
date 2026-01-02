import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getLocale, getTranslations } from "next-intl/server";

interface Belief {
  number: string;
  title: string;
  desc: string;
}

export default async function AboutPage() {
  const locale = await getLocale();
  const t = await getTranslations("about");
  const beliefs = t.raw("beliefs") as Belief[];
  return (
    <div className="min-h-screen bg-surface">
      {/* Page Header */}
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <Container className="space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">{t("kicker")}</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">{t("title")}</h1>
          <p className="text-base text-muted max-w-3xl leading-relaxed">
            {t("description")}
          </p>
        </Container>
      </section>

      {/* Three Beliefs */}
      <section className="px-6 py-20 lg:px-12 bg-black/20 border-b border-white/10">
        <Container>
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-16">
            {t("beliefsTitle")}
          </h2>
          <div className="space-y-12">
            {beliefs.map((belief) => (
              <div key={belief.number} className="flex gap-6 md:gap-12">
                <div className="flex-shrink-0">
                  <p className="text-4xl md:text-5xl font-bold text-white/20">{belief.number}</p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold mb-3">{belief.title}</h3>
                  <p className="text-muted">{belief.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 lg:px-12 bg-black/30 border-t border-b border-white/10">
        <Container className="text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold">
            {t("ctaTitle")}
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            {t("ctaDescription")}
          </p>
          <Button href={`/${locale}/contact`}>{t("ctaButton")}</Button>
        </Container>
      </section>
    </div>
  );
}
