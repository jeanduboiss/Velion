import { test, expect } from "@playwright/test"

const viewports = [
    { name: "mobile", width: 375, height: 812 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "desktop", width: 1440, height: 900 },
]

for (const vp of viewports) {
    test.describe(`Responsive: ${vp.name} (${vp.width}x${vp.height})`, () => {
        test.use({ viewport: { width: vp.width, height: vp.height } })

        test("page loads without horizontal overflow", async ({ page }) => {
            await page.goto("/es")
            await page.waitForLoadState("networkidle")

            const bodyWidth = await page.evaluate(() => document.body.scrollWidth)
            const windowWidth = await page.evaluate(() => window.innerWidth)

            expect(bodyWidth).toBeLessThanOrEqual(windowWidth + 2)
        })

        test("hero renders dynamically", async ({ page }) => {
            await page.goto("/es")

            // Hero is loaded with dynamic({ ssr: false })
            const h1 = page.locator("h1")
            await expect(h1).toBeVisible({ timeout: 10000 })
        })

        test("footer exists in DOM", async ({ page }) => {
            await page.goto("/es")
            await page.waitForLoadState("networkidle")

            const footer = page.locator("footer")
            await expect(footer).toBeAttached({ timeout: 10000 })
        })
    })
}
