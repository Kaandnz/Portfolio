"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

/** Underlined link to another site; opens in a new tab and says so to screen readers. */
export default function TextLink({
  href,
  children,
  lang,
  className,
}: {
  href: string;
  children: ReactNode;
  lang?: string;
  className?: string;
}) {
  const { t } = useLanguage();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group/link inline-flex min-h-11 items-center gap-1 text-[15.5px] font-medium", className)}
    >
      <span lang={lang} className="link">
        {children}
      </span>
      <ArrowUpRight
        size={16}
        strokeWidth={2}
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 ease-(--ease-settle) group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
      />
      <span className="sr-only"> {t.a11y.newTab}</span>
    </a>
  );
}
