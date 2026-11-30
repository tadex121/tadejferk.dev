"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ContactForm from "./ContactForm";
import { SECTION_IDS, SOCIAL_LINKS } from "@/lib/site-links";
import { useLocale } from "@/lib/locale-context";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";

const CONTACT_FORM_ID = "contact-form";
const FIRST_FIELD_ID = "name";

export default function Contact() {
  const { t } = useLocale();
  const [formOpen, setFormOpen] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  // The form stays mounted while collapsed, so typed text and the send result survive closing.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    form.inert = !formOpen;
    if (formOpen)
      document.getElementById(FIRST_FIELD_ID)?.focus({ preventScroll: true });
  }, [formOpen]);

  return (
    <>
      <section id={SECTION_IDS.contact} className="pt-20 pb-20 lg:pt-35">
        <div className="glass relative overflow-hidden rounded-[2.25rem] px-6 py-22 text-center sm:px-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-full left-1/2 h-125 w-225 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-accent to-accent-2 opacity-45 blur-[7.5rem]"
          />
          <div className="relative">
            <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              {t.contact.title}
              <br />
              <span className="text-lilac-soft">{t.contact.emphasis}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-120 text-lg leading-relaxed text-tag">
              {t.contact.subtitle}
            </p>

            <ol className="mx-auto mt-8 flex max-w-2xl flex-col items-center justify-center gap-2 text-sm text-ink-soft sm:flex-row sm:gap-6">
              {t.contact.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-center gap-2.5 whitespace-nowrap"
                >
                  <span className="font-mono text-xs text-lilac">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setFormOpen((open) => !open)}
                aria-expanded={formOpen}
                aria-controls={CONTACT_FORM_ID}
                className={`inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 text-base font-semibold sm:w-auto ${
                  formOpen
                    ? "glass btn-glass text-ink"
                    : "btn-primary bg-button text-button-ink"
                }`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {formOpen ? (
                    <path d="M6 6l12 12M18 6 6 18" />
                  ) : (
                    <>
                      <rect x="3" y="5" width="18" height="14" rx="2.5" />
                      <path d="m4 7 8 6 8-6" />
                    </>
                  )}
                </svg>
                {formOpen ? t.contact.close : t.contact.cta}
              </button>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="glass btn-glass inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:text-white"
              >
                <GitHubIcon />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="glass btn-glass inline-flex h-14 w-14 cursor-pointer items-center justify-center rounded-full text-ink-soft transition-colors hover:text-white"
              >
                <LinkedInIcon />
              </a>
            </div>

            <motion.div
              ref={formRef}
              id={CONTACT_FORM_ID}
              initial={false}
              animate={
                formOpen
                  ? { height: "auto", opacity: 1 }
                  : { height: 0, opacity: 0 }
              }
              transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
              className="overflow-hidden"
            >
              <ContactForm />
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="flex flex-wrap justify-between gap-4 border-t border-line pt-7 pb-10 text-[0.8125rem] text-ink-mute">
        <span>
          © {new Date().getFullYear()} {t.contact.footerLeft}
        </span>
      </footer>
    </>
  );
}
