import { test, expect } from "@playwright/test"

const SERVICES = ["software-apps", "web-ecommerce", "brand-design", "growth-automation"]
const PROJECTS = ["sweet-franny", "victoria-highlanders", "solugrifos", "nuclear", "juan-benites", "velion-finance"]
const DEMOS = ["reservas", "operaciones", "tienda", "marca", "automatizacion"]
const PAGES = ["", "/servicios", "/proyectos", "/demos", "/nosotros", "/proceso", "/blog", "/contacto", "/privacidad", "/terminos", "/cookies"]

test.describe("Public site", () => {
    test("every public page answers with one h1, in both languages", async ({ request }) => {
        const paths = [
            ...PAGES,
            ...SERVICES.map((s) => `/servicios/${s}`),
            ...PROJECTS.map((s) => `/proyectos/${s}`),
            ...DEMOS.map((s) => `/demos/${s}`),
        ]
        for (const locale of ["es", "en"]) {
            for (const path of paths) {
                const response = await request.get(`/${locale}${path}`)
                expect(response.status(), `${locale}${path}`).toBe(200)
                expect((await response.text()).match(/<h1[\s>]/g), `${locale}${path}`).toHaveLength(1)
            }
        }
    })

    test("unknown pages show the 404 inside the site frame", async ({ page }) => {
        const response = await page.goto("/es/no-existe")
        expect(response?.status()).toBe(404)
        await expect(page.getByRole("heading", { name: "Esta página no existe" })).toBeVisible()
        await expect(page.getByTestId("site-header")).toBeVisible()
    })

    test("menu works from the keyboard and survives a fast toggle", async ({ page }) => {
        await page.goto("/es")
        const button = page.getByTestId("site-menu-button")
        await button.focus()
        await page.keyboard.press("Enter")
        await expect(page.getByRole("dialog")).toBeVisible()
        await page.keyboard.press("Escape")
        await expect(button).toHaveAttribute("aria-expanded", "false")
        await expect(button).toBeFocused()

        await button.click()
        await button.click()
        await expect(button).toHaveAttribute("aria-expanded", "false")
        await expect(page.getByRole("dialog")).toHaveCount(0)
    })

    test("theme choice persists after reload", async ({ page }) => {
        await page.goto("/es")
        await page.getByTestId("site-menu-button").click()
        await page.getByTestId("site-header").getByTestId("theme-toggle").click()
        await expect(page.locator("html")).toHaveClass(/light/)
        await page.reload()
        await expect(page.locator("html")).toHaveClass(/light/)
    })

    test("project filter lives in the URL and has an empty state", async ({ page }) => {
        await page.goto("/es/proyectos")
        await page.getByRole("button", { name: "Tiendas" }).click()
        await expect(page).toHaveURL(/tipo=store/)
        await expect(page.getByRole("heading", { level: 2, name: "Sweet Franny" })).toBeVisible()
        await expect(page.getByRole("heading", { level: 2, name: "Solugrifos" })).toHaveCount(0)
        await page.goto("/es/proyectos?tipo=otro")
        await expect(page.getByText("No hay proyectos de este tipo todavía.")).toBeVisible()
    })
})

test.describe("Inner pages", () => {
    test("services show a scene per line, process a scene per stage, about the whole team", async ({ page }) => {
        await page.goto("/es/servicios")
        await expect(page.locator("main [data-scene]")).toHaveCount(3)
        await expect(page.locator("main .node").first()).toBeVisible()
        await page.goto("/es/proceso")
        await expect(page.locator("main .phone")).toHaveCount(5)
        await page.goto("/es/nosotros")
        await expect(page.locator(".team-lion > li")).toHaveCount(4)
    })
})

