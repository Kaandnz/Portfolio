"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { personalInfo } from "@/data/portfolioData";
import LanguageLink from "@/components/ui/LanguageLink";
import { useCurrentSection } from "./useCurrentSection";

const sectionIds = ["work", "own", "experience", "skills"] as const;

/** Section links with a line under the section being read; it slides along as the page scrolls. */
function SectionLinks({ current, lineId, className }: { current: string | null; lineId: string; className: string }) {
  const { t } = useLanguage();
  return (
    <ul className={className}>
      {sectionIds.map((id) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={current === id ? "true" : undefined}
            className={`relative inline-flex min-h-11 items-center font-medium transition-colors duration-300 hover:text-ink ${
              current === id ? "text-ink" : "text-ink-secondary"
            }`}
          >
            {t.nav[id]}
            {current === id && (
              <motion.span
                layoutId={lineId}
                aria-hidden="true"
                transition={{ type: "spring", bounce: 0, duration: 0.5 }}
                className="absolute inset-x-0 bottom-2 h-[2px] bg-ink"
              />
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const { language, t } = useLanguage();
  const current = useCurrentSection(sectionIds);

  return (
    <header className="sticky top-0 z-40 bg-canvas">
      <a
        href="#main"
        className="sr-only-focusable absolute top-2 left-4 z-50 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[15px] font-medium text-canvas"
      >
        {t.a11y.skipToContent}
      </a>

      <div className="page-shell flex h-15 items-center justify-between gap-6">
        <a href="#main" className="flex min-w-0 items-baseline gap-2.5 text-[17px]">
          <span className="font-semibold whitespace-nowrap">{personalInfo.name}</span>
          <span className="hidden truncate text-[15.5px] text-ink-muted sm:inline">{t.role}</span>
        </a>

        <nav aria-label={t.a11y.sections} className="hidden min-[960px]:block">
          <SectionLinks current={current} lineId="nav-line" className="flex items-center gap-7 text-[15.5px]" />
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <div className="flex items-center gap-1 text-[15px] font-medium">
            {(["tr", "en"] as const).map((code) =>
              code === language ? (
                <span key={code} aria-current="true" className="px-1.5 text-ink">
                  {t.lang.code}
                  <span className="sr-only"> ({t.lang.name})</span>
                </span>
              ) : (
                <LanguageLink
                  key={code}
                  className="inline-flex min-h-11 items-center px-1.5 text-ink-muted transition-colors duration-(--duration-snap) hover:text-ink"
                >
                  {t.lang.switchToCode}
                  <span className="sr-only"> ({t.lang.switchTo})</span>
                </LanguageLink>
              ),
            )}
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-10 items-center rounded-full bg-ink px-4.5 text-[15px] font-semibold text-canvas transition-[background-color,scale] duration-(--duration-snap) hover:bg-white active:scale-[0.97]"
          >
            {t.nav.contact}
          </a>
        </div>
      </div>

      <nav aria-label={t.a11y.sections} className="border-t border-line min-[960px]:hidden">
        <SectionLinks
          current={current}
          lineId="nav-line-small"
          className="page-shell flex items-center gap-3 overflow-x-auto text-[14px] whitespace-nowrap [scrollbar-width:none] min-[360px]:gap-4 min-[360px]:text-[15.5px] min-[390px]:gap-5"
        />
      </nav>
    </header>
  );
}
