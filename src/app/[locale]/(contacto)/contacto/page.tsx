import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactInfo } from "@/components/sections/contact-info";
import { AnimatedGradient } from "@/components/ui/stripe-animated-gradient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Contact" });
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="relative selection:bg-[#FF1F2D] selection:text-white">
      {/* Animated gradient background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <AnimatedGradient
          color1="#FF1F2D"
          color2="#660708"
          color3="#0a0a0a"
          color4="#0a0a0a"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.60) 45%, rgba(0,0,0,0.25) 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#050505] opacity-70" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 lg:px-16 pt-28 pb-12">
        {/* Header */}
        <div className="relative mb-10">
          {/* Background watermark */}
          <span
            className="absolute -top-6 -left-4 font-title font-black leading-none select-none pointer-events-none text-white/[0.03] hidden lg:block"
            style={{ fontSize: "clamp(6rem, 16vw, 14rem)" }}
            aria-hidden="true"
          >
            CONTACTO
          </span>

          <div className="relative">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-6 h-[1px] bg-[#FF1F2D]" />
              <span className="text-[12px] font-medium tracking-[0.3em] uppercase text-[#FF1F2D]">
                Contacto
              </span>
            </div>

            <h1
              className="font-title text-white leading-tight tracking-tight mb-4"
              style={{ fontSize: "clamp(2.8rem, 5vw, 4.6rem)" }}
            >
              Hablemos de{" "}
              <span className="font-sans bg-gradient-to-r from-[#FF1F2D] via-[#FF1F2D] to-[#FF1F2D] bg-clip-text text-transparent">
                tu proyecto
              </span>
            </h1>

            <p className="font-sans text-lg text-white/40 max-w-xl leading-relaxed">
              ¿Tienes una idea? Estamos aquí para convertirla en{" "}
              <span className="font-sans text-[#FF1F2D]/70">realidad.</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          {/* Right: Info */}
          <div className="lg:col-span-4 lg:pt-1">
            <ContactInfo />
          </div>
        </div>
      </div>
    </main>
  );
}
