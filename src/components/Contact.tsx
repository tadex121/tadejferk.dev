"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ContactForm from "./ContactForm";
import { SECTION_IDS, SOCIAL_LINKS } from "@/lib/site-links";
import { useLocale } from "@/lib/locale-context";

const CONTACT_FORM_ID = "contact-form";
const FIRST_FIELD_ID = "name";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className="h-5.5 w-5.5"
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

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
