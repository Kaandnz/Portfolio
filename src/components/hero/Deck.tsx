"use client";

import { useRef, type CSSProperties, type MouseEvent, type PointerEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem } from "@/data/portfolioData";
import { projectImages } from "@/data/projectImages";
import { cn } from "@/lib/utils";
import Text from "@/components/ui/Text";
import styles from "./Deck.module.css";

/** Pointer has to rest on a card this long before the deck moves. */
const HOVER_DELAY = 90;

export default function Deck({
  projects,
  labels,
  active,
  onActivate,
  onOpen,
}: {
  projects: ProjectItem[];
  labels: string[];
  active: number;
  onActivate: (index: number) => void;
  onOpen: (project: ProjectItem, trigger: HTMLElement) => void;
}) {
  const { t } = useLanguage();
  const hover = useRef<number | undefined>(undefined);
  /** Whether the card was already in full view when the press began. */
  const wasActive = useRef(false);

  const onEnter = (event: PointerEvent, index: number) => {
    if (event.pointerType !== "mouse") return;
    window.clearTimeout(hover.current);
    hover.current = window.setTimeout(() => onActivate(index), HOVER_DELAY);
  };

  const onClick = (event: MouseEvent<HTMLButtonElement>, index: number) => {
    window.clearTimeout(hover.current);
    // detail is 0 for Enter/Space: focus has already brought the card forward.
    if (event.detail === 0 || wasActive.current) onOpen(projects[index], event.currentTarget);
    else onActivate(index);
  };

  return (
    <div className={styles.frame}>
      <ul className={styles.deck} aria-label={t.hero.deckTitle}>
        {projects.map((project, index) => {
          const image = projectImages[project.id];
          return (
            <li
              key={project.id}
              className={cn("tint", styles.card)}
              data-case={project.id}
              data-active={index === active ? "" : undefined}
              style={
                {
                  "--hue": project.hue,
                  "--index": index,
                  "--after": index > active ? 1 : 0,
                } as CSSProperties
              }
            >
              <button
                type="button"
                aria-haspopup="dialog"
                className={styles.button}
                onPointerEnter={(event) => onEnter(event, index)}
                onPointerLeave={() => window.clearTimeout(hover.current)}
                onPointerDown={() => {
                  wasActive.current = index === active;
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) onActivate(index);
                }}
                onClick={(event) => onClick(event, index)}
              >
                <span className={styles.label}>
                  <Text>{labels[index]}</Text>
                </span>
                <span className={styles.hint}>
                  {t.projects.details}
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </span>
                {image && (
                  <span data-shot className={cn("shot", styles.shot)}>
                    {/* Static export with unoptimized images: a plain img with intrinsic size. */}
                    {/* The same picture carries its description further down the page. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt=""
                      loading="eager"
                      fetchPriority={index === 0 ? "high" : "auto"}
                    />
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
