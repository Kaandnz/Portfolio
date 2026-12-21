"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { pick } from "@/lib/i18n";
import Text from "@/components/ui/Text";
import { educationData, experienceData } from "@/data/portfolioData";

function Entry({
  title,
  place,
  aside,
  children,
}: {
  title: string;
  place: string;
  aside: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="border-t border-line pt-6 pb-12 last:pb-0">
      <div className="flex flex-col justify-between gap-x-8 gap-y-1 sm:flex-row sm:items-baseline">
        <h3 className="text-[clamp(21px,2vw,25px)] leading-[1.2] font-semibold tracking-[-0.015em]">{title}</h3>
        <p className="shrink-0 text-[16px] text-ink-secondary tabular-nums">{aside}</p>
      </div>
      <p className="mt-1 text-[16.5px] text-ink-secondary">{place}</p>
      {children}
    </li>
  );
}

export default function Experience() {
  const { language, t } = useLanguage();

  return (
    <section id="experience" className="page-shell pb-20 min-[900px]:pb-32" aria-labelledby="experience-title">
      <div className="section-split">
        <div>
          <h2 id="experience-title" className="section-title">
            {t.experience.title}
          </h2>
          <p className="section-lead">
            <Text>{t.experience.subtitle}</Text>
          </p>
        </div>

        <ol>
          {experienceData.map((job) => (
            <Entry
              key={job.id}
              title={job.role[language]}
              place={`${pick(job.company, language)}, ${job.location[language].split(",")[0]}`}
              aside={job.period[language]}
            >
              <ul className="mt-4 max-w-[68ch] list-disc space-y-2.5 pl-5 text-[16.5px] leading-[1.6] text-ink-secondary marker:text-ink-muted">
                {job.achievements[language].map((item) => (
                  <li key={item}>
                    <Text>{item}</Text>
                  </li>
                ))}
              </ul>
              <p className="mt-4 max-w-[68ch] text-[15.5px] leading-[1.55] text-ink-muted">
                {job.technologies.join(", ")}
              </p>
            </Entry>
          ))}

          <Entry
            title={educationData.degree[language]}
            place={educationData.school[language]}
            aside={`${t.experience.gpa} ${educationData.gpa}`}
          >
            <p className="mt-4 max-w-[68ch] text-[16.5px] leading-[1.6] text-ink-secondary">
              {educationData.details[language]}
            </p>
          </Entry>
        </ol>
      </div>
    </section>
  );
}
