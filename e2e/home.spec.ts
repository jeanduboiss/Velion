import { test, expect } from "@playwright/test"

test.describe("Home page", () => {
    test("loads without critical console errors", async ({ page }) => {
        const errors: string[] = []
        page.on("console", (msg) => {
            if (msg.type() === "error") errors.push(msg.text())
        })

        await page.goto("/es")
        await page.waitForLoadState("networkidle")

        // Wait for dynamic hero to render
        await page.waitForTimeout(2000)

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

        const header = page.locator("header").first()
        await expect(header).toBeVisible()
    })

    test("WhatWeDo ScrollStack renders and doesn't error on scroll", async ({ page }) => {
        const errors: string[] = []
        page.on("console", (msg) => {
            if (msg.type() === "error") errors.push(msg.text())
        })

        await page.goto("/es")
        await page.waitForLoadState("networkidle")

        // Section container is attached to the DOM (SSR-rendered).
        const section = page.locator("#what-we-do-section")
        await expect(section).toBeAttached()

        // Exactly 5 service cards should render (matches the 5 entries in
        // `home.whatWeDo.services` translations).
        const cards = section.locator(".scroll-stack-card")
        await expect(cards).toHaveCount(5)

        // Scroll through the section and assert no scroll-math regressions.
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

    test("WhatWeDo mounts only the active responsive layout", async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })
        await page.goto("/es")
        await page.waitForLoadState("networkidle")

        const section = page.locator("#what-we-do-section")
        await expect(section).toBeAttached()

        await expect(section.getByText("Desarrollo de Software", { exact: true })).toHaveCount(1)
        await expect(section.locator(".scroll-stack-card")).toHaveCount(5)

        await page.setViewportSize({ width: 390, height: 844 })
        await page.reload()
        await page.waitForLoadState("networkidle")

        await expect(section.getByText("Desarrollo de Software", { exact: true })).toHaveCount(1)
        await expect(section.locator(".scroll-stack-card")).toHaveCount(0)
    })
})
