'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-surface">
      <h2 className="text-2xl font-bold text-white mb-4">エラーが発生しました</h2>
      <p className="text-muted mb-6">申し訳ありません。ページの読み込みに失敗しました。</p>
      <button
        onClick={() => reset()}
        className="px-6 py-2 bg-accent text-black font-medium rounded-lg hover:bg-accent/80 transition"
      >
        もう一度試す
      </button>
    </div>
  );
}

