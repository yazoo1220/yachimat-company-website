import Link from "next/link";
import { cn } from "@/lib/utils/cn";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors";
  const styles =
    variant === "primary"
      ? "bg-accent text-black hover:bg-[#d78c1c]"
      : "border border-white/20 text-white hover:border-white/40";

  const content = <span className={cn(base, styles, className)}>{children}</span>;

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}

