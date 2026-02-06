import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

const nextConfig: NextConfig = {
    serverExternalPackages: ["framer-motion", "motion-dom"],
}

export default withNextIntl(nextConfig)
