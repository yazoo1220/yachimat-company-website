import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { worksPreview } from "@/lib/data/home";

export function WorksPreview() {
  return (
    <section className="pb-16 md:pb-20">
      <Container className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-muted">Works</p>
            <h2 className="text-2xl md:text-3xl font-semibold">成立させた映像の証拠</h2>
          </div>
          <Button href="/works" variant="ghost">
            一覧へ
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {worksPreview.map((work) => (
            <article
              key={work.title}
              className="rounded-2xl border border-white/10 bg-white/5 shadow-[0_10px_40px_rgba(0,0,0,0.25)] overflow-hidden"
            >
              <div className="relative aspect-video bg-gradient-to-br from-white/10 via-white/5 to-transparent">
                <div className="absolute inset-0 flex items-center justify-center text-sm text-muted">
                  サムネイル（遅延読込）
                </div>
              </div>
              <div className="space-y-3 p-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted">{work.category}</p>
                  <h3 className="text-lg font-semibold leading-snug">{work.title}</h3>
                </div>
                <p className="text-sm text-muted">目的：{work.purpose}</p>
                <p className="text-sm text-muted">制約：{work.constraints}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

