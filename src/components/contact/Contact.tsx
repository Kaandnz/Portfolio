"use client";

import { useLanguage } from "@/context/LanguageContext";
import { personalInfo } from "@/data/portfolioData";
import { displayUrl } from "@/lib/clipboard";
import { mailtoHref, whatsappHref } from "@/lib/contact";
import CopyEmail from "@/components/ui/CopyEmail";
import Text from "@/components/ui/Text";
import TextLink from "@/components/ui/TextLink";

/** The page's last word is the address itself, set as large as it fits, on a slightly raised ground. */
export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="bg-surface scroll-mt-0!" aria-labelledby="contact-title">
      <div className="page-shell pt-20 pb-16 min-[900px]:pt-32 min-[900px]:pb-24">
        <h2 id="contact-title" className="section-title">
          {t.contact.heading}
        </h2>
        <p className="mt-4 max-w-[54ch] text-[18px] leading-[1.55] text-ink-secondary">
          <Text>{t.contact.subtitle}</Text>
        </p>

        <p className="mt-10 min-[900px]:mt-14">
          <a
            href={mailtoHref}
            className="link inline-block text-[clamp(25px,8.8vw,118px)] leading-[1.12] font-semibold tracking-[-0.035em] [--line:0.05em]"
          >
            <span className="sr-only">{t.contact.emailMe}: </span>
            {personalInfo.email}
          </a>
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <CopyEmail label={t.contact.copyEmail} />
          <TextLink href={whatsappHref(t.contact.whatsappGreeting)} lang="en" className="text-[17px]">
            {t.contact.whatsappLabel}
          </TextLink>
          <TextLink href={personalInfo.linkedin} className="text-[17px]">
            {displayUrl(personalInfo.linkedin)}
          </TextLink>
          <TextLink href={personalInfo.github} className="text-[17px]">
            {displayUrl(personalInfo.github)}
          </TextLink>
        </div>
      </div>
    </section>
  );
}
