import { test, expect } from "@playwright/test"

test.describe("Scroll behavior", () => {
    test("page is scrollable", async ({ page }) => {
        await page.goto("/es", { waitUntil: "domcontentloaded" })

        // Page should have content taller than viewport
        const bodyHeight = await page.evaluate(() => document.body.scrollHeight)
        const windowHeight = await page.evaluate(() => window.innerHeight)
        expect(bodyHeight).toBeGreaterThan(windowHeight)
    })

    test("can scroll to bottom of page", async ({ page }) => {
        await page.goto("/es", { waitUntil: "domcontentloaded" })

        // Use keyboard to scroll down
        for (let i = 0; i < 20; i++) {
            await page.keyboard.press("PageDown")
            await page.waitForTimeout(200)
        }

        // After scrolling, we should have moved from the top
        const scrollY = await page.evaluate(() => window.scrollY)
        expect(scrollY).toBeGreaterThan(0)
    })
})
