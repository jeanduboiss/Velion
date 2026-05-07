"use client"

import type { ReactNode } from "react"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

interface ServiceFeature {
    title: string
    description: string
}

interface ServiceItem {
    title: string
    description: string
    features: ServiceFeature[]
}

interface ServicePanelProps {
    service: ServiceItem
    index: number
    scopeLabel: string
    modulesLabel: string
}

function getNumber(index: number) {
    return String(index + 1).padStart(2, "0")
}

function getCount(value: number) {
    return String(value).padStart(2, "0")
}

function SplitLine({
    children,
    className = "",
}: {
    children: ReactNode
    className?: string
}) {
    return (
        <span className={`block overflow-hidden ${className}`}>
            <span className="block">{children}</span>
        </span>
    )
}

function ServicePanel({ service, index, scopeLabel, modulesLabel }: ServicePanelProps) {
    return (
        <article
            data-testid="what-we-do-service"
            className="group relative border-t border-[#f7f2ec]/14 py-10 text-[#f7f2ec] first:border-t-0 first:pt-0 last:pb-0 md:py-12 lg:grid lg:grid-cols-[8.5rem_minmax(0,1fr)] lg:gap-10"
        >
            <div className="mb-6 flex items-center justify-between gap-4 lg:mb-0 lg:block">
                <SplitLine className="w-fit">
                    <span className="font-sans text-[12px] font-medium uppercase tracking-[0.34em] text-[#ff8a3d]">
                        ( {getNumber(index)} )
                    </span>
                </SplitLine>

                <span className="rounded-full border border-[#ff5500]/25 bg-[#ff5500]/10 px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-[#ff8a3d] lg:mt-7 lg:inline-block">
                    {modulesLabel}
                </span>
            </div>

            <div>
                <div className="grid gap-6 xl:grid-cols-[minmax(0,0.92fr)_minmax(260px,0.58fr)] xl:gap-10">
                    <div>
                        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#f7f2ec]/38">
                            {scopeLabel}
                        </p>
                        <h3 className="mt-3 max-w-[700px] font-title text-4xl font-medium leading-[0.96] text-[#f7f2ec] sm:text-5xl lg:text-6xl">
                            {service.title}
                        </h3>
                        <p className="mt-5 max-w-[620px] font-sans text-[15px] leading-7 text-[#f7f2ec]/58 sm:text-base">
                            {service.description}
                        </p>
                    </div>

                    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
                        {service.features.map((feature, featureIndex) => (
                            <li
                                key={feature.title}
                                className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-t border-[#f7f2ec]/10 pt-3"
                            >
                                <span className="font-sans text-[11px] leading-6 tracking-[0.22em] text-[#ff8a3d]">
                                    {getNumber(featureIndex)}
                                </span>
                                <span className="font-sans text-sm font-medium leading-6 text-[#f7f2ec]/82">
                                    {feature.title}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    )
}

function DeliveryMap({ markers }: { markers: string[] }) {
    return (
        <div className="mt-8">
            <div className="relative grid gap-3 sm:grid-cols-5">
                {markers.map((marker, index) => (
                    <div key={marker} className="relative flex items-center gap-3 sm:block">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[#ff5500]/40 bg-[#ff5500]/14 font-sans text-[10px] font-medium text-[#ff8a3d]">
                            {getNumber(index)}
                        </span>
                        <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#f7f2ec]/58 sm:mt-3 sm:block">
                            {marker}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    )
}

export function WhatWeDo() {
    const t = useTranslations("home.whatWeDo")
    const locale = useLocale()
    const services = t.raw("services") as ServiceItem[]
    const markers = t.raw("markers") as string[]

    return (
        <section
            id="what-we-do-section"
            className="relative scroll-mt-28 overflow-visible bg-transparent px-4 py-24 text-[#f7f2ec] sm:px-6 md:py-32 lg:px-10"
        >
            <div className="relative mx-auto max-w-[1440px]">
                <div className="relative overflow-hidden rounded-[2rem] border border-[#f7f2ec]/12 bg-[#090807]/46 shadow-[0_24px_90px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-45"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(247,242,236,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(247,242,236,0.045) 1px, transparent 1px)",
                            backgroundSize: "68px 68px",
                        }}
                    />
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff8a3d]/70 to-transparent" />

                    <div className="relative grid gap-14 p-6 sm:p-8 md:p-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12 lg:p-12 xl:p-14">
                        <div className="lg:sticky lg:top-28 lg:self-start">
                            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-[#ff5500]">
                                {t("eyebrow")}
                            </p>

                            <h2
                                aria-label={`${t("headline")} ${t("headlineAccent")}`}
                                className="mt-7 max-w-[760px] font-title text-5xl font-medium leading-[0.92] text-[#f7f2ec] sm:text-6xl xl:text-7xl"
                            >
                                <span className="block">{t("headline")}</span>
                                <span className="block text-[#ff8a3d]">
                                    {t("headlineAccent")}
                                </span>
                            </h2>

                            <p className="mt-6 max-w-[540px] font-sans text-base leading-7 text-[#f7f2ec]/62 sm:text-lg">
                                {t("subtitle")}
                            </p>

                            <div className="mt-8 grid max-w-[500px] grid-cols-2 gap-3">
                                <div className="rounded-2xl border border-[#f7f2ec]/10 bg-[#f7f2ec]/[0.045] p-4">
                                    <span className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#f7f2ec]/38">
                                        {t("operatingRange")}
                                    </span>
                                    <span className="mt-3 block font-title text-3xl font-medium text-[#f7f2ec]">
                                        {t("serviceCount")}
                                    </span>
                                </div>
                                <div className="rounded-2xl border border-[#ff5500]/20 bg-[#ff5500]/10 p-4">
                                    <span className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#ff8a3d]">
                                        {t("deliveryMap")}
                                    </span>
                                    <span className="mt-3 block font-title text-3xl font-medium text-[#f7f2ec]">
                                        {getCount(markers.length)}
                                    </span>
                                </div>
                            </div>

                            <DeliveryMap markers={markers} />

                            <Link
                                href={`/${locale}/contacto`}
                                className="group mt-10 inline-flex min-h-12 items-center gap-3 rounded-full border border-[#ff5500]/65 bg-[#ff5500]/12 px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff8a3d] backdrop-blur-sm transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#ff5500] hover:bg-[#ff5500] hover:text-[#f7f2ec] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff5500]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090807]"
                            >
                                {t("cta")}
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </Link>
                        </div>

                        <div className="relative">
                            {services.map((service, index) => (
                                <ServicePanel
                                    key={service.title}
                                    service={service}
                                    index={index}
                                    scopeLabel={t("scopeLabel")}
                                    modulesLabel={t("modulesCount", {
                                        count: service.features.length,
                                    })}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
