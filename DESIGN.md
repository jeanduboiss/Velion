---
name: Velion Studio
description: High-performance digital engineering for growing companies
colors: velion-ember: "#ff5500" velion-rust: "#c2210f" velion-solar: "#ffaa33" velion-ink: "#090807" velion-charcoal: "#171210" velion-panel: "#221d25" velion-border: "#332821" velion-paper: "#f7f2ec" velion-muted: "#a9a09a"
typography: display: fontFamily: "Unbounded, system-ui, sans-serif" fontSize: "clamp(2.6rem, 6vw, 5.5rem)" fontWeight: 500 lineHeight: 0.92 letterSpacing: "-0.04em" headline: fontFamily: "Unbounded, system-ui, sans-serif" fontSize: "clamp(2rem, 4.5vw, 4.2rem)" fontWeight: 500 lineHeight: 0.95 letterSpacing: "-0.04em" title: fontFamily: "Unbounded, system-ui, sans-serif" fontSize: "1.25rem" fontWeight: 500 lineHeight: 1.1 letterSpacing: "-0.02em" body: fontFamily: "Raleway, system-ui, sans-serif" fontSize: "15px" fontWeight: 400 lineHeight: 1.65 label: fontFamily: "Raleway, system-ui, sans-serif" fontSize: "11px" fontWeight: 500 lineHeight: 1 letterSpacing: "0.3em"
rounded: sm: "8px" md: "12px" lg: "16px" xl: "24px" pill: "999px"
spacing: xs: "6px" sm: "12px" md: "20px" lg: "32px" xl: "56px" section: "clamp(80px, 12vw, 144px)"
components: button-primary: backgroundColor: "{colors.velion-ember}" textColor: "{colors.velion-paper}" rounded: "{rounded.pill}" padding: "14px 28px" button-secondary: backgroundColor: "transparent" textColor: "{colors.velion-paper}" rounded: "{rounded.pill}" padding: "14px 28px" service-panel: backgroundColor: "rgba(255,255,255,0.075)" textColor: "{colors.velion-paper}" rounded: "{rounded.xl}" padding: "24px"
---

# Design System: Velion Studio ## 1. Overview **Creative North Star: "The Engineering War Room"** Velion's public surface should feel like a precise operating room for digital growth: dark, warm, technical, and controlled. The interface can be dramatic, but every visual move needs a job: explain scope, show confidence, or make a technical relationship easier to understand. The brand is strongest when it combines architectural structure with sharp orange energy. It should not look like a generic SaaS template, a decorative glass dashboard, or an agency site made from repeated icon cards. **Key Characteristics:**

