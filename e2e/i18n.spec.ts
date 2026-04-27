import { test, expect } from "@playwright/test"

test.describe("Internationalization", () => {
    test("Spanish page has lang=es and Spanish content", async ({ page }) => {
        await page.goto("/es", { waitUntil: "domcontentloaded" })

        const lang = await page.locator("html").getAttribute("lang")
        expect(lang).toBe("es")

        // Wait for hero dynamic load
        await expect(page.locator("h1")).toBeVisible({ timeout: 10000 })
    })

    test("English page has lang=en and English content", async ({ page }) => {
        await page.goto("/en", { waitUntil: "domcontentloaded" })

        const lang = await page.locator("html").getAttribute("lang")
        expect(lang).toBe("en")

        await expect(page.locator("h1")).toBeVisible({ timeout: 10000 })
    })

    test("language switcher toggles locale", async ({ page }) => {
        await page.goto("/es", { waitUntil: "domcontentloaded" })

        await page.getByTestId("site-menu-button").click()

        // Use the visible switcher from the opened menu; the footer also has one.
        const enButton = page
            .getByTestId("site-header")
            .locator('[data-testid="language-switch-en"]')
        await expect(enButton).toBeVisible({ timeout: 5000 })

        await Promise.all([
            page.waitForURL(/\/en(?:$|[/?#])/, { timeout: 10000 }),
            enButton.click(),
        ])

        const lang = await page.locator("html").getAttribute("lang")
        expect(lang).toBe("en")
    })

    test("metadata title changes with locale", async ({ page }) => {
        await page.goto("/es", { waitUntil: "domcontentloaded" })
        const esTitle = await page.title()
        expect(esTitle).toContain("Velion")

        await page.goto("/en", { waitUntil: "domcontentloaded" })
        const enTitle = await page.title()
        expect(enTitle).toContain("Velion")

        // Titles should be different (one has "Agencia", other has "Agency")
        expect(esTitle).not.toBe(enTitle)
    })
})
