type Locale = "ja" | "en";

export function getWorksPreview(locale: Locale) {
  if (locale === "en") {
    return [
      {
        title: "Tech startup product film",
        tags: "Outcome / short timeline",
        purpose: "Show the brand world",
        constraints: "2 weeks / lean budget / specific delivery format"
      },
      {
        title: "Artist MV",
        tags: "Remote / direction pivot",
        purpose: "Last-minute change before release",
        constraints: "1 week / fast AI + manual composite"
      },
      {
        title: "Exhibition loop",
        tags: "Immersion / loop",
        purpose: "Sustain immersion in venue",
        constraints: "Long loop / no audio / high resolution"
      }
    ];
  }

  return [
    {
      title: "広告ショートフィルム",
      tags: "達成度 / 短納期",
      purpose: "ブランド世界観の提示",
      constraints: "2週間 / 低予算 / 納品フォーマット指定"
    },
    {
      title: "アーティストMV",
      tags: "リモート対応 / 方向転換",
      purpose: "リリース直前の急遽差し替え",
      constraints: "1週間 / 高速生成と人手コンポジット併用"
    },
    {
      title: "展示映像ループ",
      tags: "没入感 / ループ",
      purpose: "会場の没入感を担保",
      constraints: "長時間ループ / 無音 / 高解像度"
    }
  ];
}

export function getServiceOffering(locale: Locale) {
  if (locale === "en") {
    return {
      suits: ["Need speed and agility", "Want AI-native direction", "Start from stills and finish as video"],
      unsuited: ["Must have large live-action shoot", "Requires strict 3DCG only", "Long-form doc with huge asset sorting"],
      pricing: [
        { label: "Premium", range: "¥1,000,000+" },
        { label: "Standard", range: "¥600,000+" },
        { label: "Light", range: "¥300,000+" }
      ]
    };
  }
  return {
    suits: ["短納期・小回りが必要", "生成を前提にした企画から伴走", "静止画ベースで動画に仕上げたい"],
    unsuited: ["実写での大規模撮影が必須", "厳密な3DCGが前提", "長尺ドキュメンタリーなど膨大な素材整理が必須"],
    pricing: [
      { label: "松", range: "¥1,000,000〜" },
      { label: "竹", range: "¥600,000〜" },
      { label: "梅", range: "¥300,000〜" }
    ]
  };
}

export function getHowWeWorkSteps(locale: Locale) {
  if (locale === "en") {
    return [
      {
        title: "Clarify goals & constraints",
        description: "Align on objectives, deadlines, budget, and risk tolerance. Define where AI helps."
      },
      {
        title: "Design before generation",
        description: "Shots, compositions, look & color script—designed by humans, then turned into prompts."
      },
      {
        title: "Generate and composite",
        description: "Combine still/video generation and interpolation, adding manual compositing where needed."
      },
      {
        title: "Validate and finish",
        description: "Check against objectives, iterate if needed, and optimize for delivery formats."
      }
    ];
  }

  return [
    {
      title: "要件と制約の棚卸し",
      description: "目的・納期・予算・リスク許容を整理し、AIで成立する範囲を定義します。"
    },
    {
      title: "生成前の設計",
      description: "構図・ショットリスト・質感・カラースクリプトを人間が設計し、プロンプトに落とします。"
    },
    {
      title: "生成と合成",
      description: "静止画生成・動画生成・補間を組み合わせ、必要に応じて人手でコンポジットします。"
    },
    {
      title: "検証と仕上げ",
      description: "目的に対して成立しているかを検証し、必要なら差し戻し。配信フォーマットに最適化します。"
    }
  ];
}

