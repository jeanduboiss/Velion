import { test, expect } from "@playwright/test"

test.describe("Navigation", () => {
    test("navbar menu opens and shows links", async ({ page }) => {
        await page.goto("/es", { waitUntil: "domcontentloaded" })

        // Find and click the menu button
        const menuButton = page.getByTestId("site-menu-button")
        await expect(menuButton).toBeVisible()
        await menuButton.click()

        // Wait for panel animation to complete
        await expect(menuButton).toHaveAttribute("aria-expanded", "true")

        // Panel should show navigation links
        const navLink = page.getByText("Nosotros").first()
        await expect(navLink).toBeVisible({ timeout: 5000 })
    })

    test("logo link points to locale home", async ({ page }) => {
        await page.goto("/es")
        await page.waitForLoadState("domcontentloaded")

        const logo = page.locator('a[aria-label="Velion"]')
        await expect(logo).toBeVisible()

        const href = await logo.getAttribute("href")
        expect(href).toContain("/es")
    })
})
