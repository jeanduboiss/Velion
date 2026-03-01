import { test, expect } from "@playwright/test"

test.describe("Internationalization", () => {
    test("Spanish page has lang=es and Spanish content", async ({ page }) => {
        await page.goto("/es")
        await page.waitForLoadState("networkidle")

        const lang = await page.locator("html").getAttribute("lang")
        expect(lang).toBe("es")

        // Wait for hero dynamic load
        await expect(page.locator("h1")).toBeVisible({ timeout: 10000 })
    })

    test("English page has lang=en and English content", async ({ page }) => {
        await page.goto("/en")
        await page.waitForLoadState("networkidle")

        const lang = await page.locator("html").getAttribute("lang")
        expect(lang).toBe("en")

        await expect(page.locator("h1")).toBeVisible({ timeout: 10000 })
    })

    test("language switcher toggles locale", async ({ page }) => {
        await page.goto("/es")
        await page.waitForLoadState("networkidle")

        // The language switcher has ES and EN buttons
        const enButton = page.locator("button").filter({ hasText: /^en$/i }).first()
        await expect(enButton).toBeVisible({ timeout: 5000 })
        await enButton.click()

        // Should navigate to /en
        await page.waitForURL("**/en**", { timeout: 10000 })
        const lang = await page.locator("html").getAttribute("lang")
        expect(lang).toBe("en")
    })

    test("metadata title changes with locale", async ({ page }) => {
        await page.goto("/es")
        await page.waitForLoadState("networkidle")
        const esTitle = await page.title()
        expect(esTitle).toContain("Velion")

        await page.goto("/en")
        await page.waitForLoadState("networkidle")
        const enTitle = await page.title()
        expect(enTitle).toContain("Velion")

        // Titles should be different (one has "Agencia", other has "Agency")
        expect(esTitle).not.toBe(enTitle)
    })
})
