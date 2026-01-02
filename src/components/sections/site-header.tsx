"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/ui/container";

const nav = [
  { href: "/works", label: "Works" },
  { href: "/service", label: "Service" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-surface/70 backdrop-blur-md">
      <Container className="flex items-center justify-between py-4">
        {/* ロゴ（デスクトップのみ） */}
        <Link href="/" className="hidden md:block font-semibold tracking-tight">
          STUDIO
        </Link>

        {/* デスクトップナビ */}
        <nav className="hidden md:flex items-center gap-1 text-sm">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-muted hover:text-white transition-colors",
                  active && "text-white bg-white/5"
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Button href="/contact" className="ml-2" variant="primary">
            相談してみる
          </Button>
        </nav>

        {/* モバイル用ハンバーガーメニュー */}
        <div className="md:hidden flex items-center gap-2">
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
      </Container>

      {/* モバイル用ドロワーメニュー */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-surface/95 backdrop-blur-md">
          <nav className="flex flex-col px-4 py-3 gap-2">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "px-3 py-2 rounded-lg text-muted hover:text-white transition-colors",
                    active && "text-white bg-white/10"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button 
              href="/contact" 
              className="mt-2 w-full" 
              variant="primary"
              onClick={() => setIsMenuOpen(false)}
            >
              相談してみる
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
