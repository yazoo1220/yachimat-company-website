"use client";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const navItems = [
  { href: "/works", key: "works" },
  { href: "/service", key: "service" },
  { href: "/how-we-work", key: "how" },
  { href: "/about", key: "about" }
];

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [otherLocalePath, setOtherLocalePath] = useState("/en");

  useEffect(() => {
    // ブラウザのウィンドウロケーションから現在のパスを取得
    const fullPath = window.location.pathname;
    // ロケールプレフィックスを取得 (/ja, /en など)
    const match = fullPath.match(/^\/(ja|en)(\/.*)?$/);
    if (match) {
      const currentLocale = match[1];
      const restPath = match[2] || "";
      const otherLocale = currentLocale === "ja" ? "en" : "ja";
      setOtherLocalePath(`/${otherLocale}${restPath}`);
    }
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-surface/70 backdrop-blur-md">
      <Container className="flex items-center justify-between py-4">
        <Link href={`/${locale}`} className="hidden md:block font-semibold tracking-tight">
          {t("brand")}
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-sm">
          {navItems.map((item) => {
            const targetPath = `/${locale}${item.href}`;
            return (
              <Link
                key={item.href}
                href={targetPath}
                className="rounded-full px-3 py-2 text-muted hover:text-white transition-colors"
              >
                {t(item.key)}
              </Link>
            );
          })}
          <Button href={`/${locale}/contact`} className="ml-2" variant="primary">
            {t("cta")}
          </Button>
          <Link
            href={otherLocalePath}
            className="ml-2 rounded-full px-3 py-2 text-muted hover:text-white transition-colors border border-white/10"
          >
            {locale === "ja" ? t("langEn") : t("langJa")}
          </Link>
        </nav>

        <div className="md:hidden flex items-center gap-2 w-full justify-between">
          <Link href={`/${locale}`} className="font-semibold tracking-tight">
            {t("brand")}
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href={otherLocalePath}
              className="rounded-full px-3 py-2 text-muted hover:text-white transition-colors border border-white/10 text-xs"
            >
              {locale === "ja" ? t("langEn") : t("langJa")}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="メニューを開く"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-surface/95 backdrop-blur-md">
          <nav className="flex flex-col px-4 py-3 gap-2">
            {navItems.map((item) => {
              const targetPath = `/${locale}${item.href}`;
              return (
                <Link
                  key={item.href}
                  href={targetPath}
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-muted hover:text-white transition-colors"
                >
                  {t(item.key)}
                </Link>
              );
            })}
            <button
              onClick={(e) => {
                e.preventDefault();
                window.location.href = `/${locale}/contact`;
                setIsMenuOpen(false);
              }}
              className="mt-2 w-full px-6 py-3 bg-accent text-black font-medium rounded-lg hover:bg-accent/80 transition"
            >
              {t("cta")}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
