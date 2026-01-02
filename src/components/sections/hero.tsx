import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getLocale, getTranslations } from "next-intl/server";

export async function Hero() {
  const t = await getTranslations("home");
  const locale = await getLocale();

  return (
    <section
      className="relative overflow-hidden pb-24 pt-10 md:pt-16"
      style={{
        backgroundImage: "url(/images/hero.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-black/40" />
      <Container className="relative flex min-h-[70vh] flex-col items-start justify-center gap-8 text-left">
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted">{t("kicker")}</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            {t("title")}
          </h1>
          <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed">{t("description")}</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button href={`/${locale}/contact`}>{t("primaryCta")}</Button>
          <Button href={`/${locale}/works`} variant="ghost">
            {t("secondaryCta")}
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3 w-full">
          <div className="p-4 rounded-2xl border border-white/10 bg-white/5">
            <p className="text-sm text-muted">{t("highlights.purpose")}</p>
          </div>
          <div className="p-4 rounded-2xl border border-white/10 bg-white/5">
            <p className="text-sm text-muted">{t("highlights.flow")}</p>
          </div>
          <div className="p-4 rounded-2xl border border-white/10 bg-white/5">
            <p className="text-sm text-muted">{t("highlights.delivery")}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

