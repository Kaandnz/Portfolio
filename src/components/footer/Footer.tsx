"use client";

import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { personalInfo } from "@/data/portfolioData";

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="on-light">
      <div className="page-shell pb-8">
        <div className="flex flex-col justify-between gap-x-8 gap-y-2 border-t border-canvas/20 pt-5 text-[15.5px] text-canvas/75 sm:flex-row sm:items-center">
          <p>
            © {year} {personalInfo.name}. {t.footer.builtWith}
          </p>
          <a
            href="#main"
            className="group/link inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start font-medium text-canvas"
          >
            <span className="link">{t.footer.backToTop}</span>
            <ArrowUp
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className="transition-transform duration-300 ease-(--ease-settle) group-hover/link:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
