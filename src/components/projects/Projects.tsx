"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projectsData, type ProjectItem } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";
import { isOnScreen, morph } from "@/lib/morph";
import Text from "@/components/ui/Text";
import Hero from "@/components/hero/Hero";
import { ProductTile, WorkEntry } from "./ProjectCard";
import ProjectModal from "./ProjectModal";

type OwnFilter = "all" | "web" | "native";

const isWork = (p: ProjectItem) => p.id.startsWith("duzey-");
// B2B & e-commerce leads, the fleet & route platform comes second, the discount approval portal third.
const work = [
  projectsData.find((p) => p.id === "duzey-sfa-b2b")!,
  projectsData.find((p) => p.id === "duzey-route-opt")!,
  projectsData.find((p) => p.id === "duzey-iskonto-talep")!,
];
const own = projectsData.filter((p) => !isWork(p));
const modalOrder = [...work, ...own];

const webIds = new Set(["squadvoice", "dailyrota", "istanbul-ulasim", "sql-game", "elementa"]);
const ownBy: Record<OwnFilter, ProjectItem[]> = {
  all: own,
  web: own.filter((p) => webIds.has(p.id)),
  native: own.filter((p) => !webIds.has(p.id)),
};

const pictureIn = (container: Element | null | undefined) =>
  container?.querySelector<HTMLElement>("[data-shot]") ?? null;

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<OwnFilter>("all");
  const [open, setOpen] = useState<ProjectItem | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  /** The picture that left its mat for the dialog, and the project it shows. */
  const away = useRef<{ picture: HTMLElement; id: string } | null>(null);

  const putBack = () => {
    away.current?.picture.removeAttribute("data-out");
    away.current = null;
  };

  const openCase = (project: ProjectItem, trigger: HTMLElement) => {
    opener.current = trigger;
    // A word in the opening sentence has no picture of its own: use the card it brought forward.
    const picture = pictureIn(
      trigger.closest("[data-case]") ?? document.querySelector(`[data-case="${project.id}"][data-active]`),
    );
    const from = isOnScreen(picture) ? picture : null;
    morph({
      from,
      update: () => {
        setOpen(project);
        if (from) {
          from.setAttribute("data-out", "");
          away.current = { picture: from, id: project.id };
        }
      },
      to: () => pictureIn(dialog.current),
    });
  };

  const closeCase = useCallback(() => {
    if (!open) return;
    const shown = pictureIn(dialog.current);
    const home = away.current?.id === open.id ? away.current.picture : null;
    const landing = home ?? pictureIn(document.querySelector(`article[data-case="${open.id}"]`));
    const returns = isOnScreen(shown, dialog.current) && isOnScreen(landing);
    morph({
      from: returns ? shown : null,
      update: () => {
        putBack();
        setOpen(null);
      },
      to: () => (returns ? landing : null),
    });
  }, [open]);

  const openIndex = open ? modalOrder.indexOf(open) : -1;

  const stepCase = useCallback(
    (delta: number) => {
      if (openIndex < 0) return;
      const next = modalOrder[(openIndex + delta + modalOrder.length) % modalOrder.length];
      const shown = pictureIn(dialog.current);
      morph({
        from: isOnScreen(shown, dialog.current) ? shown : null,
        update: () => {
          putBack();
          setOpen(next);
        },
        to: () => pictureIn(dialog.current),
      });
    },
    [openIndex],
  );

  const filters: { id: OwnFilter; label: string }[] = [
    { id: "all", label: t.projects.filterAll },
    { id: "web", label: t.projects.filterWeb },
    { id: "native", label: t.projects.filterNative },
  ];

  return (
    <>
      <Hero onOpenProject={openCase} />

      <section id="work" className="page-shell pt-10 pb-20 min-[900px]:pb-32" aria-labelledby="work-title">
        <div className="section-split">
          <div>
            <h2 id="work-title" className="section-title">
              {t.projects.workTitle}
            </h2>
            <p className="section-lead">
              <Text>{t.projects.workSubtitle}</Text>
            </p>
          </div>
          <div className="space-y-16 min-[900px]:space-y-24">
            {work.map((project) => (
              <WorkEntry key={project.id} project={project} onOpen={openCase} />
            ))}
          </div>
        </div>
      </section>

      <section id="own" className="page-shell pb-20 min-[900px]:pb-32" aria-labelledby="own-title">
        <div className="flex flex-col gap-x-12 gap-y-7 min-[900px]:flex-row min-[900px]:items-end min-[900px]:justify-between">
          <div>
            <h2 id="own-title" className="section-title">
              {t.projects.ownTitle}
            </h2>
            <p className="section-lead max-w-[62ch]!">
              <Text>{t.projects.ownSubtitle}</Text>
            </p>
          </div>

          <div role="group" aria-label={t.projects.filterLabel} className="-mx-1 flex shrink-0 flex-wrap gap-x-6">
            {filters.map((item) => {
              const selected = item.id === filter;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(item.id)}
                  className={`relative min-h-11 cursor-pointer px-1 text-[16px] font-medium transition-colors duration-(--duration-snap) ${
                    selected ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label} <span className="tabular-nums">{ownBy[item.id].length}</span>
                  {selected && (
                    <motion.span
                      layoutId="own-filter"
                      aria-hidden="true"
                      transition={{ type: "spring", bounce: 0, duration: 0.45 }}
                      className="absolute inset-x-1 bottom-1.5 h-[2px] bg-ink"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative mt-10 grid gap-x-5 gap-y-12 sm:grid-cols-6 lg:grid-cols-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {ownBy[filter].map((project) => (
              <ProductTile key={project.id} project={project} onOpen={openCase} />
            ))}
          </AnimatePresence>
        </div>
      </section>

      <ProjectModal
        ref={dialog}
        project={open}
        index={openIndex}
        total={modalOrder.length}
        onStep={stepCase}
        onRequestClose={closeCase}
        returnFocusTo={opener}
      />
    </>
  );
}
