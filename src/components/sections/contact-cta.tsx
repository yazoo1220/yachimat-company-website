import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function ContactCTA() {
  return (
    <section className="bg-surface py-16 md:py-20">
      <Container className="rounded-3xl border border-white/10 bg-surface-2 p-8 md:p-12 space-y-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted">Contact</p>
        <h2 className="text-2xl md:text-3xl font-semibold leading-snug">まずはご相談ください</h2>
        <p className="text-muted mx-auto max-w-2xl leading-relaxed">
          具体的な内容が固まっていなくても構いません。予算や制約の情報をヒアリングさせていただければ、成立に向けた道筋をご提案します。
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button href="/contact">相談してみる</Button>
          <Button href="/how-we-work" variant="ghost">
            フローを見る
          </Button>
        </div>
      </Container>
    </section>
  );
}

