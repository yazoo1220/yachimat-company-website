import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section 
      className="relative overflow-hidden pb-24 pt-10 md:pt-16"
      style={{
        backgroundImage: 'url(/images/hero.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="pointer-events-none absolute inset-0 bg-black/40" />
      <Container className="relative flex min-h-[70vh] flex-col items-start justify-center gap-8 text-left">
        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.3em] text-muted">AI VIDEO PRODUCTION STUDIO</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            制約のある現場で、<br />
            成立する映像を<span className="text-accent">。</span>
          </h1>
          <p className="text-base md:text-lg text-muted max-w-2xl leading-relaxed">
            予算・納期・条件の制限があっても、AIの力を借りて「成立」に導く映像を制作します。
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button href="/contact">相談してみる</Button>
          <Button href="/works" variant="ghost">
            実績を見る
          </Button>
        </div>
      </Container>
    </section>
  );
}