- Dense but readable technical composition.
- Warm dark surfaces instead of default black.
- Orange as a signal color, not a blanket decoration.
- Large, tight display type for decisive public statements.
- Liquid glass surfaces that preserve the global background and keep all content visible without dependency on pinning. ## 2. Colors The palette is a warm dark engineering palette with one load-bearing ember accent. ### Primary
- **Velion Ember** (#ff5500): The main action and signal color. Use for calls to action, active states, section markers, and small structural highlights.
- **Velion Rust** (#c2210f): The deeper brand red from the Tailwind theme. Use for stronger brand moments, active nav states, and hover depth.
- **Velion Solar** (#ffaa33): A small-range highlight for data glows or warm accents. Do not use it as broad background color. ### Neutral
- **Velion Ink** (#090807): New dark base for public surfaces. Prefer this over legacy `#000000`.
- **Velion Charcoal** (#171210): Section and panel base, especially when a surface needs separation from the global background.
- **Velion Panel** (#221d25): Existing card and admin surface color. Use for contained product/admin UI and restrained public panels.
- **Velion Border** (#332821): Warm border color for low-contrast dividers and panel outlines.
- **Velion Paper** (#f7f2ec): Tinted light text for high-emphasis copy. Prefer this over legacy `#ffffff`.
- **Velion Muted** (#a9a09a): Secondary text on dark surfaces. ### Named Rules **The Ember Signal Rule.** Orange should mark state, sequence, action, or system relationship. It should not become a generic glow behind everything. **The No Default Black Rule.** New public work should use tinted near-black and near-white tokens. Existing pure black and white are legacy, not a direction to expand. ## 3. Typography **Display Font:** Unbounded through `--font-title`, with system-ui fallback.
  **Body Font:** Raleway through `--font-body`, with system-ui fallback.
  **Label Font:** Raleway for small uppercase labels. **Character:** Tight, architectural display type paired with neutral body copy. The system should feel engineered and fast, not editorial or ornamental. ### Hierarchy
- **Display** (500, `clamp(2.6rem, 6vw, 5.5rem)`, 0.92): First-viewport headlines and major campaign statements.
- **Headline** (500, `clamp(2rem, 4.5vw, 4.2rem)`, 0.95): Section titles and primary public page headings.
- **Title** (500, 1.25rem, 1.1): Service titles, panel headings, and compact feature titles.
- **Body** (400, 15px, 1.65): Explanatory copy. Keep line length around 65 to 75 characters.
- **Label** (500, 11px, 0.3em tracking, uppercase): Eyebrows, indexes, section tags, and compact metadata. ### Named Rules **The Tight Display Rule.** Large type may be tight and close, but body copy needs enough line-height to stay readable on dark backgrounds. **The No Gradient Text Rule.** Legacy gradient text exists in the codebase, but new public design should prefer solid color, contrast, weight, or layout for emphasis. ## 4. Elevation Velion uses tonal layering more than physical shadows. Public pages should separate surfaces with warm dark layers, thin borders, subtle inner highlights, and occasional glow from orange state. Heavy card shadows belong mostly to admin surfaces and should not become the default public treatment. ### Shadow Vocabulary
- **Navbar Float** (`0 8px 32px rgba(0,0,0,0.35)`): Existing navigation container shadow.
- **Open Menu Float** (`0 32px 64px rgba(0,0,0,0.5)`): Existing full menu depth.
- **Admin Hard Shadow** (`0 0 30px 6px rgba(0,0,0,0.7)`): Dashboard/admin only unless there is a specific public need. ### Named Rules **The Tonal Layer Rule.** Prefer background shifts, borders, and content hierarchy before adding blur or shadow. ## 5. Components ### Buttons
- **Shape:** Rounded pill for public CTAs (`999px`) and rounded-md for admin forms (`8px`).
- **Primary:** Ember background, paper text, medium weight, icon when the command navigates or starts a flow.
- **Hover / Focus:** Slight color or border shift, visible focus ring in ember, no layout movement.
- **Secondary:** Transparent or warm dark background with thin border and paper text. ### Chips
- **Style:** Small uppercase or compact sans labels with low-opacity dark background and thin warm border.
- **State:** Active chips should use ember text or border. Do not fill every chip with orange. ### Cards / Containers
- **Corner Style:** Use `12px` to `16px` for repeated items, `24px` only for major framed sections.
- **Background:** Warm dark layers such as Velion Charcoal or Velion Panel.
- **Shadow Strategy:** Use tonal separation first. Do not default to glass cards.
- **Border:** Thin warm neutral borders at low opacity.
- **Internal Padding:** 20px to 32px for compact panels, 40px or more only for major editorial areas. ### Inputs / Fields
- **Style:** Dark field background, low-opacity border, paper text, muted placeholder.
- **Focus:** Ember border or ring, never a bright blue browser-default feel.
- **Error / Disabled:** Error uses restrained red, disabled reduces opacity and keeps layout stable. ### Navigation
- **Style:** Floating dark pill with blur only when it improves readability over background imagery. Mobile menu uses large type, clear focus management, and inert page content while open. ### Signature Component: Liquid Service System The service section should show five distinct capabilities inside one continuous liquid glass surface over the global Velion background. Avoid individual service cards, identical dark cards, and scroll-pinned bento swapping. Prefer editorial rows, thin separators, and inline service modules that can be scanned without losing context. ## 6. Do's and Don'ts ### Do:
- **Do** use the five services as editorial lanes inside one continuous liquid glass surface over the global background.
- **Do** keep all service content available without hover-only or scroll-pin dependency.
- **Do** use ember for sequence, state, action, and connection lines.
- **Do** preserve strong dark contrast while using tinted near-black and near-white in new work.
- **Do** respect `prefers-reduced-motion` for public animations. ### Don't:
- **Don't** create another bento grid with identical card rhythm.
- **Don't** solve the services section with repeated service cards or feature cards.
- **Don't** put the service section on an opaque black background.
- **Don't** use gradient text for new emphasis.
- **Don't** use `border-left` or `border-right` greater than 1px as a colored accent stripe.
- **Don't** animate layout properties in ways that shift text or resize service panels while scanning.
- **Don't** hide service differences behind generic metrics or template icon-card copy.