test.describe("Project computers", () => {
    test("the dots turn the wheel and the front computer opens its project", async ({ page }) => {
        await page.goto("/es")
        const section = page.locator("#projects-section")
        const dot = section.getByRole("button", { name: "Solugrifos" })
        await dot.scrollIntoViewIfNeeded()
        await dot.click()
        await expect(dot).toHaveAttribute("aria-pressed", "true")
        await expect(section.locator('.wheel-item[data-active="true"]')).toContainText("Solugrifos")
        await section.getByRole("heading", { name: "Solugrifos" }).click()
        await expect(page).toHaveURL(/\/es\/proyectos\/solugrifos/)
    })
})

test.describe("Portfolio by sector", () => {
    test("the list drives the windows and says what is a concept", async ({ page }) => {
        await page.goto("/es")
        const section = page.locator("#portfolio-section")
        await expect(section.getByTestId("portfolio-item")).toHaveCount(9)
        await expect(section.getByText("Concepto de Velion")).toHaveCount(7)
        const sector = section.getByRole("button", { name: "Educación" })
        await sector.focus()
        await page.keyboard.press("Enter")
        await expect(sector).toHaveAttribute("aria-pressed", "true")
        const lesson = section.getByTestId("portfolio-item").filter({ hasText: "Aula Doce" })
        await expect(lesson).toHaveAttribute("data-active", "true")
        await lesson.scrollIntoViewIfNeeded()
        await expect(lesson).toBeInViewport({ ratio: 0.5 })
        // The arrows are for pointer devices with room; small screens swipe or use the list.
        const next = section.getByRole("button", { name: "Sector siguiente" })
        if (!(await next.isVisible())) return
        await next.click()
        await expect(section.getByRole("button", { name: "Creativas" })).toHaveAttribute("aria-pressed", "true")
    })
})

