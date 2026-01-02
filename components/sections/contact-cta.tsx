import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function ContactCTA() {
  return (
    <section className="pb-20 md:pb-24">
      <Container className="rounded-3xl border border-white/10 bg-gradient-to-r from-white/10 to-white/5 p-8 md:p-12 space-y-4">
        <p className="text-xs uppercase tracking-[0.25em] text-muted">Contact</p>
        <h2 className="text-2xl md:text-3xl font-semibold leading-snug">相談から始めてください</h2>
        <p className="text-muted max-w-2xl">
          ラフな状態のメモでも構いません。Gmail型のAI下書きUIで、要件整理をサポートします。初回の相談で「成立の道筋」を一緒に描きます。
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href="/contact">相談してみる</Button>
          <Button href="/how-we-work" variant="ghost">
            フローを見る
          </Button>
        </div>
      </Container>
    </section>
  );
}

