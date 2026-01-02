import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getLocale, getTranslations } from "next-intl/server";

type Plan = {
  name: string;
  price: string;
  desc: string;
  badge?: string;
  features: string[];
};

export default async function ServicePage() {
  const locale = await getLocale();
  const t = await getTranslations("service");

  const plans: Plan[] = ["light", "standard", "premium"].map((key) => {
    const base = t.raw(`plans.${key}`) as any;
    return {
      name: base.name,
      price: base.price,
      desc: base.desc,
      badge: base.badge,
      features: base.features as string[]
    };
  });

  const goodCases = t.raw("goodCases") as string[];
  const badCases = t.raw("badCases") as string[];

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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-6 rounded-lg border transition-all ${
                  plan.badge ? "border-accent/50 bg-accent/5" : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-accent text-black text-xs font-semibold">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p className="text-2xl font-bold text-accent mt-1">{plan.price}</p>
                    <p className="text-sm text-muted mt-2">{plan.desc}</p>
                  </div>

                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">✔</span>
                <h3 className="text-lg font-semibold">{t("goodCasesTitle")}</h3>
              </div>
              <ul className="space-y-3">
                {goodCases.map((caseItem) => (
                  <li key={caseItem} className="flex items-start gap-3 text-sm text-muted">
                    <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {caseItem}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">✕</span>
                <h3 className="text-lg font-semibold">{t("badCasesTitle")}</h3>
              </div>
              <ul className="space-y-3">
                {badCases.map((caseItem) => (
                  <li key={caseItem} className="flex items-start gap-3 text-sm text-muted">
                    <svg className="w-4 h-4 text-white/30 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {caseItem}
                  </li>
                ))}
              </ul>
            </div>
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
