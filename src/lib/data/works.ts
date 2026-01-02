export interface WorkItem {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  objective: string;
  constraints: string;
  solution: string;
  videoUrl?: string;
}

type Locale = "ja" | "en";

export function getWorksData(locale: Locale): WorkItem[] {
  if (locale === "en") {
    return [
      {
        id: "1",
        title: "Tech startup product film",
        category: "Planning / Direction",
        tags: ["¥1.5M budget", "3-week timeline"],
        description: "Investor-facing product film for Series A",
        objective: "Show technical strength in 42 seconds",
        constraints: "Budget ¥1.5M / 3 weeks / remote delivery",
        solution: "Blended AI motion + CG with clear messaging focus.",
        videoUrl: ""
      },
      {
        id: "2",
        title: "Artist MV \"Current\"",
        category: "Remote / Production",
        tags: ["High-quality PV", "Artist on camera"],
        description: "Music video for an album release",
        objective: "Express the artist’s visual mood",
        constraints: "4K quality / artist on camera / strong aesthetic bar",
        solution: "Custom motion approach + artist imagery to achieve depth.",
        videoUrl: ""
      },
      {
        id: "3",
        title: "Branding film",
        category: "Planning / Direction",
        tags: ["Concept-led", "No legal risk"],
        description: "Worldview film for a D2C apparel brand",
        objective: "Visualize the brand concept as a world",
        constraints: "Concept first / no legal exposure / brand culture fit",
        solution: "Prompt-driven visual base, curated and composited for coherence.",
        videoUrl: ""
      },
      {
        id: "4",
        title: "SaaS product demo",
        category: "Sales / Production",
        tags: ["¥300k budget", "1-week timeline"],
        description: "60-second demo for SaaS rollout",
        objective: "Convey UX and value in 60 seconds",
        constraints: "Budget ¥300k / 1 week / industry-standard quality",
        solution: "Screen capture + AI-driven visuals; pro finish within lean scope.",
        videoUrl: ""
      }
    ];
  }

  return [
    {
      id: "1",
      title: "テックスタートアップ プロダクトPV",
      category: "企画・演出",
      tags: ["予算150万", "納期3週間"],
      description: "シリーズA調達に向けた投資家向けプロダクトビデオ",
      objective: "スタートアップの技術力を42秒で投資家に伝える",
      constraints: "予算150万/納期3週間/リモート完結",
      solution: "AIのモーション合成を活用して、実写とCGを効率的に合成。メッセージの明確性を重視。",
      videoUrl: ""
    },
    {
      id: "2",
      title: "アーティストMV「現行編」",
      category: "リモート・実制作",
      tags: ["高品質PV", "アーティスト本人出演"],
      description: "新作アルバムリリースに向けたミュージックビデオ",
      objective: "アーティストのビジュアルイメージを楽曲のムードで表現",
      constraints: "高品質（4K）/アーティスト本人出演/独自の美的基準",
      solution: "独自のモーション法とアーティスト内容を組み合わせ、独自で深みのある映像をつくり上げた。",
      videoUrl: ""
    },
    {
      id: "3",
      title: "企業ブランディング映像",
      category: "企画・演出",
      tags: ["コンセプト主導", "法規下不可"],
      description: "D2Cアパレルブランドの世界観映像",
      objective: "ブランドコンセプトを世界観として映像化",
      constraints: "コンセプト主導/法規下不可/ブランディング文化",
      solution: "AIのプロンプトで、独立したリレート、ビジュアル基調を組み立て、統一感を持たせました。",
      videoUrl: ""
    },
    {
      id: "4",
      title: "SaaS プロダクト デモ動画",
      category: "営業・制作",
      tags: ["予算30万円", "1週間納期"],
      description: "SaaS サービス展開用の 60 秒デモ",
      objective: "操作感とメリットを 60 秒で理解できる形で表現",
      constraints: "予算30万円/1週間納期/業界標準の品質基準",
      solution: "画面収録とAI演出を組み合わせ、トランジションと強調を効率的に。コストを削減しながらプロフェッショナルな完成度を実現した。",
      videoUrl: ""
    }
  ];
}

