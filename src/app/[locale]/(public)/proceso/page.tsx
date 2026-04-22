import { getTranslations } from "next-intl/server"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Proceso" })
  return {
    title: `${t("title")} | Velion Studio`,
    description: t("subtitle"),
  }
}

export default async function ProcesoPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Proceso" })

  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <section className="max-w-[800px] mx-auto px-6 py-24 md:py-32">
        <h1
          className="font-title font-medium text-white mb-6 tracking-tight leading-[0.9]"
          style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}
        >
          {t("title")}
        </h1>
        <p className="text-white/50 text-lg">{t("comingSoon")}</p>
      </section>
    </main>
  )
}
