import { getTranslations } from "next-intl/server"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Cookies" })
  return {
    title: `${t("title")} | Velion Studio`,
    description: t("body"),
  }
}

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Cookies" })

  return (
    <main className="relative flex flex-col min-h-screen bg-transparent">
      <section className="max-w-[800px] mx-auto px-6 py-24 md:py-32">
        <p className="font-poppins text-[10px] tracking-[0.4em] uppercase text-white/40 mb-4">
          {t("updatedAt")}
        </p>
        <h1
          className="font-title font-medium text-white mb-10 tracking-tight leading-[0.9]"
          style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}
        >
          {t("title")}
        </h1>
        <div className="text-white/60 leading-relaxed text-base">
          <p>{t("body")}</p>
        </div>
      </section>
    </main>
  )
}
