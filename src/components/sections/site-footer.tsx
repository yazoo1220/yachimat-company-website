import Link from "next/link";
import { Container } from "@/components/ui/container";

const navItems = [
  { label: "Works", href: "/works" },
  { label: "Service", href: "/service" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "About", href: "/about" },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/30 px-6 py-12 lg:px-12">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-semibold text-lg mb-4">STUDIO</h3>
            <p className="text-sm text-muted">
              AI映像制作スタジオ。<br />
              制約のある現場で、成立する映像を。
            </p>
          </div>

          {/* Pages */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Pages
            </h4>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted hover:text-white transition"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Pages */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Other
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-sm text-muted hover:text-white transition">
                  Top
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact
            </h4>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 text-sm text-accent hover:text-white transition"
            >
              相談してみる
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            © {currentYear} STUDIO. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Edit with <a href="https://locode.dev" className="hover:text-white transition">Locode</a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
