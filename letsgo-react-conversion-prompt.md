# React Conversion Prompt — LETS GO LIMES LTD Website

## OBJECTIVE

Convert the attached four HTML files (index.html, about.html, services.html, contact.html) into a production-grade React application using Vite + React + React Router DOM. The conversion must be pixel-perfect — do NOT change any styling, spacing, colors, fonts, animations, content, or layout. The goal is a 1:1 visual match with a clean React component architecture.

The four attached HTML files are the SINGLE SOURCE OF TRUTH. Every pixel, every color, every animation, every word of content comes from them.

---

## TECH STACK

- **Vite** as the build tool
- **React 18+** (functional components, hooks only)
- **React Router DOM v6** for page routing
- **Plain CSS** — no Tailwind, no CSS-in-JS, no styled-components, no CSS modules. Use standard CSS files with one per component. Scope styles using unique class name prefixes per component to avoid collisions.
- **Google Fonts** — DM Sans (body) + Plus Jakarta Sans (headings/display) loaded via index.html
- **No Framer Motion, no GSAP, no animation libraries** — all animations are pure CSS transitions and @keyframes, already defined in the HTML files

---

## ROUTING STRUCTURE

```
/            → HomePage
/about       → AboutPage
/services    → ServicesPage (Events & Services)
/contact     → ContactPage
```

Use `<BrowserRouter>`, `<Routes>`, and `<Route>` from react-router-dom. All internal links must use `<Link>` or `<NavLink>` from react-router-dom — no `<a href>` for internal navigation. External links (mailto:, tel:, company number) remain as `<a>` tags.

When navigating between pages, scroll to the top of the page. Implement a `ScrollToTop` component that listens to route changes and calls `window.scrollTo(0, 0)`.

