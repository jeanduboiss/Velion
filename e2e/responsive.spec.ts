import { test, expect } from "@playwright/test"

const viewports = [
    { name: "tiny-mobile (320)", width: 320, height: 568 },
    { name: "small-mobile (360)", width: 360, height: 640 },
    { name: "mobile (375)", width: 375, height: 812 },
    { name: "medium-mobile (390)", width: 390, height: 844 },
    { name: "large-mobile (412)", width: 412, height: 915 },
    { name: "tablet (768)", width: 768, height: 1024 },
    { name: "desktop (1440)", width: 1440, height: 900 },
]

for (const vp of viewports) {
    test.describe(`Responsive: ${vp.name}`, () => {
        test.use({ viewport: { width: vp.width, height: vp.height } })

        test("no horizontal overflow", async ({ page }) => {
            await page.goto("/es", { waitUntil: "domcontentloaded" })
            await page.waitForTimeout(1000)

            const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
            const windowWidth = await page.evaluate(() => window.innerWidth)

            expect(scrollWidth).toBeLessThanOrEqual(windowWidth)
        })

        test("hero renders", async ({ page }) => {
            await page.goto("/es")
            const h1 = page.locator("h1")
            await expect(h1).toBeVisible({ timeout: 10000 })
        })

        test("footer exists in DOM", async ({ page }) => {
            await page.goto("/es", { waitUntil: "domcontentloaded" })
            const footer = page.locator("footer")
            await expect(footer).toBeAttached({ timeout: 10000 })
        })

        test("navbar is visible", async ({ page }) => {
            await page.goto("/es", { waitUntil: "domcontentloaded" })
            const header = page.getByTestId("site-header")
            await expect(header).toBeVisible({ timeout: 10000 })
        })
    })
}