test.describe("Concept demos", () => {
    test("the index shows the five demos and says they are concepts", async ({ page }) => {
        await page.goto("/es/demos")
        await expect(page.locator("main")).toContainText("Son conceptos nuestros con datos inventados")
        const cards = page.locator("main .skin")
        await expect(cards).toHaveCount(5)
        await page.setViewportSize({ width: 320, height: 700 })
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
        await cards.nth(4).click()
        await expect(page).toHaveURL(/\/es\/demos\/automatizacion$/)
    })

    test("brand: the typed name reaches every piece", async ({ page }) => {
        await page.goto("/es/demos/marca")
        await page.getByRole("textbox").fill("Lucero")
        await expect(page.getByTestId("demo-stage").getByText("Lucero", { exact: true })).toHaveCount(3)
    })

    test("bookings: full day, booking and change", async ({ page }) => {
        await page.goto("/es/demos/reservas")
        await expect(page.getByTestId("demo-stage")).toContainText("Demo conceptual")
        await page.getByRole("button", { name: "Mié 13" }).click()
        await expect(page.getByText("Este día está completo")).toBeVisible()
        await page.getByRole("button", { name: "Mar 12" }).click()
        await page.getByRole("button", { name: "14:00" }).click()
        await page.getByRole("button", { name: "Reservar" }).click()
        await expect(page.getByText("Cita reservada")).toBeVisible()
    })

    test("operations: advance an order and hit the empty state", async ({ page }) => {
        await page.goto("/es/demos/operaciones")
        await page.getByRole("button", { name: /Avanzar: #1039/ }).click()
        await expect(page.getByText("S/ 380")).toBeVisible()
        await page.getByRole("searchbox").fill("zzz")
        await expect(page.getByText("Ningún pedido coincide")).toBeVisible()
    })

    test("store: engraving changes the price and the cart can be emptied", async ({ page }) => {
        await page.goto("/es/demos/tienda")
        await page.getByRole("textbox").fill("Ana")
        const add = page.getByRole("button", { name: /Agregar al carrito/ })
        await expect(add).toContainText("124")
        await add.click()
        await page.getByRole("button", { name: /^Quitar:/ }).click()
        await expect(page.getByText("Tu carrito está vacío")).toBeVisible()
    })

    test("automation: a CRM failure is logged", async ({ page }) => {
        await page.goto("/es/demos/automatizacion")
        await page.getByRole("checkbox").check()
        await page.getByRole("button", { name: "Ejecutar flujo" }).click()
        await expect(page.getByText("El CRM no respondió")).toBeVisible()
        await expect(page.getByText("Flujo terminado con un reintento pendiente")).toBeVisible()
    })
})

test.describe("Contact form", () => {
    test("shows errors next to the fields and focuses the first one", async ({ page }) => {
        await page.goto("/es/contacto")
        await page.getByRole("button", { name: "Enviar mensaje" }).click()
        await expect(page.getByText("Escribe tu nombre.")).toBeVisible()
        await expect(page.getByLabel("Nombre")).toBeFocused()
    })

    test("without an email provider it says nothing was sent", async ({ page }) => {
        test.skip(Boolean(process.env.RESEND_API_KEY), "a real provider is configured")
        await page.goto("/es/contacto")
        await page.getByLabel("Nombre").fill("Prueba Local")
        await page.getByLabel("Correo").fill("prueba@example.com")
        await page.getByLabel("Tu proyecto").fill("Mensaje de prueba del formulario en local.")
        await page.getByRole("button", { name: "Enviar mensaje" }).click()
        await expect(page.getByTestId("contact-test")).toContainText("No se envió ningún correo")
    })
})

test.describe("Theme colors", () => {
    for (const [theme, title, panel] of [["light", "rgb(73, 104, 169)", "rgb(207, 228, 250)"], ["dark", "rgb(255, 112, 48)", "rgb(243, 211, 218)"]] as const) {
        test(`${theme} keeps its own accents`, async ({ page }) => {
            await page.addInitScript((value) => localStorage.setItem("theme", value), theme)
            await page.goto("/es")
            await expect(page.locator(".hero-line").nth(2)).toHaveCSS("color", title)
            await expect(page.locator(`[class*="bg-[#CFE4FA]"]`).first()).toHaveCSS("background-color", panel)
        })
    }
})

test.describe("Opening services", () => {
    test("anywhere on a home card opens its service", async ({ page }) => {
        await page.goto("/es")
        for (const [index, slug] of ["software-apps", "web-ecommerce", "brand-design", "growth-automation"].entries()) {
            await page.goto("/es")
            const title = page.getByTestId("what-we-do-service").nth(index).getByRole("heading")
            await title.evaluate((node) => {
                document.documentElement.style.scrollBehavior = "auto"
                window.scrollBy(0, node.getBoundingClientRect().top - 300)
            })
            await page.waitForTimeout(400)
            const box = (await title.boundingBox())!
            await page.mouse.move(box.x + 20, box.y + box.height / 2)
            await page.mouse.down()
            await page.waitForTimeout(80)
            await page.mouse.up()
            await expect(page).toHaveURL(new RegExp(`/es/servicios/${slug}$`))
        }
    })

    test("the menu answers while it is still opening", async ({ page }) => {
        await page.goto("/es")
        await page.getByTestId("site-menu-button").click()
        await page.locator("#site-navigation-menu").getByRole("link", { name: /Servicios/ }).click({ timeout: 2500 })
        await expect(page).toHaveURL(/\/es\/servicios$/)
    })

    test("the footer title and the service scenes are links", async ({ page }) => {
        await page.goto("/es/contacto")
        await page.locator("footer").getByRole("link", { name: "Servicios", exact: true }).click()
        await expect(page).toHaveURL(/\/es\/servicios$/)
        await page.locator('main a[aria-hidden="true"]').nth(1).click()
        await expect(page).toHaveURL(/\/es\/servicios\/web-ecommerce$/)
    })
})

test("register and login link to each other", async ({ page }) => {
    await page.goto("/es/auth/register")
    await page.locator('a[href="/es/auth/login"]').click()
    await expect(page).toHaveURL(/\/es\/auth\/login$/)
    await expect(page.locator('a[href="/es/auth/register"]').last()).toBeVisible()
})
