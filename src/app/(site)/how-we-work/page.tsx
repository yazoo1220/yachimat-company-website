import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    phase: "入力段階",
    title: "ヒアリング・設計",
    description: "目的・納期・素材をヒアリング、ゴールを明確にします。AIどう活用するか設計します。",
  },
  {
    number: "02",
    phase: "入力段階",
    title: "概想・素材作成",
    description: "概想の構成を明確にします。「何をどう表現するか」を決めます。",
  },
  {
    number: "03",
    phase: "処理段階",
    title: "素材生成・収集",
    description: "AIに命令を構築にして、素材を生成する。既存素材のグレート、編集素材のハイハイ。",
  },
  {
    number: "04",
    phase: "処理段階",
    title: "編集・仕上げ",
    description: "全素材をつなぎ合わせます。調色・調音・モーション基調で高度な仕上げを行ないます。",
  },
];

const prosCons = {
  pros: [
    "短い納まるジューールタスク",
    "物量上分の圧縮",
    "素材のクオリティと",
    "すやの提品パターン化",
  ],
  cons: [
    "物体のグレー・候補",
    "ストーリーテリング",
    "フラッシュ編集",
    "撮影ニュアンスの深み",
    "一二の内で行ける配置",
  ],
};

export default function HowWeWorkPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Page Header */}
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <Container className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">HOW WE WORK</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">制作プロセス</h1>
          <p className="text-base text-muted max-w-2xl">
            AI活用ツール中心ですが、「成立」ではありません。<br />
            人が設計し、選別した上でAI生成することで、<br />
            何が中でも「成立」する映像を作ります。
          </p>
        </Container>
      </section>

      {/* Process Steps */}
      <section className="px-6 py-20 lg:px-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {steps.map((step) => (
              <div key={step.number} className="p-6 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-start gap-4">
                  <div className="text-3xl font-bold text-white/30 flex-shrink-0">{step.number}</div>
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                      {step.phase}
                    </p>
                    <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-muted">{step.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* AI Strengths & Weaknesses */}
          <div className="bg-black/30 rounded-lg p-12 my-20 border border-white/10">
            <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
              AIの得意・不得意
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-lg mb-6">得意なこと</h3>
                <ul className="space-y-3">
                  {prosCons.pros.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted">
                      <span className="text-accent flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-6">不得意なこと</h3>
                <ul className="space-y-3">
                  {prosCons.cons.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-muted">
                      <span className="text-white/40 flex-shrink-0">✕</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Philosophy */}
          <div className="max-w-3xl mx-auto text-center space-y-6 py-12 border-t border-b border-white/10">
            <h2 className="text-2xl md:text-3xl font-semibold">
              なぜ「成立」すると言えるのか
            </h2>
            <p className="text-muted leading-relaxed">
              映像制作においては「成立する」ことが最も重要です。「完璧である」ことではなく、「目的に沿えるか」「発注者の要望に応えたか」こそが大切です。<br />
              <br />
              私たちは、それをテーマに、「編集が次にできるか」を中心に考える。「AIに任せるときと、人の手を入れるとき」を明確にして。<br />
              <br />
              そのため、AIの見識することで最適な種素度を削減しながらも、「成立」に調度する映像を作ることができるのです。
            </p>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 lg:px-12 bg-black/30 border-t border-b border-white/10">
        <Container className="text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold">
            プロセスについてもっと知りたい方へ
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            具体的なこと例やもスクリーション、<br />
            お答えします。
          </p>
          <Button href="/contact">相談してみる</Button>
        </Container>
      </section>
    </div>
  );
}
