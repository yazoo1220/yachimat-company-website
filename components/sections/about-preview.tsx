import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function AboutPreview() {
  return (
    <section className="pb-16 md:pb-20">
      <Container className="grid gap-6 md:grid-cols-2 md:items-center">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.25em] text-muted">About</p>
          <h2 className="text-2xl md:text-3xl font-semibold">流行ではなく、成立のためのAI運用</h2>
          <p className="text-muted leading-relaxed">
            AIを魔法のように扱うのではなく、制約条件を満たすための設計と検証を人間が担い、生成をAIに任せます。
            制作現場の目線で「どこまでAIで行けるか／どこから人が補完するか」を明確にし、リスクを抑えます。
          </p>
          <Button href="/about" variant="ghost">
            もっと読む
          </Button>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 space-y-3">
          <p className="text-sm text-muted">スタンス</p>
          <ul className="space-y-2 text-sm text-muted">
            <li>・流行よりも成立性を優先</li>
            <li>・技術名は最小限、成果重視</li>
            <li>・制作現場の制約を前提に設計</li>
          </ul>
        </div>
      </Container>
    </section>
  );
}

