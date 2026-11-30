"use client";

import Image from "next/image";
import { useLocale } from "@/lib/locale-context";
import { PROJECT_LINKS } from "@/lib/site-links";
import { Stagger, StaggerItem } from "@/components/Stagger";
import type { ProductKind } from "@/lib/dictionaries";

const PRODUCT_LINKS: Record<ProductKind, string> = {
  futwizard: PROJECT_LINKS.futwizard,
  parcelRadar: PROJECT_LINKS.parcelRadar,
  denmotion: PROJECT_LINKS.denmotion,
  atlas: PROJECT_LINKS.saas,
};

const PRODUCT_ACCENTS: Record<ProductKind, string> = {
  futwizard: "bg-futwizard-green",
  parcelRadar: "bg-mint",
  denmotion: "bg-peach",
  atlas: "bg-lilac",
};

export default function HeroScene() {
  const { t } = useLocale();

  return (
    <div className="fade-up relative hidden min-h-[32.5rem] [animation-delay:0.36s] lg:block">
      <div className="relative flex h-full items-center">
        <div className="glass glass-dark w-full overflow-hidden rounded-3xl">
          <div className="flex items-center gap-5 border-b border-line p-5">
            <div className="relative h-48 w-40 shrink-0 overflow-hidden rounded-2xl border border-line-strong">
              <Image
                src="/tadej-ferk.webp"
                alt="Tadej Ferk"
                fill
                priority
                sizes="10rem"
                className="object-cover object-[50%_25%]"
              />
            </div>
            <div className="min-w-0">
              <p className="text-2xl font-semibold tracking-[-0.02em]">
                Tadej Ferk
              </p>
              <p className="mt-0.5 text-sm text-ink-dim">{t.hero.role}</p>
              <p className="mt-2.5 inline-flex items-center gap-2 text-xs text-ink-soft">
                <span className="relative inline-flex h-2 w-2">
                  <span className="status-ping absolute inset-0 rounded-full bg-status" />
                  <span className="relative h-2 w-2 rounded-full bg-status" />
                </span>
                {t.hero.badge}
              </p>
            </div>
          </div>
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <span className="font-mono text-xs text-ink-faint uppercase">
              {t.hero.liveTitle}
            </span>
            <span className="inline-flex items-center gap-2 text-xs text-status-soft">
              <span
                className="h-2 w-2 rounded-full bg-status"
                aria-hidden="true"
              />
              {t.hero.liveStatus}
            </span>
          </div>
          <Stagger as="ul" className="divide-y divide-line">
            {t.hero.products.map((product) => (
              <StaggerItem as="li" key={product.name}>
                <a
                  href={PRODUCT_LINKS[product.kind]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex cursor-pointer items-center gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.04]"
                >
                  <span
                    className={`h-9 w-1 shrink-0 rounded-full ${PRODUCT_ACCENTS[product.kind]}`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.9375rem] font-semibold">
                      {product.name}
                    </span>
                    <span className="block truncate font-mono text-xs text-ink-mute">
                      {product.domain}
                    </span>
                  </span>
                  <span className="shrink-0 text-right text-sm text-ink-soft">
                    {product.metric}
                  </span>
                  <span
                    className="shrink-0 text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </div>
  );
}
