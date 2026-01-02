import Link from "next/link";
import { getLocale } from "next-intl/server";

export default async function NotFound() {
  const locale = await getLocale();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-surface">
      <h1 className="text-5xl font-bold text-white mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-white mb-2">ページが見つかりません</h2>
      <p className="text-muted mb-6">申し訳ありません。お探しのページは存在しません。</p>
      <Link href={`/${locale}`} className="px-6 py-2 bg-accent text-black font-medium rounded-lg hover:bg-accent/80 transition">
        ホームに戻る
      </Link>
    </div>
  );
}

