import { test, expect } from "@playwright/test"

test.describe("Home page", () => {
    test("loads without critical console errors", async ({ page }) => {
        const errors: string[] = []
        page.on("console", (msg) => {
            if (msg.type() === "error") errors.push(msg.text())
        })

        await page.goto("/es", { waitUntil: "domcontentloaded" })

        // Wait for dynamic hero to render
        await expect(page.locator("h1")).toBeVisible({ timeout: 10000 })

        // Footer should exist in DOM
        await expect(page.locator("footer")).toBeAttached()

        // Filter out benign errors (favicon, HMR, etc.)
        const criticalErrors = errors.filter(
            (e) =>
                !e.includes("favicon") &&
                !e.includes("404") &&
                !e.includes("400") &&
                !e.includes("Failed to load resource") &&
                !e.includes("HMR") &&
                !e.includes("WebSocket") &&
                !e.includes("hydration")
        )
        expect(criticalErrors).toHaveLength(0)
    })

    test("hero section renders after dynamic load", async ({ page }) => {
        await page.goto("/es")

        // Hero uses dynamic import with ssr: false, wait for it
        const h1 = page.locator("h1")
        await expect(h1).toBeVisible({ timeout: 10000 })
    })

    test("navbar is present", async ({ page }) => {
        await page.goto("/es")
        await page.waitForLoadState("domcontentloaded")

        const header = page.getByTestId("site-header")
        await expect(header).toBeVisible()
    })

    test("WhatWeDo service system renders and doesn't error on scroll", async ({ page }) => {
        const errors: string[] = []
        page.on("console", (msg) => {
            if (msg.type() === "error") errors.push(msg.text())
        })

        await page.goto("/es", { waitUntil: "domcontentloaded" })

        // Section container is attached to the DOM (SSR-rendered).
        const section = page.locator("#what-we-do-section")
        await expect(section).toBeAttached()

        // Exactly 5 service entries should render (matches the 5 entries in
        // `home.whatWeDo.services` translations).
        const services = section.locator('[data-testid="what-we-do-service"]')
        await expect(services).toHaveCount(5)
        await expect(section.getByRole("heading", {
            name: "Hacemos las cosas diferentes",
        })).toBeAttached()
        await expect(section.getByRole("link", {
            name: /COMIENZA TU PROYECTO/i,
        })).toHaveAttribute("href", "/es/contacto")

        // Scroll through the section and assert no public-section regressions.
        await section.scrollIntoViewIfNeeded()
        for (let i = 0; i < 12; i++) {
            await page.mouse.wheel(0, 500)
            await page.waitForTimeout(100)
        }

        const criticalErrors = errors.filter(
            (e) =>
                !e.includes("favicon") &&
                !e.includes("404") &&
                !e.includes("400") &&
                !e.includes("Failed to load resource") &&
                !e.includes("HMR") &&
                !e.includes("WebSocket") &&
                !e.includes("hydration"),
        )
        expect(criticalErrors).toHaveLength(0)
    })
})
