# Product Requirements Document (PRD)
## Vertex Agency - Digital Agency Website

**Version:** 1.0  
**Last Updated:** 2026-01-06  
**Status:** Active Development

---

## 1. Executive Summary

**Vertex Agency** is a premium digital agency website built with Next.js 14 App Router, designed to showcase services, portfolio, and facilitate client engagement. The platform emphasizes:

- **Premium aesthetics** with modern web design patterns (glassmorphism, smooth animations, dark mode)
- **Mobile-first responsive design** with flawless touch interactions
- **Cinematic smooth scrolling** using Lenis
- **Performance optimization** prioritizing Web Vitals (LCP, CLS, FID)
- **Accessibility** following WCAG standards

---

## 2. Project Objectives

### Primary Goals
1. **Showcase Agency Services**: Present digital services with interactive, engaging UI
2. **Portfolio Display**: Highlight completed projects with rich media and case studies
3. **Lead Generation**: Capture client inquiries through optimized contact forms
4. **Brand Identity**: Establish Vertex/Velion as a premium, cutting-edge agency

### Success Metrics
- **Performance**: Lighthouse score >90 across all categories
- **Engagement**: Average session duration >2 minutes
- **Conversion**: Contact form submission rate >3%
- **Accessibility**: WCAG 2.1 AA compliance

---

## 3. Technical Stack

### Core Technologies
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS (utility-first approach)
- **Animations**: Framer Motion, GSAP
- **Smooth Scroll**: Lenis
- **Icons**: Lucide React
- **3D Graphics**: Spline (for hero section)

### Development Tools
- **Package Manager**: npm/pnpm
- **Linting**: ESLint (Next.js config)
- **Testing**: Playwright (E2E), Lighthouse (performance)
- **Version Control**: Git/GitHub
- **Deployment**: Vercel
- **Analytics**: Microsoft Clarity

### MCP Integrations
- **Notion MCP**: Task management and progress tracking
- **TestSprite MCP**: Automated testing for all features
- **Figma MCP**: Design asset extraction (on-demand)
- **Memory MCP**: Context persistence across sessions

---

## 4. Architecture Overview

### File Structure
```
/app                    # Next.js App Router pages
  /about               # About page
  /projects            # Projects listing
  /privacy             # Privacy policy
  /terms               # Terms of service
  layout.tsx           # Root layout
  page.tsx             # Home page
  error.tsx            # Error boundary
  loading.tsx          # Loading states
  not-found.tsx        # 404 page

/components            # React components
  /navbar              # Navigation components
  /ui                  # Reusable UI components
  [Feature].tsx        # Feature-specific components

/constants             # Static data and configuration
/hooks                 # Custom React hooks
/lib                   # Utility functions
/types                 # TypeScript type definitions
/assets                # Static assets (images, fonts)
/public                # Public assets
/docs                  # Documentation
/tests                 # E2E and integration tests
```

### Component Architecture
- **Server Components by default**: Minimize `use client` directives
- **Composition over inheritance**: Small, focused components
- **Functional programming**: Pure functions, declarative code
- **RORO pattern**: Receive Object, Return Object for complex functions

### State Management
- **URL state**: Next.js router for navigation state
- **Local state**: React useState for UI-only state
- **Server state**: React Server Components for data fetching
- **No global state library**: Avoid Redux/Zustand unless absolutely necessary

---

## 5. Feature Requirements

### 5.1 Navigation (Navbar)
**Status**: ✅ Implemented

**Requirements**:
- Fixed position with glassmorphism effect
- Compact mode on scroll (desktop only)
- Mobile hamburger menu with smooth transitions
- Active route highlighting
- Smooth scroll to sections
- Logo with hover zoom effect

**Components**:
- `Navbar.tsx` (main container)
- `DesktopNav.tsx` (desktop navigation)
- `MobileMenu.tsx` (mobile drawer)
- `CompactPill.tsx` (compact mode)