For anchor links on the home page (e.g., #events, #planning), use smooth scrolling with `document.getElementById().scrollIntoView({ behavior: 'smooth' })`. When navigating from other pages to a home page section, navigate to `/` first, then scroll to the section after the page renders. Handle this with `useNavigate`, `useLocation`, and `useEffect`.

---

## FOLDER & FILE STRUCTURE

```
src/
├── App.jsx
├── App.css                          ← CSS variables only (:root block)
├── main.jsx
├── index.css                        ← Global resets, body styles, font imports, shared classes (.reveal, .btn, etc.)
│
├── hooks/
│   └── useReveal.js                 ← Custom IntersectionObserver hook for scroll animations
│
├── components/
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   │
│   ├── MobileMenu/
│   │   ├── MobileMenu.jsx
│   │   └── MobileMenu.css
│   │
│   ├── Footer/
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   │
│   ├── ScrollToTop/
│   │   └── ScrollToTop.jsx
│   │
│   ├── PageHero/
│   │   ├── PageHero.jsx             ← Shared dark page hero used by About, Services, Contact
│   │   └── PageHero.css
│   │
│   └── ui/
│       ├── SectionLabel.jsx         ← Reusable section label (gold dash + uppercase text)
│       └── SectionLabel.css
│
├── pages/
│   ├── Home/
│   │   ├── HomePage.jsx
│   │   ├── HomePage.css
│   │   └── sections/
│   │       ├── Hero/
│   │       │   ├── Hero.jsx
│   │       │   └── Hero.css
│   │       ├── EventsSection/
│   │       │   ├── EventsSection.jsx
│   │       │   └── EventsSection.css
│   │       ├── PlanningSection/
│   │       │   ├── PlanningSection.jsx
│   │       │   └── PlanningSection.css
│   │       └── CtaSection/
│   │           ├── CtaSection.jsx
│   │           └── CtaSection.css
│   │
│   ├── About/
│   │   ├── AboutPage.jsx
│   │   ├── AboutPage.css
│   │   └── sections/
│   │       ├── StorySection/
│   │       │   ├── StorySection.jsx
│   │       │   └── StorySection.css
│   │       └── ValuesSection/
│   │           ├── ValuesSection.jsx
│   │           └── ValuesSection.css
│   │
│   ├── Services/
│   │   ├── ServicesPage.jsx
│   │   ├── ServicesPage.css
│   │   └── sections/
│   │       ├── ServicesAccordion/
│   │       │   ├── ServicesAccordion.jsx
│   │       │   ├── ServicesAccordion.css
│   │       │   └── ServiceItem.jsx
│   │       ├── StagesSection/
│   │       │   ├── StagesSection.jsx
│   │       │   └── StagesSection.css
│   │       └── CtaSection/
│   │           ├── ServicesCtaSection.jsx
│   │           └── ServicesCtaSection.css
│   │
│   └── Contact/
│       ├── ContactPage.jsx
│       ├── ContactPage.css
│       └── sections/
│           └── ContactSection/
│               ├── ContactSection.jsx
│               └── ContactSection.css
│
└── data/
    ├── heroShowcaseData.jsx         ← Array of showcase cards for home hero (icon JSX, title, description)
    ├── eventPillsData.js            ← Array of event pill label strings
    ├── planningStepsData.jsx         ← Array of {number, icon JSX, title, description}
    ├── servicesData.jsx              ← Array of {icon JSX, title, content, defaultOpen?}
    ├── stagesData.js                 ← Array of {title, description}
    ├── checklistData.jsx             ← Array of {icon JSX, title, description}
    └── valuesData.jsx                ← Array of {icon JSX, label}
```

---

## CRITICAL CSS RULES

### Global CSS Variables (App.css)

Extract ALL CSS variables from the `:root` block in the original HTML files. These must be defined globally and referenced in every component CSS file. Here are the exact values — do not change them:

```css
:root {
  --white: #FFFFFF;
  --cream: #FBF8F1;
  --cream-light: #FEFCF7;
  --cream-mid: #F3EDE0;
  --cream-dark: #E8DFCD;
  --text-dark: #1A2E23;
  --text-medium: #3D5347;
  --text-grey: #6B7F73;
  --text-light: #8FA396;
  --green-50: #EFF6F1;
  --green-100: #D4E8DA;
  --green-200: #A8D1B4;
  --green-400: #4A9B6A;
  --green-500: #2D7A4F;
  --green-600: #1F5E3A;
  --green-700: #1B4D30;
  --green-800: #163D27;
  --green-900: #1A2E23;
  --gold-100: #FDF3DB;
  --gold-200: #F5E0A8;
  --gold-300: #E8C96D;
  --gold-400: #D4AD3C;
  --gold-500: #BF9A2E;
  --gold-600: #A68425;
  --gradient-hero: linear-gradient(170deg, #1A2E23 0%, #163D27 50%, #1B4D30 100%);
  --gradient-green: linear-gradient(135deg, #2D7A4F 0%, #1F5E3A 50%, #1B4D30 100%);
  --gradient-gold: linear-gradient(135deg, #D4AD3C 0%, #BF9A2E 100%);
  --shadow-sm: 0 1px 3px rgba(26, 46, 35, 0.04), 0 1px 2px rgba(26, 46, 35, 0.06);
  --shadow-md: 0 4px 16px rgba(26, 46, 35, 0.06), 0 2px 4px rgba(26, 46, 35, 0.04);
  --shadow-lg: 0 12px 40px rgba(26, 46, 35, 0.08), 0 4px 12px rgba(26, 46, 35, 0.04);
  --shadow-green: 0 8px 32px rgba(45, 122, 79, 0.25);
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-xl: 28px;
  --font-body: 'DM Sans', sans-serif;
  --font-display: 'Plus Jakarta Sans', sans-serif;
}
```

### CSS Per Component

Each component gets its own CSS file. Copy the exact CSS from the HTML files into the corresponding component CSS files. Do not simplify, rename, or refactor the CSS class names — keep them identical to the originals.

### Responsive Breakpoints

The responsive breakpoints must remain exactly:
- `1100px` — mobile menu appears, nav links hide, layout adjustments
- `900px` — contact page grid stacks to single column
- `768px` — single column layouts, mobile spacing, timeline stacks vertically
- `480px` — minor spacing adjustments

---

## COMPONENT IMPLEMENTATION DETAILS

### Navbar.jsx
- Fixed position, dark glassmorphism background (`rgba(26, 46, 35, 0.85)` with backdrop-filter)
- Adds `.scrolled` class when `window.scrollY > 20` (use useEffect + useState)
- Contains 4 nav links: Home, About, Events & Services, Contact
- Use `<NavLink>` from react-router-dom with `className` callback to apply `.active` class
- NO CTA buttons in the navbar
- The hamburger toggle button is only visible below 1100px
- Hamburger toggles the MobileMenu component
- All nav text is white/light — this is a dark navbar on every page
- Logo has "LG" in a green gradient square with a gold dot in the top-right corner

### MobileMenu.jsx
- Receives `isOpen` and `onClose` props from parent layout
- **Dark green panel** (`var(--green-900)`) — NOT cream/white like MerchMarket
- Panel slides in from the right (translateX transition)
- Blurred dark backdrop behind it
- 4 nav links with staggered entrance animation (CSS transition-delay per item)
- Gold text for active state and hover states
- Arrow SVGs on each link
- Footer section at bottom with tagline and email (gold link)
- Closes on: backdrop click, link click, Escape key, window resize above 1100px
- Locks body scroll when open (`document.body.classList.add('menu-open')`)
- Hamburger icon animates to X when active (three spans with rotation transforms)
- Second bar is shorter (width: 65%) for a refined look

### PageHero.jsx (shared component for About, Services, Contact)
- Receives props: `badge` (string), `title` (string/JSX with .accent span), `subtitle` (string)
- Dark background with gradient, grid pattern overlay, gold radial gradient blob
- Badge with pulsing gold dot
- fadeUp animations with staggered delays
- Used by About ("Our Story"), Services ("Events & Services"), and Contact ("Get In Touch")

### Footer.jsx
- Consistent across all four pages — identical HTML and CSS
- Dark green background (`var(--green-900)`)
- Three-column grid: brand description (left), Navigate links (center), Get in Touch (right)
- Navigate column contains exactly 4 links: Home, About, Events & Services, Contact
- Get in Touch column: email, phone, company number
- Gold hover states on all links
- Bottom bar with copyright and email
- Use `<Link>` for internal routes, `<a>` for email/phone/external

---

## PAGE-SPECIFIC COMPONENT DETAILS

### HOME PAGE

**Hero.jsx**
- Dark background with gradient, grid pattern overlay, gold/green radial gradient blobs
- Two-column layout: left content, right showcase cards
- Left: badge with pulsing gold dot, h1 with `.accent` span (gold color), description paragraph, gold CTA button linking to /contact
- Right: showcase cards in a 2-2-1 grid (two rows of two, one full-width row)
  - Each card has: gold icon container, title, short description
  - Full-width bottom card uses flex-row layout with icon + text side by side
  - Cards have gold bottom-edge accent bars on hover
  - Glass-style dark cards (`rgba(255, 255, 255, 0.04)` background)
- fadeUp animations with staggered delays

**EventsSection.jsx**
- Cream background
- Two-column layout: left text, right flowing pills
- Left: section label, title with `.accent`, two description paragraphs, gold-bordered italic pull quote
- Right: wrapping pill tags with gold dots — round `border-radius: 100px`
- Pills lift and change color on hover, gold dot scales up
- Map pills from `eventPillsData.js`

**PlanningSection.jsx**
- Dark green background (`var(--green-900)`)
- Two-column layout: left text, right numbered vertical timeline
- Left: gold section label, white title with gold `.accent`, description, gold-bordered pull quote
- Right: 6 numbered steps (`01` through `06`) running vertically
  - Gold gradient connecting line on the left (via ::before pseudo-element)
  - Each step: gold numbered circle (48px) + title + description to the right
  - Numbers fill gold on hover with glow effect
- Map steps from `planningStepsData.jsx`

**CtaSection.jsx**
- Cream background, centered text
- Section label, title with `.accent`, gold divider line (48px), bold quote, sub-text, green CTA button linking to /contact

### ABOUT PAGE

**StorySection.jsx**
- Cream background, single-column editorial layout, max-width 820px centered
- Section label, title with `.accent`
- Three story paragraphs separated by subtle border-bottom dividers
- Bold text (`<strong>`) within paragraphs highlights key phrases in darker color
- Standalone highlight card: white background, cream border, gold left-edge accent bar (4px), bold display-font text with `.accent` span
- No cards, no grids — pure editorial prose

**ValuesSection.jsx**
- Dark green background with gold/green radial gradient blobs
- Centered layout, max-width 900px
- Gold section label, white title with gold `.accent`
- Five values in a single horizontal row separated by vertical dividers (`border-right`)
- Each value: gold icon container (48px, `rgba(212, 173, 60, 0.1)` background), label text below
- Each value has a DISTINCT icon (speech bubble, checkmark, clock, magnifying glass, shield) — NOT the same icon repeated
- Gold divider line below values
- Closing paragraph with `<strong>` emphasis
- Green CTA button linking to /contact
- Map values from `valuesData.jsx`
- On mobile (768px): grid switches to 2-column, then 1-column at 480px, with `border-bottom` replacing `border-right`

### SERVICES PAGE

**ServicesAccordion.jsx + ServiceItem.jsx**
- Cream background
- Two-column layout: left text, right accordion
- Left: section label, title with `.accent`, description, gold-bordered italic note
- Right: 6-item accordion with single-open behavior
- **Weddings is open by default on page load**
- Each accordion header: green icon container (48px) + title + chevron arrow
  - Icon container fills solid green when active, icon turns white
  - Chevron rotates 180° when open
  - Title turns green when active
- Expanded content: indented past the icon (padding-left: 66px), paragraph text
- Use `useState` to track which item index is open (default: 0 for Weddings)
- Use `useRef` to measure scrollHeight for dynamic max-height animation
- Map from `servicesData.jsx`

**StagesSection.jsx**
- Dark green background
- Centered header: gold section label, white title with gold `.accent`, description
- Horizontal 4-node timeline:
  - Gold gradient connecting line via ::before pseudo-element
  - Each node: outer dot ring (34px, `rgba(212, 173, 60, 0.12)` background + border) with inner solid gold dot (10px)
  - Title and description below each dot
  - On hover: outer ring fills gold, inner dot turns dark green, glow shadow
- **CRITICAL MOBILE (768px):** timeline stacks vertically
  - Grid switches to single column
  - Items become flex-row (dot left, text right)
  - Connecting line moves to left side (vertical)
  - Dots must keep `flex-shrink: 0; min-width: 34px; min-height: 34px` to prevent oval distortion
  - Line position: `left: 17px` to center through dots
- Map from `stagesData.js`

**ServicesCtaSection.jsx**
- Cream background, centered
- Section label, title with `.accent`, gold divider line, quote, sub-text, green CTA button linking to /contact

### CONTACT PAGE

**ContactSection.jsx**
- Cream background, single section below the hero
- Two-column grid: left checklist, right contact card
- **Left — Checklist:**
  - Section label, title with `.accent`, description paragraph
  - 5 checklist items vertically stacked with border-bottom dividers
  - Each item: gold icon container (40px, `var(--gold-100)` background) + title + description
  - Icons are all DISTINCT (star, calendar, pin, people, checkmark)
  - Gold-bordered italic closing note at bottom
  - Map from `checklistData.jsx`
- **Right — Dark green contact card:**
  - Sticky positioning (`position: sticky; top: 100px`) — unsticks at 900px breakpoint
  - Dark green background (`var(--green-900)`) with gold/green radial gradient blobs
  - Gold "Reach Out" label, white title
  - Two contact action cards: Email and Phone
    - Each: gold icon container + uppercase label + gold contact value
    - Tappable `<a>` tags (mailto: and tel:)
    - Shift right on hover
  - Animated gold dot group with "We respond as soon as possible"
  - Company details at bottom in subtle text (separated by border-top)

---

## SVG ICONS

All SVG icons are inline in the original HTML. Keep them inline in JSX — do NOT convert to a separate icon system or import from a library. Copy them exactly, converting HTML attributes to JSX syntax:
- `stroke-width` → `strokeWidth`
- `stroke-linecap` → `strokeLinecap`
- `stroke-linejoin` → `strokeLinejoin`
- `viewBox` stays as `viewBox`

For data files (servicesData.jsx, valuesData.jsx, etc.), store SVG as JSX elements.

---

## SCROLL-TRIGGERED REVEAL ANIMATIONS

Implement with a custom hook:

```jsx
import { useEffect, useRef, useState } from 'react';

export function useReveal(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px', ...options });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return [ref, isVisible];
}
```

Apply in components:
```jsx
const [ref, isVisible] = useReveal();
<div ref={ref} className={`reveal ${isVisible ? 'visible' : ''}`}>
```

The `.reveal` and `.visible` CSS classes must match the originals exactly:
```css
.reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: all 0.7s cubic-bezier(0.16, 1, 0.3, 1);
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

Delay classes `.reveal-delay-1` through `.reveal-delay-6` must also be preserved.

---

## LAYOUT STRUCTURE

```jsx
// App.jsx
<BrowserRouter>
  <ScrollToTop />
  <Navbar isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
  <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/services" element={<ServicesPage />} />
    <Route path="/contact" element={<ContactPage />} />
  </Routes>
  <Footer />
</BrowserRouter>
```

The Navbar, MobileMenu, and Footer render on every page. The mobile menu state (isOpen) lives in App.jsx and is passed down.

---

## KEY DESIGN DETAILS TO PRESERVE

1. **Color palette is green + gold + cream** — NOT purple like MerchMarket. Every color reference in the CSS uses the green/gold/cream variables defined above.
2. **Navbar is ALWAYS dark** on every page — dark green glassmorphism with white text and gold underlines. It does NOT change between pages.
3. **Mobile menu panel is dark green** (`var(--green-900)`) — NOT white/cream.
4. **Logo** has "LG" text inside a green gradient square with a small gold dot in the top-right corner (via ::after pseudo-element). The logo text reads "LETS GO LIMES" with "LIMES" in green-400.
5. **Page hero** on About, Services, and Contact pages is dark with a grid pattern overlay — same treatment as the home hero but centered text, no side content.
6. **All CTA buttons across all pages link to /contact** — there is no other action on the site.
7. **Gold divider lines** (48px wide, 3px tall) appear before CTA sections as visual breaks.
8. **Pull quotes** use gold left-border (3px) with italic text — appear on Home (events section, planning section) and About (story section).
9. **The highlight card** on the About story section has a 4px gold LEFT edge (via ::before), NOT a top edge.
10. **The services accordion** on the Services page has Weddings open by default (index 0).
11. **The contact card** on the Contact page is sticky until 900px breakpoint.
12. **The stages timeline** on Services page is horizontal on desktop, stacks vertically on mobile with dots maintaining `min-width: 34px; min-height: 34px; flex-shrink: 0` to prevent oval distortion.

---

## WHAT NOT TO CHANGE

- Do NOT change any colors, font sizes, spacing, padding, margins, or border-radius values
- Do NOT change any content or copy text
- Do NOT add any new sections, elements, or features
- Do NOT use Tailwind CSS or any utility-class framework
- Do NOT use any icon library (Lucide, Heroicons, etc.) — keep inline SVGs
- Do NOT use Framer Motion, GSAP, or any animation library — pure CSS only
- Do NOT change the responsive breakpoints
- Do NOT simplify or merge CSS classes
- Do NOT change animation timing, easing curves, or delay values
- Do NOT add TypeScript — use plain JSX
- Do NOT add any state management library — useState and useEffect are sufficient
- Do NOT use CSS modules — use plain CSS files imported into components

---

## REFERENCE FILES

The four source HTML files are attached. They contain ALL the CSS, HTML structure, content, SVG icons, and JavaScript behavior. The React app must produce an identical visual and interactive result.

- `index.html` — Home page (dark hero with showcase cards, events pills section, dark planning timeline section, CTA)
- `about.html` — About page (dark hero, editorial story section, dark values + CTA section)
- `services.html` — Events & Services page (dark hero, services accordion section, dark stages timeline section, CTA)
- `contact.html` — Contact page (dark hero, two-column contact section with checklist + dark contact card)
