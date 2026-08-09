# Mecavolve Engineering – React Website

## 1. Project Objective

Build a **production-quality React website for Mecavolve Engineering**, using the existing demo website as the primary design and UX reference:

**Reference website:** https://evolve-mech-hub.base44.app/

The React implementation should reproduce the **overall look, feel, layout, branding, visual hierarchy, interactions, responsiveness, and user experience** of the demo while using a clean, maintainable React architecture.

The demo website is the **design reference**, not the source code to copy.

### Primary goals

- Recreate the demo website faithfully in React.
- Maintain a professional mechanical-engineering / industrial visual identity.
- Make the site fully responsive.
- Use reusable React components.
- Keep content, navigation, and service data easy to maintain.
- Avoid unnecessary complexity.
- Ensure the final implementation is production-ready.

---

## 2. Brand Details

- **Company Name:** Mecavolve Engineering
- **Tagline:** "Precision engineering, from concept to production."
- **Sub-tagline:** "Mechanical design, 3D CAD modeling, product development, and manufacturing documentation for engineering teams across the United States and United Kingdom."
- **Website:** www.mecavolve.com
- **Email:** services@mecavolve.com
- **Phone:** +1 432 293 7220
- **Address:** Ganga Trueno Business Park, 2nd Floor, New Airport Road, Viman Nagar, Pune 411014
- **Markets:** USA, UK
- **Founded:** 2020

---

## 3. Reference Website

Use this website throughout development:

```
https://evolve-mech-hub.base44.app/
```

When there is uncertainty about a visual decision, prefer the reference website over personal design assumptions. Do not redesign into a generic SaaS template.

---

## 4. Technology Stack

- React (JSX — keep existing .jsx files)
- Vite
- Tailwind CSS
- React Router DOM
- Framer Motion (subtle animations only)
- Lucide React (icons)
- EmailJS (@emailjs/browser) — keep mailer functional
- react-helmet-async (SEO)

Do not introduce additional libraries.

---

## 5. Design Tokens

Derived from the reference website:

```css
:root {
  --color-bg:       #0A0F12;   /* near-black background */
  --color-surface:  #111820;   /* card / section surfaces */
  --color-border:   #1E2A35;   /* subtle borders */
  --color-accent:   #00F5FF;   /* cyan — primary CTA accent */
  --color-text:     #FFFFFF;   /* primary text */
  --color-muted:    #8A9BB0;   /* muted / secondary text */
}
```

Tailwind config must reflect these tokens. Do not scatter arbitrary hex values in components.

---

## 6. Navigation Structure (from demo)

**Sticky navbar:** Logo left | Nav center | "Start a project" CTA right (NO top utility bar)

| Menu Item  | Dropdown Content |
|------------|-----------------|
| Home       | — |
| Services   | **Design & Modeling:** Mechanical Design, 3D CAD & Machine Design, Product Design · **Specialist:** Sheet Metal & Structural, Reverse Engineering, GD&T Implementation, Prototyping · **Documentation:** Manufacturing Drawings, Assembly Docs, Plant Equipment, Conveyor Systems, Custom Solutions |
| Solutions  | Case Studies, Project Estimator, Client Portal, Client Onboarding |
| Portfolio  | — |
| Company    | About Us, Our Process, Industries, Team, Careers, Design Philosophy |
| Resources  | Resources, Testimonials, Engineering Standards, Technology Stack, Privacy Center |
| FAQ        | — |
| Contact    | — |

---

## 7. Pages & Routes

```
/                  → Home
/services          → Services
/portfolio         → Portfolio
/about             → About Us
/process           → Our Process
/industries        → Industries
/team              → Team
/careers           → Careers
/philosophy        → Design Philosophy
/case-studies      → Case Studies
/project-estimator → Project Estimator
/client-portal     → Client Portal
/onboarding        → Client Onboarding
/resources         → Resources
/testimonials      → Testimonials
/standards         → Engineering Standards
/tech-stack        → Technology Stack
/privacy-center    → Privacy Center
/faq               → FAQ
/contact           → Contact
/404               → Not Found
```

---

## 8. Home Page Sections (in order)

1. **Hero** — Dark bg, H1 "Precision engineering, from concept to production.", sub-tagline, CTAs: "Start a project" (cyan) + "Explore services" (outline), hero image (CAD mechanical assembly)
2. **About Intro** — "An extension of your engineering team." with stats: Founded 2020 | US + UK | 12+ Core capabilities | 100% Production-focused
3. **Capabilities** — Numbered list 01–04: Mechanical Design Engineering, 3D CAD Modeling & Machine Design, Product Design & Development, Manufacturing Drawings
4. **Recent Projects** — 3-card grid with image, category tag, title, short description
5. **CTA Banner** — "Ready to bring your concept to production?" + "Start a project" button
6. **Footer**

---