### 5.2 Hero Section
**Status**: ✅ Implemented

**Requirements**:
- 3D Spline animation background
- Animated headline with gradient text
- CTA buttons with hover effects
- Responsive typography
- Optimized loading (lazy load 3D)

### 5.3 Services Section
**Status**: ✅ Implemented

**Requirements**:
- Grid layout (responsive)
- Service cards with hover effects
- Icon integration
- Smooth scroll animations
- Desktop/mobile variants

### 5.4 Portfolio/Work Section
**Status**: ✅ Implemented

**Requirements**:
- Project cards with images
- Hover overlay effects
- Filter by category (future)
- Link to detailed case studies
- Lazy loading images (WebP format)

### 5.5 About Section
**Status**: ✅ Implemented

**Requirements**:
- Team introduction
- Company values/manifesto
- Statistics/metrics (CountUp animation)
- Responsive layout

### 5.6 Contact Form
**Status**: ✅ Implemented

**Requirements**:
- Form validation (client + server)
- EmailJS integration
- Success/error states
- Accessible form labels
- GDPR-compliant data handling

### 5.7 Footer
**Status**: ✅ Implemented

**Requirements**:
- Social media links
- Quick navigation
- Legal links (privacy, terms)
- Copyright notice
- Responsive grid layout

---

## 6. Design System

### Color Palette
```css
--velion-blue: #2563eb      /* Primary brand color */
--velion-black: #020202     /* Pure black */
--velion-dark: #0a0a0a      /* Dark background */
--white: #ffffff            /* Text/accents */
--gray-*: Tailwind defaults /* Neutral grays */
```

### Typography
- **Display Font**: Outfit (via Google Fonts)
- **Body Font**: Inter (via Google Fonts)
- **Brand Font**: Monument Extended (custom)

### Spacing
- Follow Tailwind's 4px base scale
- Consistent padding/margin across sections

### Breakpoints
```css
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
```

---

## 7. Performance Requirements

### Core Web Vitals Targets
- **LCP (Largest Contentful Paint)**: <2.5s
- **FID (First Input Delay)**: <100ms
- **CLS (Cumulative Layout Shift)**: <0.1

### Optimization Strategies
1. **Image Optimization**:
   - Use Next.js `<Image>` component
   - WebP format with fallbacks
   - Lazy loading below the fold
   - Responsive srcsets

2. **Code Splitting**:
   - Dynamic imports for heavy components
   - Route-based splitting (automatic with App Router)
   - Defer non-critical JavaScript

3. **Caching**:
   - Static generation where possible
   - Aggressive CDN caching (Vercel)
   - Browser caching headers

4. **Bundle Size**:
   - Tree-shaking unused code
   - Analyze bundle with `@next/bundle-analyzer`
   - Minimize third-party dependencies

---

## 8. Accessibility Requirements

### WCAG 2.1 AA Compliance
- **Keyboard Navigation**: All interactive elements accessible via keyboard
- **Screen Readers**: Proper ARIA labels and semantic HTML
- **Color Contrast**: Minimum 4.5:1 for normal text, 3:1 for large text
- **Focus Indicators**: Visible focus states on all interactive elements
- **Alt Text**: Descriptive alt text for all images
- **Form Labels**: Explicit labels for all form inputs

### Testing
- Automated: Axe-core Playwright integration
- Manual: Keyboard-only navigation testing
- Screen reader: VoiceOver (macOS) testing

---

## 9. SEO Requirements

### On-Page SEO
- **Title Tags**: Unique, descriptive titles for each page
- **Meta Descriptions**: Compelling descriptions (150-160 chars)
- **Heading Hierarchy**: Single `<h1>` per page, logical structure
- **Semantic HTML**: Use `<header>`, `<nav>`, `<main>`, `<footer>`, etc.
- **Structured Data**: JSON-LD for organization/services (future)

