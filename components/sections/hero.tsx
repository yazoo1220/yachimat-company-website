import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-white/5 to-transparent pb-16 pt-6 md:pb-20 md:pt-10">
      <Container className="space-y-10">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-muted">AI Film Studio</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            制約があるほど燃える。<br />成立する映像をAIでつくる。
          </h1>
          <p className="text-lg text-muted max-w-3xl">
            広告・MV・展示映像などで、AI生成を前提にした企画・演出・仕上げまでワンストップで対応します。
            初期ロードでは動画やiframeを読み込まず、まずは思想と実績を提示します。
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button href="/contact">相談してみる</Button>
          <Button href="/works" variant="ghost">
            実績を見る
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: "目的", value: "成立する映像を最短で" },
            { label: "フロー", value: "設計は人間、生成はAI" },
            { label: "配信", value: "初期ロードで動画なし" },
          ].map((item) => (
            <div key={item.label} className="p-4 rounded-2xl border border-white/10 bg-white/5">
              <p className="text-sm text-muted">{item.label}</p>
              <p className="text-lg font-semibold">{item.value}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

