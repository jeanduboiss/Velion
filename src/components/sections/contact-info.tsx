"use client";

import { EnvelopeSimple, Phone, MapPin } from "@phosphor-icons/react";

function InfoSection({
  title,
  subtitle,
  children,
  showDivider = true,
  badge,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  showDivider?: boolean;
  badge?: React.ReactNode;
}) {
  return (
    <>
      {showDivider && (
        <div className="h-[1px] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
      )}
      <div>
        <div className="flex items-center gap-2.5 mb-1.5">
          <div className="w-3 h-[1px] bg-[#FF1F2D] shrink-0" />
          <h3 className="font-sans text-[#FF1F2D] text-[18px] font-medium leading-none">
            {title}
          </h3>
          {badge && <div className="ml-1">{badge}</div>}
        </div>
        <p className="text-white/30 text-[13px] font-sans mb-4 pl-5">
          {subtitle}
        </p>
        <div className="space-y-3 pl-5">{children}</div>
      </div>
    </>
  );
}

function InfoLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ElementType;
  label: string;
}) {
  return (
    <a
      href={href}
      className="flex items-center gap-3 text-white/55 hover:text-[#FF1F2D] transition-all duration-200 group"
    >
      <Icon
        size={18}
        className="shrink-0 group-hover:text-[#FF1F2D] transition-colors"
      />
      <span className="text-[14px] font-sans font-medium underline decoration-white/[0.12] underline-offset-4 group-hover:decoration-[#FF1F2D]/50 group-hover:translate-x-0.5 transition-all duration-200">
        {label}
      </span>
    </a>
  );
}

export function ContactInfo() {
  return (
    <div className="flex flex-col space-y-8 pt-1 lg:pt-0">
      <InfoSection
        title="Escríbenos"
        subtitle="Respondemos en horario laboral."
        showDivider={false}
      >
        <InfoLink
          href="mailto:hola@velion.dev"
          icon={EnvelopeSimple}
          label="hola@velion.dev"
        />
      </InfoSection>

      <InfoSection title="Llámanos" subtitle="Lun–Vie de 9am a 6pm.">
        <InfoLink
          href="tel:+51999999999"
          icon={Phone}
          label="+51 999 999 999"
        />
      </InfoSection>

      <InfoSection title="Visítanos" subtitle="Ven a saludarnos en Lima.">
        <InfoLink href="#" icon={MapPin} label="Lima, Perú" />
      </InfoSection>

      <div className="pl-5 pt-2">
        <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-white/20">
          Lima · Perú &nbsp;·&nbsp; GMT−5
        </p>
      </div>
    </div>
  );
}
