import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getLocale, getTranslations } from "next-intl/server";

export async function WhySection() {
  const t = await getTranslations("home");
  const locale = await getLocale();

  return (
    <section className="bg-[#14161a] py-16 md:py-20">
      <Container className="space-y-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted">Reason</p>
        <h2 className="text-2xl md:text-3xl font-semibold">{t("whyTitle")}</h2>
        <p className="mx-auto max-w-2xl text-sm md:text-base text-muted leading-relaxed">
          {t("whyDescription")}
        </p>
        <div className="flex justify-center">
          <Button href={`/${locale}/how-we-work`} variant="ghost">
            {t("whyCta")}
          </Button>
        </div>
      </Container>
    </section>
  );
}

