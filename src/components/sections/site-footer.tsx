import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";

export async function SiteFooter() {
  const t = await getTranslations("footer");
  const locale = await getLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/30 px-6 py-12 lg:px-12">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="font-semibold text-lg mb-4">{t("brand")}</h3>
            <p className="text-sm text-muted">{t("tagline")}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t("pages")}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${locale}/works`} className="text-sm text-muted hover:text-white transition">
                  Works
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/service`} className="text-sm text-muted hover:text-white transition">
                  Service
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/how-we-work`} className="text-sm text-muted hover:text-white transition">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="text-sm text-muted hover:text-white transition">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t("other")}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href={`/${locale}`} className="text-sm text-muted hover:text-white transition">
                  {t("top")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t("contact")}
            </h4>
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center gap-1 text-sm text-accent hover:text-white transition"
            >
              {t("contactCta")}
              <span>→</span>
            </Link>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            © {year} {t("brand")}. {t("copyright")}
          </p>
          <p className="text-xs text-muted">
            Edit with <a href="https://locode.dev" className="hover:text-white transition">Locode</a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
