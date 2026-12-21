"use client";

import { useEffect, useLayoutEffect, type CSSProperties, type MouseEvent, type ReactNode, type RefObject } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { type ProjectItem } from "@/data/portfolioData";
import { projectImages } from "@/data/projectImages";
import { useLanguage } from "@/context/LanguageContext";
import { pick } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import Text from "@/components/ui/Text";
import TextLink from "@/components/ui/TextLink";
import styles from "./ProjectModal.module.css";

const TITLE_ID = "case-study-title";

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-9">
      <h3 className="text-[20px] leading-[1.25] font-semibold tracking-[-0.01em]">{title}</h3>
      <div className="mt-2.5 text-[16.5px] leading-[1.65] text-ink-secondary">{children}</div>
    </section>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-3">
      <dt className="text-[14.5px] text-ink-muted">{label}</dt>
      <dd className="mt-0.5 text-[16px] leading-[1.5]">{children}</dd>
    </div>
  );
}

const barButton =
  "inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-2 text-[15.5px] font-medium text-ink-secondary transition-colors duration-(--duration-snap) hover:text-ink";

export default function ProjectModal({
  ref,
  project,
  index,
  total,
  onStep,
  onRequestClose,
  returnFocusTo,
}: {
  ref: RefObject<HTMLDialogElement | null>;
  project: ProjectItem | null;
  index: number;
  total: number;
  onStep: (delta: number) => void;
  onRequestClose: () => void;
  returnFocusTo: RefObject<HTMLElement | null>;
}) {
  const { language, t } = useLanguage();

  // Layout effect: lib/morph.ts takes its "after" snapshot right after this render.
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (project) dialog.scrollTop = 0;
    if (!project && dialog.open) dialog.close();
  }, [project, ref]);

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === "ArrowLeft") onStep(-1);
      if (event.key === "ArrowRight") onStep(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onStep]);

  const handleClosed = () => {
    // Closed by the browser itself (a second Esc press): bring the state in line.
    if (project) onRequestClose();
    const opener = returnFocusTo.current;
    if (opener && document.activeElement !== opener) opener.focus({ preventScroll: true });
  };

  const handleClick = (event: MouseEvent<HTMLDialogElement>) => {
    const dialog = event.currentTarget;
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (!inside) onRequestClose();
  };

  const image = project ? projectImages[project.id] : undefined;
  const portrait = image?.shape === "portrait";

  return (
    <dialog
      ref={ref}
      aria-labelledby={TITLE_ID}
      onCancel={(event) => {
        event.preventDefault();
        onRequestClose();
      }}
      onClose={handleClosed}
      onClick={handleClick}
      className={cn(styles.sheet, "bg-surface text-ink")}
    >
      {project && (
        <>
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-surface px-3 py-1.5 sm:px-8">
            <div className="flex items-center gap-1 sm:-ml-2 sm:gap-3">
              <button
                type="button"
                onClick={() => onStep(-1)}
                className={barButton}
                aria-label={t.projects.prevProject}
              >
                <ArrowLeft size={17} strokeWidth={2} aria-hidden="true" />
                <span className="hidden sm:inline">{t.projects.prevProject}</span>
              </button>
              <span className="text-[15px] text-ink-muted tabular-nums">
                {index + 1} / {total}
              </span>
              <button type="button" onClick={() => onStep(1)} className={barButton} aria-label={t.projects.nextProject}>
                <span className="hidden sm:inline">{t.projects.nextProject}</span>
                <ArrowRight size={17} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
            <button type="button" onClick={onRequestClose} className={cn(barButton, "sm:-mr-2")}>
              {t.a11y.close}
              <X size={18} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div
            className={cn("mat", image ? "px-5 pt-6 sm:px-14 sm:pt-12" : "flex min-h-48 items-end p-6 sm:p-9")}
            style={{ "--mat": project.mat } as CSSProperties}
          >
            {image ? (
              <div
                data-shot
                className={cn(
                  "mx-auto overflow-hidden shadow-[0_18px_44px_-14px_rgb(0_0_0/0.5)]",
                  portrait ? "w-[min(260px,70%)] rounded-t-[18px]" : "rounded-t-[7px]",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt[language]}
                  className="block h-auto w-full"
                />
              </div>
            ) : (
              <p className="max-w-[34ch] text-[19px] leading-[1.4] font-medium sm:text-[22px]">
                {t.projects.internalNote}
              </p>
            )}
          </div>

          <div className="px-5 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16">
            <h2 id={TITLE_ID} className="text-[clamp(30px,4vw,46px)] leading-[1.05] font-semibold tracking-[-0.025em]">
              {pick(project.title, language)}
            </h2>

            <div className="mt-5 grid gap-x-14 gap-y-10 min-[860px]:grid-cols-[minmax(0,1fr)_260px]">
              <div className="max-w-[66ch]">
                <p className="text-[19px] leading-[1.55]">
                  <Text>{project.caseStudy.overview[language]}</Text>
                </p>

                {(project.liveUrl || project.githubUrl) && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-6">
                    {project.liveUrl && (
                      <TextLink href={project.liveUrl}>{project.liveLabel?.[language] ?? t.projects.liveSite}</TextLink>
                    )}
                    {project.githubUrl && (
                      <TextLink href={project.githubUrl} lang="en">
                        {t.projects.source}
                      </TextLink>
                    )}
                  </div>
                )}

                <Part title={t.projects.challenge}>
                  <p>
                    <Text>{project.caseStudy.challenge[language]}</Text>
                  </p>
                </Part>
                <Part title={t.projects.solution}>
                  <p>
                    <Text>{project.caseStudy.solution[language]}</Text>
                  </p>
                </Part>
                <Part title={t.projects.features}>
                  <ul className="list-disc space-y-2 pl-5 marker:text-ink-muted">
                    {project.caseStudy.keyFeatures[language].map((feature) => (
                      <li key={feature}>
                        <Text>{feature}</Text>
                      </li>
                    ))}
                  </ul>
                </Part>
              </div>

              <dl className="self-start border-b border-line min-[860px]:mt-1.5">
                <Fact label={t.projects.year}>{project.year}</Fact>
                <Fact label={t.projects.kind}>
                  <Text>{project.category[language]}</Text>
                </Fact>
                {project.caseStudy.metrics.map((metric) => (
                  <Fact key={metric.label.en} label={metric.label[language]}>
                    {pick(metric.value, language)}
                  </Fact>
                ))}
                <Fact label={t.projects.technologies}>{project.technologies.join(", ")}</Fact>
              </dl>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
