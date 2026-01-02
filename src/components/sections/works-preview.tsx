import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getLocale, getTranslations } from "next-intl/server";
import { getWorksPreview } from "@/lib/data/home";

export async function WorksPreview() {
  const locale = (await getLocale()) as "ja" | "en";
  const t = await getTranslations("home");
  const preview = getWorksPreview(locale);

  return (
    <section className="bg-surface pb-16 pt-4 md:pb-20">
      <Container className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-muted">{t("worksKicker")}</p>
            <h2 className="text-2xl md:text-3xl font-semibold">{t("worksTitle")}</h2>
          </div>
          <Button href={`/${locale}/works`} variant="ghost" className="text-sm">
            {t("worksAll")}
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {preview.map((work) => (
            <article
              key={work.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-surface-2 shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
            >
              <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(240,160,32,0.25),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(80,120,255,0.2),transparent_35%),linear-gradient(120deg,#0f1116,#0c0e12)] transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
                  <p className="text-[11px] text-accent">{work.tags}</p>
                  <h3 className="text-base font-semibold leading-snug">{work.title}</h3>
                </div>
              </div>
              <div className="space-y-2 p-4 text-sm text-muted">
                <p><strong>{locale === "ja" ? "目的" : "Objective"}：</strong>{work.purpose}</p>
                <p><strong>{locale === "ja" ? "条件" : "Constraints"}：</strong>{work.constraints}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}


