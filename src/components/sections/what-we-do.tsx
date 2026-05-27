"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ServiceFeature {
  title: string;
  description: string;
}

interface ServiceItem {
  title: string;
  description: string;
  features: ServiceFeature[];
}

interface ServiceRowProps {
  service: ServiceItem;
  index: number;
  scopeLabel: string;
}

function getNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function ServiceRow({ service, index, scopeLabel }: ServiceRowProps) {
  const primaryFeatures = service.features.slice(0, 4);

  return (
    <article
      data-testid="what-we-do-service"
      className="group grid gap-6 border-t border-[#F5F3F4]/[0.14] py-7 text-[#F5F3F4] transition-colors duration-300 first:border-t md:grid-cols-[4rem_minmax(0,1.05fr)_minmax(280px,0.72fr)] md:gap-8 md:py-8 lg:grid-cols-[5rem_minmax(0,1fr)_minmax(320px,0.66fr)] lg:gap-12"
    >
      <div className="flex items-start gap-4 pt-1 md:block">
        <span className="font-sans text-[11px] font-semibold leading-none tracking-[0.28em] text-[#FF1F2D]">
          {getNumber(index)}
        </span>
        <span
          aria-hidden="true"
          className="mt-1 h-px flex-1 bg-[#FF1F2D]/45 md:mt-6 md:block md:w-7 md:transition-[width,background-color] md:duration-500 md:ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:w-12 md:group-hover:bg-[#FF1F2D]"
        />
      </div>

      <div>
        <h3 className="max-w-[760px] font-title text-[clamp(2rem,3.7vw,4.35rem)] font-medium leading-[0.92] tracking-[-0.035em] text-[#F5F3F4]">
          {service.title}
        </h3>
        <p className="mt-4 max-w-[660px] font-sans text-[15px] leading-7 text-[#F5F3F4]/65 md:text-base">
          {service.description}
        </p>
      </div>

      <div className="md:pt-1">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F5F3F4]/35">
          {scopeLabel}
        </p>
        <ul className="mt-4 grid gap-0.5">
          {primaryFeatures.map((feature) => (
            <li
              key={feature.title}
              className="border-t border-[#F5F3F4]/10 py-2.5 first:border-t-0"
            >
              <span className="font-sans text-sm font-medium leading-6 text-[#F5F3F4]/80">
                {feature.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function CapabilityStrip({ markers }: { markers: string[] }) {
  return (
    <div className="mt-10 border-y border-[#F5F3F4]/[0.14] py-4 md:mt-12">
      <div className="flex flex-wrap gap-x-7 gap-y-3">
        {markers.map((marker, index) => (
          <span
            key={marker}
            className="inline-flex items-center gap-3 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5F3F4]/50"
          >
            <span className="text-[#FF1F2D]">{getNumber(index)}</span>
            {marker}
          </span>
        ))}
      </div>
    </div>
  );
}

export function WhatWeDo() {
  const t = useTranslations("home.whatWeDo");
  const locale = useLocale();
  const services = t.raw("services") as ServiceItem[];
  const markers = t.raw("markers") as string[];

  return (
    <section
      id="what-we-do-section"
      className="relative scroll-mt-24 overflow-hidden px-5 py-20 text-[#F5F3F4] sm:px-8 md:scroll-mt-28 md:py-28 lg:px-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-8 right-[-18%] w-[54vw] rounded-full bg-[#FF1F2D]/[0.16] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#F5F3F4]/[0.14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#F5F3F4]/[0.1]"
      />

      <div className="mx-auto max-w-[1440px]">
        <header className="grid gap-8 lg:grid-cols-[minmax(0,0.98fr)_minmax(340px,0.44fr)] lg:gap-16">
          <div>
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.34em] text-[#FF1F2D]">
              {t("eyebrow")}
            </p>

            <h2
              aria-label={`${t("headline")} ${t("headlineAccent")}`}
              className="mt-6 max-w-[920px] font-title text-[clamp(3rem,7vw,7.25rem)] font-medium leading-[0.88] tracking-[-0.04em] text-[#F5F3F4]"
            >
              <span className="block">{t("headline")}</span>
              <span className="block text-[#FF1F2D]">
                {t("headlineAccent")}
              </span>
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:pb-3">
            <p className="max-w-[520px] font-sans text-base leading-7 text-[#F5F3F4]/65 sm:text-lg">
              {t("subtitle")}
            </p>

            <Link
              href={`/${locale}/contacto`}
              className="group mt-8 inline-flex w-fit min-h-12 items-center gap-3 border-b border-[#FF1F2D]/60 pb-2 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF1F2D] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#FF1F2D] hover:text-[#F5F3F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1F2D]/70 focus-visible:ring-offset-4 focus-visible:ring-offset-[#0B090A]"
            >
              {t("cta")}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </header>

        <CapabilityStrip markers={markers} />

        <div className="mt-10">
          {services.map((service, index) => (
            <ServiceRow
              key={service.title}
              service={service}
              index={index}
              scopeLabel={t("scopeLabel")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
