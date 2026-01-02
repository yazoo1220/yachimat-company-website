import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const beliefs = [
  {
    number: "01",
    title: "成果から逆算する",
    description: "「良い映像」ではなく「成立する映像」を重視。目的に沿えるクオリティ、納期、予算を実現する。",
  },
  {
    number: "02",
    title: "制作を受け入れる",
    description: "予算・納期・条件を一受容しながら、その中で最強の選択肢を提示していく。",
  },
  {
    number: "03",
    title: "選択として使う",
    description: "AIは「魔法の道具」ではなく、設計し判度された「選択肢のひとつ」。人の裁量とAIを適切に混ぜます。",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Page Header */}
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <Container className="space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">ABOUT</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">スタンス</h1>
          <p className="text-base text-muted max-w-3xl leading-relaxed">
            AI映像制作を手がけていますが、「ただのやり方とは言いません。<br />
            <br />
            むしろ逆です。AIには厳しい限界があります。完全を到達することもないですし。目的に沿ったロジックを担うこともできません。<br />
            <br />
            だからこそ、人が設計し、選別する過程で、予質を与えていない。その中でこそ、AI映像は「成立」する映像になるのです。<br />
            <br />
            その信念のもと、「成立」を最優先の「成立」として、すぐにできる形での映像制作をしています。
          </p>
        </Container>
      </section>

      {/* Three Beliefs */}
      <section className="px-6 py-20 lg:px-12 bg-black/20 border-b border-white/10">
        <Container>
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-16">
            3つの信条
          </h2>
          <div className="space-y-12">
            {beliefs.map((belief) => (
              <div key={belief.number} className="flex gap-6 md:gap-12">
                <div className="flex-shrink-0">
                  <p className="text-4xl md:text-5xl font-bold text-white/20">{belief.number}</p>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold mb-3">{belief.title}</h3>
                  <p className="text-muted">{belief.description}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 lg:px-12 bg-black/30 border-t border-b border-white/10">
        <Container className="text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold">
            考え方に共感いただけたら
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            お気軽にご相談ください。
          </p>
          <Button href="/contact">相談してみる</Button>
        </Container>
      </section>
    </div>
  );
}