## 9. Services

### Design & Modeling
- Mechanical Design
- 3D CAD & Machine Design
- Product Design

### Specialist
- Sheet Metal & Structural
- Reverse Engineering
- GD&T Implementation
- Prototyping

### Documentation
- Manufacturing Drawings
- Assembly Docs
- Plant Equipment
- Conveyor Systems
- Custom Solutions

Data lives in `src/data/services.js`.

---

## 10. Portfolio Projects

- **Aerospace Lattice Component** — Product Development
- **Automated Handling Cell** — Machine Design
- **Precision Rotor Assembly** — Mechanical Design

Data lives in `src/data/projects.js`.

---

## 11. Contact Page

Keep EmailJS mailer and file upload fully functional. Form fields: Name, Email, Company, Phone, Service (dropdown), Project Details, File upload. Contact details from Brand Details above.

---

## 12. Footer

Four columns: Logo+tagline+markets | Solutions links | Company links | Resources links
Bottom bar: © 2026 Mecavolve Engineering · Founded 2020 · US & UK

---

## 13. Visual Style Rules

- Background: #0A0F12 (dark near-black) — NOT navy blue
- Accent: #00F5FF cyan — NOT orange
- Font: Inter or system sans-serif
- Cards: #111820 bg, #1E2A35 border, minimal radius
- Numbered capability items (01, 02, 03...)
- Section overline label + large H2 pattern (e.g. "About Mecavolve" / "An extension of your engineering team.")
- No excessive gradients, glassmorphism, cartoon illustrations, or heavy shadows

---

## 14. Current File Structure

### Pages (`src/pages/`)
- `HomePage.jsx` — Home page with all sections
- `ServicesPage.jsx` — Full services listing
- `PortfolioPage.jsx` — Portfolio projects
- `AboutPage.jsx` — About Us
- `ProcessPage.jsx` — Our Process
- `IndustriesPage.jsx` — Industries served
- `TeamPage.jsx` — Team
- `CareersPage.jsx` — Careers
- `PhilosophyPage.jsx` — Design Philosophy
- `CaseStudiesPage.jsx` — Case Studies
- `ProjectEstimatorPage.jsx` — Project Estimator
- `ClientPortalPage.jsx` — Client Portal
- `OnboardingPage.jsx` — Client Onboarding
- `ResourcesPage.jsx` — Resources
- `TestimonialsPage.jsx` — Testimonials
- `StandardsPage.jsx` — Engineering Standards
- `TechStackPage.jsx` — Technology Stack
- `PrivacyCenterPage.jsx` — Privacy Center
- `FAQPage.jsx` — FAQ
- `ContactPage.jsx` — Contact (EmailJS)
- `NotFoundPage.jsx` — 404
- `legal/LegalPage.jsx` — Legal

### Home Components (`src/components/home/`)
- `Hero.jsx`
- `CTABanner.jsx`
- `HowItWorks.jsx`
- `ServicesGrid.jsx`
- `Testimonials.jsx`
- `WhyChooseUs.jsx`

### Layout Components (`src/components/layout/`)
- `Layout.jsx` — Wraps all pages (no utility bar)
- `Navbar.jsx` — Sticky navbar with mega-menu
- `Footer.jsx` — Four-column footer

### UI Components (`src/components/ui/`)
- `AnimatedSection.jsx`
- `ChatWidget.jsx`
- `CookieConsent.jsx`
- `JsonLd.jsx`
- `PageHero.jsx`
- `ScrollToTop.jsx`
- `SectionHeader.jsx`
- `SEO.jsx`

### Data Files (`src/data/`)
- `services.js` — All service definitions
- `projects.js` — Portfolio projects
- `industries.js` — Industries data
- `siteData.js` — Shared site configuration

### Public Files (`public/`)
- `mail.php` — PHPMailer contact form handler (Mecavolve)
- `cookie-notify.php` — Cookie consent notification handler (Mecavolve)
- `robots.txt` — SEO robots file (www.mecavolve.com)
- `sitemap.xml` — Sitemap (www.mecavolve.com routes)
- `.htaccess` — Apache config
- `images/` — Project/portfolio images
- `phpmailer/` — PHPMailer library files

---

## 15. Acceptance Criteria

- [ ] `npm run build` succeeds with no errors
- [ ] All branding is Mecavolve (no legacy references anywhere)
- [ ] Colors match demo (#0A0F12 bg, #00F5FF accent)
- [ ] Navbar matches demo structure (no utility bar, mega-menu Services, dropdowns)
- [ ] Home page sections match demo layout
- [ ] Services page shows all Mecavolve services
- [ ] Portfolio shows 3 featured projects
- [ ] Contact form with EmailJS works
- [ ] All routes resolve — no dead links
- [ ] Fully responsive — mobile hamburger works
- [ ] No console errors, no horizontal scroll
