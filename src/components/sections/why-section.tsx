import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function WhySection() {
  return (
    <section className="bg-[#14161a] py-16 md:py-20">
      <Container className="space-y-6 text-center">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted">Reason</p>
        <h2 className="text-2xl md:text-3xl font-semibold">なぜ「成立」できるのか</h2>
        <p className="mx-auto max-w-2xl text-sm md:text-base text-muted leading-relaxed">
          AIは魔法ではありません。だからこそ、人が設計し、納期や工数を見立てた上で適切に運用することで、
          限られたリソースでも現実に成立する映像を生み出します。
        </p>
        <div className="flex justify-center">
          <Button href="/how-we-work" variant="ghost">
            制作プロセスを見る
          </Button>
        </div>
      </Container>
    </section>
  );
}

