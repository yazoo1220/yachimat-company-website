import { SiteHeader } from "@/components/sections/site-header";
import { SiteFooter } from "@/components/sections/site-footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface text-white">
      <SiteHeader />
      <main className="flex flex-col">{children}</main>
      <SiteFooter />
    </div>
  );
}
