import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

interface PricingPlan {
  name: string;
  price: string;
  description: string;
  badge?: string;
  features: string[];
}

const plans: PricingPlan[] = [
  {
    name: "Light",
    price: "30～50万円",
    description: "シンプルな映像・ショート施策向け",
    features: [
      "30秒～1分程度",
      "既存素材パース",
      "1～2連作期間",
    ],
  },
  {
    name: "Standard",
    price: "80～150万円",
    description: "本格的なプロモーション施策",
    badge: "MOST POPULAR",
    features: [
      "1～3分程度",
      "AI複合生成含む",
      "AI補助技法適用",
      "2～4機関",
    ],
  },
  {
    name: "Premium",
    price: "200万円～",
    description: "全体・高級プロジェクト",
    features: [
      "3分以上対応",
      "フル制作",
      "高解析度制作対応",
      "複数回修正",
    ],
  },
];

const goodCases = [
  "予算や納期に制約があるが、クオリティは妥協したくない",
  "撮影が難しい状況で映像を作りたい",
  "AIを活用したいが、どう実装するかわからない",
  "少人数・リモートで完結させたい",
  "コンセプトが固まっていないため、一緒に考えたい",
];

const badCases = [
  "完全に実写撮影を前提として、素材自体が必須の条件",
  "完全な実写撮影を前提に、設定だけ高クオリティを希望",
  "緊急に期間内に対応する必要がある",
  "制作段階が明確に決まっており追加の相談がない",
];

export default function ServicePage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Page Header */}
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <Container className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">SERVICE</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">AI映像制作</h1>
          <p className="text-base text-muted max-w-2xl">
            企画・制作から納品まで一貫して対応。
            <br />
            AIの力を借りて、制約の中でも高品質に整える映像を制作します。
          </p>
        </Container>
      </section>

      {/* Pricing Section */}
      <section className="px-6 py-20 lg:px-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-6 rounded-lg border transition-all ${
                  plan.badge
                    ? "border-accent/50 bg-accent/5"
                    : "border-white/10 bg-white/5 hover:bg-white/10"
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-accent text-black text-xs font-semibold">
                    {plan.badge}
                  </div>
                )}
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p className="text-2xl font-bold text-accent mt-1">{plan.price}</p>
                    <p className="text-sm text-muted mt-2">{plan.description}</p>
                  </div>

                  <ul className="space-y-2">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Good & Bad Cases */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
            {/* Good Cases */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">✔</span>
                <h3 className="text-lg font-semibold">向いているケース</h3>
              </div>
              <ul className="space-y-3">
                {goodCases.map((caseItem) => (
                  <li key={caseItem} className="flex items-start gap-3 text-sm text-muted">
                    <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {caseItem}
                  </li>
                ))}
              </ul>
            </div>

            {/* Bad Cases */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">✕</span>
                <h3 className="text-lg font-semibold">向いていないケース</h3>
              </div>
              <ul className="space-y-3">
                {badCases.map((caseItem) => (
                  <li key={caseItem} className="flex items-start gap-3 text-sm text-muted">
                    <svg className="w-4 h-4 text-white/30 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    {caseItem}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="px-6 py-16 lg:px-12 bg-black/30 border-t border-b border-white/10">
        <Container className="text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-semibold">
            対応可能かどうか、まずはご相談ください
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            ざっくりとした内容でも構いません。<br />
            予算や納期を伝えいただければ、お答えします。
          </p>
          <Button href="/contact">相談してみる</Button>
        </Container>
      </section>
    </div>
  );
}
