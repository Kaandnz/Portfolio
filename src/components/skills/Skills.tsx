"use client";

import { Fragment } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { experienceData, skillsGrouped, type LocalizedSkill } from "@/data/portfolioData";
import Text from "@/components/ui/Text";
import { pick } from "@/lib/i18n";

const [current] = experienceData;

/** Named in the current job's stack, on its own ("Angular") or as the start of a phrase ("SAP integration"). */
function usedToday(skill: LocalizedSkill): boolean {
  const name = pick(skill, "en");
  return current.technologies.some((tech) => name === tech || name.startsWith(`${tech} `));
}

export default function Skills() {
  const { language, t } = useLanguage();

  return (
    <section id="skills" className="page-shell pb-20 min-[900px]:pb-32" aria-labelledby="skills-title">
      <div className="section-split">
        <div>
          <h2 id="skills-title" className="section-title">
            {t.skills.title}
          </h2>
          <p className="section-lead">{t.skills.subtitle}</p>
        </div>

        <dl>
          {Object.entries(skillsGrouped).map(([key, group]) => (
            <div
              key={key}
              className="grid gap-x-8 gap-y-1 border-t border-line py-4 sm:grid-cols-[180px_minmax(0,1fr)]"
            >
              <dt className="text-[16.5px] leading-[1.6] font-semibold">{group.title[language]}</dt>
              <dd className="text-[16.5px] leading-[1.6] text-ink-muted">
                {group.skills.map((skill, i) => (
                  <Fragment key={pick(skill, "en")}>
                    {i > 0 && ", "}
                    <span className={usedToday(skill) ? "font-medium text-ink" : undefined}>
                      <Text>{pick(skill, language)}</Text>
                    </span>
                  </Fragment>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
