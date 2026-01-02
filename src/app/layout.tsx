import type { Metadata } from "next";
import "../../styles/globals.css";

export const metadata: Metadata = {
  title: "AI映像制作 | Yachimat",
  description: "AI映像制作の受託案件向けポートフォリオ兼営業サイト",
  metadataBase: new URL("https://example.com"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="bg-surface text-white">
      <body className="min-h-screen bg-surface text-white">{children}</body>
    </html>
  );
}
