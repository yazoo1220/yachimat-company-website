import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getLocale, getTranslations } from "next-intl/server";

export async function ContactCTA() {
  const t = await getTranslations("home");
  const locale = await getLocale();

  return (
    <section className="bg-surface py-16 md:py-20">
      <Container className="rounded-3xl border border-white/10 bg-surface-2 p-8 md:p-12 space-y-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted">Contact</p>
        <h2 className="text-2xl md:text-3xl font-semibold leading-snug">{t("contactTitle")}</h2>
        <p className="text-muted mx-auto max-w-2xl leading-relaxed">{t("contactDescription")}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button href={`/${locale}/contact`}>{t("contactPrimary")}</Button>
          <Button href={`/${locale}/how-we-work`} variant="ghost">
            {t("contactSecondary")}
          </Button>
        </div>
      </Container>
    </section>
  );
}

