"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { personalInfo } from "@/data/portfolioData";
import { copyToClipboard, type CopyState } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

/**
 * Copies the email address. The label and the confirmation share one grid cell,
 * so the button keeps its width while they trade places; when the browser refuses
 * to copy, the address is shown as selectable text instead.
 */
export default function CopyEmail({ label, className }: { label: string; className?: string }) {
  const { t } = useLanguage();
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    window.clearTimeout(timer.current);
    const ok = await copyToClipboard(personalInfo.email);
    setState(ok ? "copied" : "failed");
    if (ok) timer.current = window.setTimeout(() => setState("idle"), 2400);
  };

  const copied = state === "copied";
  const swap = "col-start-1 row-start-1 inline-flex items-center gap-2 transition duration-300 ease-(--ease-settle)";

  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        className={cn(
          "inline-grid min-h-11 cursor-pointer items-center justify-items-start overflow-hidden rounded-full border border-current/30 px-5 text-[15.5px] font-medium transition-[border-color,scale] duration-(--duration-snap) hover:border-current/70 active:scale-[0.97]",
          className,
        )}
      >
        <span aria-hidden={copied} className={cn(swap, copied && "-translate-y-3 opacity-0")}>
          {label}
          <Copy size={15} strokeWidth={2} aria-hidden="true" />
        </span>
        <span aria-hidden={!copied} className={cn(swap, !copied && "translate-y-3 opacity-0")}>
          {t.contact.copied}
          <Check size={16} strokeWidth={2.4} aria-hidden="true" />
        </span>
      </button>
      <p role="status" className={state === "failed" ? "basis-full text-[15px]" : "sr-only"}>
        {copied && t.contact.copiedStatus}
        {state === "failed" && (
          <>
            {t.contact.copyFailed} <span className="font-semibold select-all">{personalInfo.email}</span>
          </>
        )}
      </p>
    </>
  );
}
