"use client";

import { forwardRef, type CSSProperties } from "react";
import { motion } from "motion/react";
import { type ProjectItem } from "@/data/portfolioData";
import { projectImages } from "@/data/projectImages";
import { useLanguage } from "@/context/LanguageContext";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import Text from "@/components/ui/Text";
import TextLink from "@/components/ui/TextLink";

type OnOpen = (project: ProjectItem, trigger: HTMLElement) => void;

/** The screenshot in its mat: landscape screens tuck into the corner, phone screens stand in the middle. */
function Mat({ project, className }: { project: ProjectItem; className?: string }) {
  const { language, t } = useLanguage();
  const image = projectImages[project.id];
  const tint = { "--hue": project.hue } as CSSProperties;

  if (!image) {
    return (
      <div className="tint mat flex min-h-44 items-end p-6 sm:p-9" style={tint}>
        <p className="max-w-[34ch] text-[19px] leading-[1.4] font-medium sm:text-[22px]">{t.projects.internalNote}</p>
      </div>
    );
  }

  return (
    <div className={cn("tint mat mat-rise", className)} style={tint}>
      <div data-shot className={cn("shot shot-lift", image.shape === "portrait" ? "shot-phone" : "shot-corner")}>
        {/* Static export with unoptimized images: a plain img with intrinsic size. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={image.alt[language]}
          loading="eager"
          fetchPriority="low"
          decoding="async"
        />
      </div>
    </div>
  );
}

/** Details button and outside links. The button stretches over the whole entry, so the picture is clickable too. */
function Actions({ project, titleId, onOpen }: { project: ProjectItem; titleId: string; onOpen: OnOpen }) {
  const { language, t } = useLanguage();
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-6">
      <button
        type="button"
        id={`${project.id}-open`}
        aria-haspopup="dialog"
        aria-labelledby={`${titleId} ${project.id}-open`}
        onClick={(event) => onOpen(project, event.currentTarget)}
        className="min-h-11 cursor-pointer text-[15.5px] font-medium after:absolute after:inset-0"
      >
        <span className="link">{t.projects.details}</span>
      </button>
      {project.liveUrl && (
        <TextLink href={project.liveUrl} className="relative z-10">
          {project.liveLabel?.[language] ?? t.projects.liveSite}
        </TextLink>
      )}
      {project.githubUrl && (
        <TextLink href={project.githubUrl} lang="en" className="relative z-10">
          {t.projects.source}
        </TextLink>
      )}
    </div>
  );
}

/** One of the Düzey systems, with the full description on the page. */
export function WorkEntry({ project, onOpen }: { project: ProjectItem; onOpen: OnOpen }) {
  const { language } = useLanguage();
  const titleId = `${project.id}-title`;

  return (
    // The id lets a language switch find this entry again on the other page.
    <article id={project.id} data-case={project.id} aria-labelledby={titleId} className="case relative">
      <Mat project={project} className="aspect-[1.6] sm:aspect-[1.87]" />
      <h3 id={titleId} className="mt-6 text-[clamp(23px,2.3vw,29px)] leading-[1.15] font-semibold tracking-[-0.02em]">
        {pick(project.title, language)}
      </h3>
      <p className="mt-3 max-w-[64ch] text-[17px] leading-[1.6] text-ink-secondary">
        <Text>{project.description[language]}</Text>
      </p>
      <p className="mt-3 max-w-[64ch] text-[15.5px] leading-[1.55] text-ink-muted">{project.technologies.join(", ")}</p>
      <Actions project={project} titleId={titleId} onOpen={onOpen} />
    </article>
  );
}

/**
 * Column spans on the 12-column grid (6 from sm). They follow the shape of each
 * picture and add up to full rows in every filter: 7+5, 12, 5+7 for the web products,
 * 4+8, 4+4+4 for the mobile and desktop ones.
 */
const tileLayout: Record<string, { span: string; mat: string }> = {
  squadvoice: { span: "sm:col-span-6 lg:col-span-7", mat: "lg:h-[400px]" },
  dailyrota: { span: "sm:col-span-6 lg:col-span-5", mat: "lg:h-[400px]" },
  "istanbul-ulasim": { span: "sm:col-span-6 lg:col-span-12", mat: "sm:h-[380px] lg:h-[560px]" },
  "sql-game": { span: "sm:col-span-3 lg:col-span-5", mat: "lg:h-[380px]" },
  elementa: { span: "sm:col-span-3 lg:col-span-7", mat: "lg:h-[380px]" },
  "dnz-market": { span: "sm:col-span-3 lg:col-span-4", mat: "lg:h-[430px]" },
  "koi-theme": { span: "sm:col-span-3 lg:col-span-8", mat: "lg:h-[430px]" },
  nodoomscroll: { span: "sm:col-span-3 lg:col-span-4", mat: "" },
  "gecis-notlari": { span: "sm:col-span-3 lg:col-span-4", mat: "" },
  "sql-formatter": { span: "sm:col-span-6 lg:col-span-4", mat: "" },
};

/** One of Kağan's own products. */
export const ProductTile = forwardRef<HTMLElement, { project: ProjectItem; onOpen: OnOpen }>(function ProductTile(
  { project, onOpen },
  ref,
) {
  const { language } = useLanguage();
  const titleId = `${project.id}-title`;
  const layout = tileLayout[project.id];

  return (
    <motion.article
      ref={ref}
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.16 } }}
      transition={{ layout: { type: "spring", bounce: 0, duration: 0.55 }, opacity: { duration: 0.3, delay: 0.1 } }}
      // The id lets a language switch find this tile again even when the other page shows a different filter.
      id={project.id}
      data-case={project.id}
      aria-labelledby={titleId}
      className={cn("case relative min-w-0", layout?.span)}
    >
      <Mat project={project} className={cn("h-[270px] sm:h-[300px]", layout?.mat)} />
      <h3 id={titleId} className="mt-5 text-[22px] leading-[1.2] font-semibold tracking-[-0.015em]">
        {pick(project.title, language)}
      </h3>
      <p className="mt-1.5 max-w-[58ch] text-[16.5px] leading-[1.5] text-ink-secondary">
        <Text>{project.tagline[language]}</Text>
      </p>
      <Actions project={project} titleId={titleId} onOpen={onOpen} />
    </motion.article>
  );
});
