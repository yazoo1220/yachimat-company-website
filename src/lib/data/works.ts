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

export const worksData: WorkItem[] = [
  {
    id: "1",
    title: "テックスタートアップ プロダクトPV",
    category: "企画・演出",
    tags: ["予算150万", "納期3週間"],
    description: "シリーズA調達に向けた投資家向けプロダクトビデオ",
    objective: "スタートアップの技術力を42秒で投資家に伝える",
    constraints: "予算150万/納期3週間/リモート完結",
    solution: "AIのモーション合成を活用して、実写とCGを効率的に合成。メッセージの明確性を重視。",
    videoUrl: "",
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
    videoUrl: "",
  },
  {
    id: "3",
    title: "企業ブランディング映像",
    category: "企画・演出",
    tags: ["コンセプト主導", "法規下不可"],
    description: "D2Cアパレルブランドの世界観映像",
    objective: "ブランドコンセプトを世界観として映像化",
    constraints: "コンセプト主導/法規下不可/ブランディング文化",
    solution: "AIのプロンプトで、独立したリレート、ビジュアル基調をの組立て、独立していた新感る。",
    videoUrl: "",
  },
  {
    id: "4",
    title: "SaaS プロダクト デモ動画",
    category: "営業・制作",
    tags: ["予算30万円", "1週間納期"],
    description: "SaaS サービス展開用の 60 秒デモ",
    objective: "操作感とメリットを 60 秒で理解できる形で表現",
    constraints: "予算30万円/1週間納期/業界標準の品質基準",
    solution: "画面収録とAI演出を組み合わせ、トランジションと強調を効率的に。コストを削減しながらプロフェッショナルな 完成度を実現した。",
    videoUrl: "",
  },
];

