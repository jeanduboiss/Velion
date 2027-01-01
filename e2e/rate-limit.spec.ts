import { expect, test } from "@playwright/test"
import { createRateLimiter } from "../src/lib/rate-limit"

test.describe("Contact rate limiter", () => {
    test("stops the sixth message and lets people back in later", () => {
        const allow = createRateLimiter({ limit: 5, windowMs: 1000 })
        for (let i = 0; i < 5; i++) expect(allow("a", i)).toBe(true)
        expect(allow("a", 10)).toBe(false)
        expect(allow("b", 10)).toBe(true)
        expect(allow("a", 1000)).toBe(true)
        expect(allow("a", 1000)).toBe(false)
    })
})
