import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { worksData } from "@/lib/data/works";

export default function WorksPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Page Header */}
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <Container className="space-y-4">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">WORKS</p>
          <h1 className="text-4xl md:text-5xl font-extrabold">実績</h1>
          <p className="text-base text-muted max-w-2xl">
            制約のある現場で、どのように「成立」させたか。
            <br />
            目的・条件・解決法を通じてご紹介します。
          </p>
        </Container>
      </section>

      {/* Portfolio Grid */}
      <section className="px-6 py-20 lg:px-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {worksData.map((work) => (
              <div key={work.id} className="group cursor-pointer">
                {/* Thumbnail */}
                <div className="relative mb-6 overflow-hidden rounded-lg bg-gradient-to-br from-blue-900/30 to-orange-900/30 aspect-video">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-all" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-16 h-16 text-white/20 group-hover:text-white/40 transition" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3">
                  {/* Category & Tags */}
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent">
                      {work.category}
                    </span>
                    {work.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-full bg-white/5 text-muted">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg md:text-xl font-semibold group-hover:text-accent transition">
                    {work.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted">{work.description}</p>

                  {/* Details */}
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">目的</p>
                      <p className="text-sm text-white">{work.objective}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">条件</p>
                      <p className="text-sm text-white">{work.constraints}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">解決法</p>
                      <p className="text-sm text-white">{work.solution}</p>
                    </div>
                  </div>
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
            あなたの案件も相談できます
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            似たような予算や納期、条件でお困りのことがあれば、
            <br />
            まずはお気軽にご相談ください。
          </p>
          <Button href="/contact">相談してみる</Button>
        </Container>
      </section>
    </div>
  );
}
