import { defineConfig, devices } from "@playwright/test"

const port = process.env.PLAYWRIGHT_PORT ?? "3002"
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? `http://localhost:${port}`

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: "html",
    timeout: 60000,
    use: {
        baseURL,
        // Set PLAYWRIGHT_CHANNEL=chrome to use the installed browser instead of Playwright's own.
        channel: process.env.PLAYWRIGHT_CHANNEL,
        trace: "on-first-retry",
        navigationTimeout: 30000,
    },
    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },
        {
            name: "mobile-chrome",
            use: { ...devices["Pixel 5"] },
        },
    ],
    webServer: {
        command: `pnpm exec next dev -p ${port}`,
        url: `${baseURL}/es`,
        reuseExistingServer: true,
        timeout: 120000,
    },
})
