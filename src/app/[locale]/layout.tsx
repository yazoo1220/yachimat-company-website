import { ReactNode } from "react";
import { notFound } from "next/navigation";
import { locales } from "@/i18n";

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  if (!locales.includes(locale as any)) {
    notFound();
  }

  return <>{children}</>;
}

