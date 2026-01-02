import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { getLocale } from "next-intl/server";
import { getServiceOffering } from "@/lib/data/home";

export async function ServiceHighlights() {
  const locale = (await getLocale()) as "ja" | "en";
  const offering = getServiceOffering(locale);
  return (
    <section className="pb-16 md:pb-20">
      <Container className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted">Service</p>
            <h2 className="text-2xl md:text-3xl font-semibold">AI映像制作（受託・納品）</h2>
          </div>
          <Button href="/service" variant="ghost">
            詳細を見る
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3">
            <h3 className="text-lg font-semibold">向いているケース</h3>
            <ul className="space-y-2 text-sm text-muted">
              {offering.suits.map((item) => (
                <li key={item}>・{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3">
            <h3 className="text-lg font-semibold">向いていないケース</h3>
            <ul className="space-y-2 text-sm text-muted">
              {offering.unsuited.map((item) => (
                <li key={item}>・{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-3">
            <h3 className="text-lg font-semibold">料金レンジ（目安）</h3>
            <ul className="space-y-2 text-sm text-muted">
              {offering.pricing.map((tier) => (
                <li key={tier.label} className="flex items-center justify-between">
                  <span className="font-semibold text-white">{tier.label}</span>
                  <span>{tier.range}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