### Technical SEO
- **Sitemap**: Auto-generated XML sitemap
- **Robots.txt**: Proper crawl directives
- **Canonical URLs**: Prevent duplicate content
- **Open Graph**: Social media preview tags
- **Performance**: Fast load times (see section 7)

---

## 10. Testing Strategy

### Unit Tests
- Utility functions in `/lib`
- Custom hooks in `/hooks`
- Pure component logic

### Integration Tests
- Component interactions
- Form submissions
- Navigation flows

### E2E Tests (Playwright)
- Critical user journeys:
  1. Homepage → Services → Contact form submission
  2. Homepage → Projects → Project detail
  3. Mobile menu navigation
  4. Accessibility checks (Axe-core)
  5. Performance audits (Lighthouse)

### TestSprite Integration
- **Mandatory**: Run TestSprite before finalizing any feature
- **Coverage**: All interactive elements
- **Regression**: Automated on each deployment

---

## 11. Deployment & DevOps

### Hosting
- **Platform**: Vercel (optimized for Next.js)
- **Domain**: Custom domain with SSL
- **CDN**: Vercel Edge Network

### CI/CD Pipeline
1. **Push to GitHub**: Trigger Vercel build
2. **Build**: Next.js production build
3. **Tests**: Run Playwright E2E tests
4. **Lighthouse**: Performance audit
5. **Deploy**: Preview (branches) or Production (main)

### Environment Variables
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- (Add more as needed)

---

## 12. Future Enhancements

### Phase 2 (Q2 2026)
- [ ] Blog/CMS integration (Notion API or Contentful)
- [ ] Project case study pages with rich media
- [ ] Client testimonials carousel
- [ ] Multi-language support (i18n)
- [ ] Dark/light mode toggle

### Phase 3 (Q3 2026)
- [ ] Client portal (login, project tracking)
- [ ] Real-time chat support
- [ ] Advanced analytics dashboard
- [ ] A/B testing framework

### Backlog
- [ ] GraphQL API with Genql (if backend needed)
- [ ] Supabase integration (auth, database)
- [ ] AI-powered chatbot (Vercel AI SDK)
- [ ] Progressive Web App (PWA) features

---

## 13. Risks & Mitigation

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Performance degradation with 3D assets | High | Medium | Lazy load Spline, optimize models, fallback to 2D |
| Browser compatibility issues | Medium | Low | Test on major browsers, use polyfills |
| Accessibility violations | High | Medium | Automated testing (Axe), manual audits |
| SEO ranking drop | High | Low | Follow best practices, monitor Search Console |
| Third-party API downtime (EmailJS) | Medium | Low | Implement retry logic, fallback contact method |

---

## 14. Maintenance & Support

### Regular Tasks
- **Weekly**: Review analytics, check error logs
- **Monthly**: Dependency updates, security patches
- **Quarterly**: Performance audits, accessibility reviews
- **Annually**: Design refresh, feature roadmap review

### Monitoring
- **Uptime**: Vercel status monitoring
- **Errors**: Vercel Analytics + custom error tracking
- **Performance**: Lighthouse CI on each deploy
- **User Feedback**: Contact form submissions, support tickets

---

## 15. Changelog

### v1.0 (2026-01-06)
- Initial PRD creation
- Documented existing features (Navbar, Hero, Services, Portfolio, About, Contact, Footer)
- Defined technical stack and architecture
- Established performance and accessibility requirements
- Integrated MCP tools (Notion, TestSprite, Figma)
- Added Microsoft Clarity for web traffic monitoring (2026-02-03)

---

## Appendix

### Related Documents
- `/docs/architecture.md` - Detailed architecture decisions
- `/docs/component-library.md` - Component usage guide
- `/docs/api-reference.md` - API endpoints (future)
- `/docs/deployment.md` - Deployment procedures

### External Resources
- [Next.js 14 Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion API](https://www.framer.com/motion/)
- [Lenis Smooth Scroll](https://github.com/studio-freight/lenis)
