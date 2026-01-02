import { Container } from "@/components/ui/container";
import { getHowWeWorkSteps } from "@/lib/data/home";
import { getLocale } from "next-intl/server";

export async function HowWeWorkSteps() {
  const locale = (await getLocale()) as "ja" | "en";
  const steps = getHowWeWorkSteps(locale);

  return (
    <section className="pb-16 md:pb-20">
      <Container className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted">How We Work</p>
            <h2 className="text-2xl md:text-3xl font-semibold">AIの得手不得手を踏まえた設計</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {steps.map((step, idx) => (
            <div key={step.title} className="rounded-2xl border border-white/10 bg-white/5 p-5 space-y-2">
              <p className="text-xs text-muted">Step {idx + 1}</p>
              <h3 className="text-lg font-semibold">{step.title}</h3>
              <p className="text-sm text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

