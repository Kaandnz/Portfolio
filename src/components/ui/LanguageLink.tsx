"use client";

import type { MouseEvent, ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { LANGUAGE_STORAGE_KEY } from "@/lib/i18n";
import { saveScrollPosition } from "@/lib/scrollAnchor";

/**
 * A real link to the same page in the other language. Clicking it saves the
 * choice, so the pre-paint redirect on "/" respects it next time, and records
 * the reader's place so the other page opens there instead of at the top.
 * Pass `children` to render custom content; `className` styles the anchor.
 */
export default function LanguageLink({ className, children }: { className?: string; children?: ReactNode }) {
  const { otherLanguage, otherHref, t } = useLanguage();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, otherLanguage);
    } catch {
      // storage blocked: the link still works, the choice just isn't remembered
    }
    // A modified click opens a new tab, which starts at the top like any new page.
    if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      saveScrollPosition(otherLanguage);
    }
  };

  return (
    <a
      href={otherHref}
      hrefLang={otherLanguage}
      lang={otherLanguage}
      onClick={onClick}
      className={className}
    >
      {children ?? t.lang.switchTo}
    </a>
  );
}
