"use client";

import { useState, type CSSProperties } from "react";
import { Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { personalInfo, projectsData, type ProjectItem } from "@/data/portfolioData";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import CopyEmail from "@/components/ui/CopyEmail";
import TextLink from "@/components/ui/TextLink";
import Deck from "./Deck";

// The order of the bracketed words in t.hero.sentence: B2B leads the Düzey pair, SquadVoice stays ahead of Rota.
const showcase = ["duzey-sfa-b2b", "duzey-route-opt", "squadvoice", "dailyrota"].map((id) =>
  projectsData.find((project) => project.id === id)!,
);

/**
 * One sentence that says who Kağan is and what he builds. The four products named
 * in it are marked in their own colour and bring the matching card of the deck forward.
 */
export default function Hero({
  onOpenProject,
}: {
  onOpenProject: (project: ProjectItem, trigger: HTMLElement) => void;
}) {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);

  // "text [word] text [word]": odd pieces are the words.
  const pieces = t.hero.sentence.split(/\[|\]/);

  return (
    <section aria-labelledby="hero-heading" className="page-shell pt-9 pb-16 sm:pt-14 min-[900px]:pb-24">
      <h1
        id="hero-heading"
        className="max-w-[26em] text-[clamp(31px,4.1vw,54px)] leading-[1.16] font-medium tracking-[-0.025em] text-pretty"
      >
        {pieces.map((piece, i) => {
          if (i % 2 === 0) return piece;
          const index = (i - 1) / 2;
          return (
            <button
              key={piece}
              type="button"
              aria-haspopup="dialog"
              data-active={index === active ? "" : undefined}
              style={{ "--hue": showcase[index].hue } as CSSProperties}
              className="tint hero-word"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setActive(index);
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setActive(index);
              }}
              onClick={(event) => {
                setActive(index);
                onOpenProject(showcase[index], event.currentTarget);
              }}
            >
              {piece}
            </button>
          );
        })}
      </h1>

      <div className="mt-6 flex flex-col gap-x-16 gap-y-6 min-[900px]:mt-8 min-[1120px]:flex-row min-[1120px]:items-end min-[1120px]:justify-between">
        <p className="max-w-[54ch] text-[17px] leading-[1.55] text-ink-secondary">{t.hero.subtitle}</p>

        <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={mailtoHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15.5px] font-semibold text-canvas transition-[background-color,scale] duration-(--duration-snap) hover:bg-white active:scale-[0.97]"
            >
              <Mail size={17} strokeWidth={2} aria-hidden="true" />
              {t.contact.emailMe}
            </a>
            <CopyEmail label={t.contact.copyEmail} />
          </div>
          <TextLink href={whatsappHref(t.contact.whatsappGreeting)} lang="en">
            {t.contact.whatsappLabel}
          </TextLink>
          <TextLink href={personalInfo.linkedin} lang="en">
            {t.contact.linkedinLabel}
          </TextLink>
          <TextLink href={personalInfo.github} lang="en">
            {t.contact.githubLabel}
          </TextLink>
        </div>
      </div>

      <div className="mt-9 min-[900px]:mt-11">
        <Deck
          projects={showcase}
          labels={t.hero.deckLabels}
          active={active}
          onActivate={setActive}
          onOpen={onOpenProject}
        />
      </div>
    </section>
  );
}
