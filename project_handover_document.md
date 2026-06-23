# Project Handover Document: THE HEAVEN WORKS Landing Page

This document provides a comprehensive overview of the design architecture, responsive rules, styling variables, component layout, and scripts used in the landing page project for **THE HEAVEN WORKS**. It is written to serve as an exhaustive reference for any senior developer or designer onboarding onto the project.

---

## 1. Project Overview

*   **Project Name:** THE HEAVEN WORKS Landing Page
*   **Business Type:** Luxury Interior Design & Architecture Studio
*   **Purpose of Website:** High-end digital presence and lead generation studio website. Showcases selected premium interior design portfolios, outlines specialized design services, describes the project journey (process), introduces the studio/founder, and captures design inquiries.
*   **Target Audience:** High-net-worth individuals (HNWIs) seeking editorial-grade residential interiors (villas, penthouses, luxury bedroom/living spaces), high-end modular kitchens, and premium commercial/corporate office designs.
*   **Primary Goals:**
    1.  Project a premium, editorial, luxury architectural brand aesthetic.
    2.  Provide a flawless, highly interactive user experience with micro-animations.
    3.  Engage and convert visitors via a custom, fully validated private design consultation form.
    4.  Deliver perfect responsive functionality from mobile viewports up to large desktop monitors.

---

## 2. Business Information

*   **Company Name:** THE HEAVEN WORKS
*   **Brand Positioning:** Timeless luxury, architectural precision, thoughtful space planning, and bespoke material execution.
*   **Founder:** Simran Saini
*   **Services Offered:** Space Planning, 3D Design & Visualization, Modular Furniture Design, False Ceiling & Lighting, Material Selection, and Turnkey Complete Interior Design.
*   **Contact Information:**
    *   **Phone / WhatsApp:** +91 98765 43210 (WhatsApp Link: `https://wa.me/919876543210`)
    *   **Email:** hello@theheavenworks.com
    *   **Studio Address:** Civil Lines, Kanpur, Uttar Pradesh, India
    *   **Working Hours:** Monday – Saturday, 10:00 AM – 7:00 PM
    *   **Primary Domain:** `https://theheavenworks.com` (Simulated in Schema metadata)
*   **Social Channels:**
    *   **Instagram:** `https://www.instagram.com/theheavenworks`
    *   **Facebook:** `https://www.facebook.com/theheavenworks`
    *   **Pinterest:** `https://www.pinterest.com/theheavenworks`
    *   **LinkedIn:** `https://linkedin.com/company/theheavenworks`
    *   **YouTube:** `https://youtube.com/theheavenworks`

---

## 3. Website Structure

The site is built as a highly responsive single-page landing page featuring anchors with smooth scrolling:

1.  **Transparent Luxury Navbar:** Fixed top navigation bar. Transforms to a frosted dark glass background with a bottom border when scrolled past 80px.
2.  **Mobile Navigation Drawer:** Slide-in right panel overlay for viewports under 992px. Accessible via hamburger toggle, complete with focus trapping and ESC close events.
3.  **Hero Slider Section (`#hero-section`):** A fullscreen slide rotation of 5 luxury spaces with subtle Ken Burns zoom animations, custom typewriter badge intro, title text reveals, and stacked/inline call-to-actions.
4.  **Featured Projects Section (`#projects`):** Seamless infinite horizontal marquee carousel containing 8 project cards with a 9:16 aspect ratio. Pause-on-hover on desktop, drag-swipe capabilities on mobile.
5.  **Services Section (`#services`):** Split layout. Desktop shows active items synchronizing text descriptions and visual images on hover. Mobile converts this into an accordion where headers are tapped to expand text content and image blocks.
6.  **Process Section (`#process`):** Apple-style sticky storytelling. Desktop features sticky left visual panels that cross-fade as steps are scrolled past on the right. Mobile uses a simple stacked layout of steps, each containing descriptive text and matching media.
7.  **About Section (`#about`):** Editorial multi-column design. Features introduction headers, a founder's note block, and a founder portrait (Simran Saini) which acts as a sticky vertical asset on desktop. Animated via scroll reveal fades.
8.  **Contact Section (`#contact`):** Dual column block. Left side details studio contacts and WhatsApp links alongside a founder's quote block. Right side features a luxury, client-validated interactive booking form.
9.  **Footer Section (`#site-footer`):** Four-column layout consisting of brand information, quick links, contact list with aligned SVG icons, and social connection links.

---

## 4. Complete Section Breakdown

### Navbar (`.navbar`)
*   **Purpose:** Branding link, page navigation links, and primary Call-To-Action entrypoint ("Book Consultation").
*   **Layout Structure:** Logo container (left), unordered list of anchor links (center), button anchor (right), toggle button (far right, mobile only). Uses flex alignment inside a `1400px` max-width container with inline padding.
*   **CTAs:** "Book Consultation" redirects to the `#contact` section anchor.
*   **Important Design Decisions:**
    *   Remains transparent with no borders at the page top to prevent visual interference with background imagery.
    *   Transitions to `.navbar--scrolled` past `window.scrollY > 80` adding `--color-glass-bg` (`rgba(23, 23, 23, 0.85)`) with a blur filter (`blur(20px)`) and a bottom border.
    *   Height is responsive: Mobile (`64px`), Tablet (`72px`), Laptop (`80px`), Desktop (`88px`).

### Hero Section (`.hero`)
*   **Purpose:** High-impact initial impression. Immerses visitors in the visual quality of the studio.
*   **Layout Structure:**
    *   Absolute bottom container wrapping 5 slides.
    *   Dual overlay filters: `.hero__overlay` (light dark wash) and `.hero__vignette` (radial edge shadow) for text readability.
    *   `.hero__bottom-gradient` to blend the dark viewport edges into the next white section.
    *   `.hero__content` wrapper holding the typewriter badge, heading lines, subtext, and action buttons.
*   **Content Hierarchy:**
    1.  Badge: Intro text with cursor blink.
    2.  Main Heading: Multi-line reveal text.
    3.  Subheading: Elegant descriptive paragraph.
    4.  Button Row: Primary ("Start Your Project") and Secondary ("View Portfolio").
    5.  Slider indicators: Active dots pagination panel.
*   **CTAs:** "Start Your Project" links to `#contact`; "View Portfolio" links to `#projects`.
*   **Important Design Decisions:**
    *   Height set to `100svh` on mobile to prevent dynamic layout jumps caused by address bar movements.
    *   Typewriter text cycles: `LUXURY INTERIOR DESIGN STUDIO` -> `BESPOKE RESIDENTIAL INTERIORS` -> `TIMELESS ARCHITECTURAL SPACES`.
    *   Heading lines are wrapped in mask boundaries (`.hero__title-line`) with absolute translate transitions to create elegant reveal animations on page load.

### Featured Projects Section (`.projects-section`)
*   **Purpose:** Display recent residential and commercial works.
*   **Layout Structure:**
    *   Text header block setting up the context.
    *   `.projects-marquee-container` hosting a full-width track (`.projects-marquee-track`) containing `.projects-marquee-inner` cards.
*   **Content Hierarchy:** Horizontal layout. Card displays: Image wrapper -> Image -> Bottom overlay -> Category subtitle -> Project name title.
*   **Important Design Decisions:**
    *   No border radius (sharp architectural corners) to match modern editorial styles.
    *   Cards scale on viewport size: Mobile fits `2` cards, Tablet fits `3`, Laptop fits `4.5`, Large Desktop fits `5.5` columns.
    *   Marquee continuously moves at a speed of `0.065px` per millisecond. Duplicates DOM structure to facilitate seamless looping.
    *   Card overlays and text content are hidden on desktop, sliding up into view and zooming the background image slightly (`scale(1.05)`) only when hovered.

### Services Section (`.services-section`)
*   **Purpose:** Highlight key capabilities.
*   **Layout Structure:**
    *   Section header with subtitle, title, and descriptive paragraph.
    *   `.services-showcase` container.
*   **Content Hierarchy:**
    *   **Mobile/Tablet:** Vertical accordion list. Tapping a header expands the text details and reveals an inline image preview (`.service-mobile-media`).
    *   **Desktop (>= 1024px):** Split panel. Left side is a list of services with numbered indices. Right side is a sticky block containing the active service image wrapper and description block. Hovering a service switches the active image and text.
*   **Important Design Decisions:**
    *   Accordion content uses `max-height` transitions (`0` to `550px`) for smooth animations without layout jumps.
    *   Active service on desktop transitions with a micro-fade and scale shift.

### Process Section (`.process-section`)
*   **Purpose:** Demystify the design lifecycle and explain project stages.
*   **Layout Structure:**
    *   Header title.
    *   `.process-journey` column layout.
*   **Content Hierarchy:**
    *   **Mobile/Tablet:** Simple vertical stack of steps. Each step includes a large faded step number, title, paragraph, and mobile preview image.
    *   **Desktop (>= 1024px):** Split grid (45% left, 55% right). Left side is a sticky block containing desktop-sized step images. Right side features scrolling step text blocks. As a step scrolls into the active viewport trigger area, its corresponding image fades in on the left sticky frame.
*   **Important Design Decisions:**
    *   Uses `IntersectionObserver` with custom, responsive viewport root margins (e.g., `-30% 0px -45% 0px` on desktop) to detect active steps.
    *   Active steps highlight their typography to solid black while fading inactive ones to a light gray color.

### About Section (`.about-section`)
*   **Purpose:** Introduce Simran Saini and build human trust.
*   **Layout Structure:** Split grid on desktop (1.25fr left text, 0.75fr right image). Column stacks on mobile.
*   **Content Hierarchy:**
    *   Left Column: Header subtitle, large serif main heading, description paragraph, founder's story block.
    *   Right Column: Portrait image wrapper with a subtle border radius (`10px`). Sticky behavior on desktop.
*   **Important Design Decisions:**
    *   Section uses a clean white background (`#FFFFFF`) with dark gray and black typography (`#111111`) to create a high-contrast editorial grid feel.
    *   Uses scroll reveal selectors (`.about-reveal`) that trigger fade-up transformations as they enter the screen.

### Contact Section (`.contact-section`)
*   **Purpose:** Capture client inquiries.
*   **Layout Structure:** Dual column grid. Left: Contact directory list. Right: Consultation form wrapper.
*   **Content Hierarchy:**
    *   Left: Phone, WhatsApp, Email, Studio location, Working hours items, and an italicized quote from founder Simran Saini.
    *   Right: Fields (Name, Phone, Email, Project Type select, Project Budget select, Location text, Details textarea).
*   **CTAs:** "Book Consultation" submit button.
*   **Important Design Decisions:**
    *   High-contrast inputs with borders and dark text to ensure high readability.
    *   Dropdown arrow replaced with a custom inline SVG chevron that rotates on focus.
    *   Uses real-time validation (on blur and submit). Invalid fields show inline red borders and fade in assistive error messages under the field.

### Footer Section (`.site-footer`)
*   **Purpose:** Brand sign-off, accessibility links, utility links.
*   **Layout Structure:** 4-column layout (`1.25fr 0.75fr 1fr 1fr`). Column 1: Brand & Logo; Column 2: Quick links; Column 3: Contact details list with SVGs; Column 4: Social icons row. Centered copyright bottom row.
*   **Important Design Decisions:**
    *   Uses a dark background (`#111111`) to visually frame the bottom of the landing page.
    *   Social icons are enclosed in transparent frames, sliding up 4px and fading to full white on hover.

---

## 5. Design System

### Color Palette
*   **Dark Themes (Hero, Footer, Navbar scrolled, Scrollbars):**
    *   Primary Background: `#171717` (Used as the core dark value)
    *   Glass Background: `rgba(23, 23, 23, 0.85)`
    *   Primary Text: `#FFFFFF`
    *   Secondary Text: `rgba(255, 255, 255, 0.75)`
    *   Faded/Disabled Text: `rgba(255, 255, 255, 0.50)`
    *   Accent Color: `#D9D9D9`
    *   Border Color: `rgba(255, 255, 255, 0.12)`
*   **Light Themes (About, Services, Process, Contact):**
    *   Primary Background: `#FFFFFF`
    *   Primary Text: `#111111` (Deep dark gray)
    *   Secondary Text: `rgba(17, 17, 17, 0.75)` / `rgba(17, 17, 17, 0.65)` (Ensures rich WCAG contrast compliance)
    *   Faded/Inactive Text: `rgba(17, 17, 17, 0.45)` / `rgba(17, 17, 17, 0.3)`
    *   Border Line Color: `rgba(17, 17, 17, 0.08)`
    *   Interactive Border Color: `rgba(17, 17, 17, 0.12)`
*   **System Action Colors:**
    *   Validation Error / Field Invalid: `#D32F2F` (Deep red)
    *   Validation Success Notification: `#2E7D32` (Forest green)
    *   Validation Success Background: `rgba(46, 125, 50, 0.05)`

### Typography System
*   **Heading Font:** `'Cormorant Garamond', 'Georgia', serif` (Luxury serif, editorial scale)
*   **Body Font:** `'Manrope', 'Helvetica', 'Arial', sans-serif` (Modern clean sans-serif)
*   **Font Weights:**
    *   `300` (Light): Subtitles, descriptions, paragraphs, brand support labels.
    *   `400` (Regular): Core paragraphs, input fields, contact details values.
    *   `500` (Medium): Navigation links, list items, card names.
    *   `600` (Semi-bold): CTA labels, section labels, form labels.
    *   `700` (Bold): Title accents and select emphasis blocks.

### Spacing & Grid System
*   **Border Radius values:**
    *   Buttons (CTA, Primary, Submit): `8px` (Navbar Drawer CTA remains `0px` sharp for classic block layout consistency)
    *   Input Fields (Text, select, textarea): `8px`
    *   Visual Frame Containers (About founder portrait image): `10px`
    *   Project Cards: `0px` (Sharp architectural corners)
*   **Container Width limits:**
    *   Navbar Container: `1400px` max
    *   Footer Container: `1600px` max
*   **Global Page Margins (Inline padding):**
    *   Mobile viewports: `24px`
    *   Tablet viewports: `48px`
    *   Desktop viewports: `64px`
    *   Large screen viewports (min-width `1440px`): `100px`
*   **Section Vertical Spacing (Padding top/bottom):**
    *   Projects Section: `60px`
    *   Services Section: Mobile (`36px`), Tablet (`44px`), Desktop (`54px`)
    *   Process Section: Mobile (`36px`), Tablet (`45px`), Desktop (`55px`)
    *   About Section: Mobile (`48px`), Desktop (`60px`)
    *   Contact Section: Mobile (`40px`), Desktop (`50px`)

---

## 6. UI Components

### Component: Navbar Scrolled Controller (`#main-navbar`)
*   **Purpose:** Sticky navigation with scrolled glass transitions.
*   **Variants:** Standard desktop header vs. compressed mobile toggle bar.
*   **States:** Scrolled-to-top (transparent) -> Scrolled past 80px (frosted glass, bottom border, height adjustment).
*   **Responsive Behavior:** Narrows link spacing and logo scale on laptops (`992px–1199px`), collapses to mobile burger trigger at `< 992px`.

### Component: Off-Canvas Drawer Overlay (`#mobile-drawer`)
*   **Purpose:** Fully responsive navigation for mobile and tablet devices.
*   **Variants:** Slide-in panel on right side of viewport.
*   **States:** Hidden (`aria-hidden="true"`, `transform: translateX(100%)`, `visibility: hidden`) -> Expanded (`aria-expanded="true"`, `translateX(0)`, `visibility: visible`).
*   **Responsive Behavior:** Automatically active below `992px`. Re-adjusts to closed state if viewport expands beyond `992px`.

### Component: Hero Slide Carousel (`.hero__slider`)
*   **Purpose:** Fades high-resolution background design portfolio items.
*   **Variants:** Full-screen backdrop.
*   **States:** Active slide (`opacity: 1`, triggers scale-up Ken Burns zoom), inactive slide (`opacity: 0`).
*   **Responsive Behavior:** Height adjusts automatically to fit safe viewport height using `100svh`.

### Component: Projects Marquee Slider (`.projects-marquee-container`)
*   **Purpose:** Infinite carousel displaying selected portfolio items.
*   **Variants:** Desktop autoscroll -> Mobile swipe drag track.
*   **States:** Standard auto-scrolling, hover paused (desktop only), swipe dragging (`isDragging` true, calculates touch coordinates).
*   **Responsive Behavior:** Card column widths scale dynamically. Shows 2 columns on mobile, 3 on tablet, 4.5 on laptop, 5.5 on large desktop.

---

## 7. Responsive Design Rules

### Breakpoint Matrix
*   **Mobile Viewports (`< 768px`):** Stacked layouts. Navbar shows logo and burger menu. Hero buttons stack vertically. Project marquee shows 2 cards. Services list displays mobile media accordion. Process steps are stacked with inline images.
*   **Tablet Viewports (`768px – 991px`):** Slightly wider margins. Navbar height transitions to 72px (burger remains active). Project cards marquee displays 3 cards. Services remains accordion stack. Process steps stacked.
*   **Laptop Viewports (`992px – 1199px`):** Switch to desktop layout behaviors. Navbar height set to 80px (removes burger). Desktop navigation active but uses narrower padding/gaps (`24px` links gap, smaller logo height, reduced button padding) to prevent layout line wrap. Services section becomes split-screen hover display. Process section is sticky image story. Marquee shows 4.5 cards.
*   **Desktop Viewports (`1200px – 1439px`):** Navbar height set to 88px. Standard spacing (`40px` links gap, standard logo size, standard button padding).
*   **Large Screens (`>= 1440px`):** Container padding scales to `100px` inline. Marquee card width adjusts to fit 5.5 items.

---

## 8. Animations & Interactions

### Page Load Sequences
*   **Navbar:** Slides down from top (`fadeDown` keyframe, `1s` duration, cubic-bezier transition).
*   **Hero Badge:** Fades up from below (`fadeUp` keyframe, delay `0.4s`).
*   **Hero Heading:** Masked lines translate upwards (`lineReveal` keyframe, lines staggered at `0.6s` and `0.75s` delays).
*   **Hero Subheading:** Fades up with delay `0.9s`.
*   **Hero Buttons:** Fade up with delay `1.05s`.

### Interactivity & Hover Transitions
*   **Desktop Link Hover:** Centers a `1px` high white bar that grows to full width (`transform-origin` left/right transitions).
*   **Button Hovers:** Solid buttons translate `translateY(-2px / -3px)` and apply subtle glow shadows. Outline secondary buttons use a absolute pseudo-element background slide-in effect.
*   **Marquee Card Hover:** Triggers card overlay fade-in (`opacity: 1`), image scale zoom (`scale(1.05)`), and slide-up category/title text reveal (`translateY(0)` from `15px`).
*   **Custom Select Inputs:** SVG arrow rotates 180 degrees when fields are active/focused.
*   **Typewriter Text Rotation:** The text string deletes itself and types the next phrase sequentially using custom timeouts (`typingSpeed: 60ms`, `deletingSpeed: 35ms`, `pause: 2000ms`).

### Scroll Reveals
*   **Intersection Observer Reveal:** Items labeled `.about-reveal` or `.contact-reveal` trigger classes `.about-revealed` / `.contact-revealed` when entering the viewport, transitioning their opacity and translating them upwards.
*   **Sticky Process Scrolling:** Desktop images fade in/out using opacity and scale transforms synchronizing with scroll triggers.

---

## 9. Technical Stack

*   **Frameworks & Code Structure:** Pure client-side static web application. Built entirely with Vanilla HTML5, CSS3, and JavaScript (ES6). No complex bundlers, libraries, or dependencies are required. Runs natively in any web browser.
*   **File Architecture:**
    ```
    / (Workspace Root)
    │
    ├── index.html                    # Primary page structure, meta tags, and LD+JSON schema
    │
    ├── css/                          # Modular styling files
    │   ├── style.css                 # Global resets, variables, page load keyframes
    │   ├── navbar.css                # Headers, drawer panels, and navigation responsiveness
    │   ├── hero.css                  # Sliders, typography reveals, Ken Burns variables
    │   ├── projects.css              # Continuous marquees, aspect ratios, card hovers
    │   ├── services.css              # Desktop hover sync, mobile accordion selectors
    │   ├── process.css               # Sticky storytelling process columns
    │   ├── about.css                 # Editorial grids, reveal transitions
    │   ├── contact.css               # Form fields, focus styles, valid/invalid feedback
    │   └── footer.css                # 4-column utility grids, copyright blocks
    │
    ├── js/                           # Interactive scripts
    │   ├── navbar.js                 # Scrolled headers, mobile drawers, focus trap loops
    │   ├── hero-slider.js            # Dot pagination, keyboard arrows, typewriter cycles
    │   ├── projects-marquee.js       # Auto-scroll ticks, touch drag vectors, resize math
    │   ├── services.js               # Desktop mouse triggers, mobile accordion selectors
    │   ├── process.js                # Viewport scroll step highlights (Observer logic)
    │   ├── about.js                  # Column reveals (Observer logic)
    │   ├── contact.js                # Validation rules, error labels, simulated submission
    │   └── footer.js                 # Footer element reveals (Observer logic)
    │
    ├── images/                       # Asset directory
    │   ├── logo.svg                  # SVG vector logo used across headers/footers
    │   ├── founder-image-1.jpg       # Portrait photo of founder Simran Saini
    │   └── [project/service].jpg/png # Portfolio images (travertine, villa, kitchen, etc.)
    │
    └── sections/                     # Segment backups (backups of HTML blocks)
        ├── projects.html
        ├── services.html
        ├── process.html
        ├── contact.html
        └── footer.html
    ```

---

## 10. SEO Setup

*   **Meta Tags:**
    *   **Title:** `Luxury Interior Designers | THE HEAVEN WORKS`
    *   **Description:** `Premium Interior Design & Architecture Studio Creating Timeless Luxury Spaces. Editorial-grade bespoke designs for villas, penthouses, and high-end commercial properties.`
    *   **Keywords:** `Luxury Interior Design, Bespoke Architecture, Premium Home Decor, Villa Design, High-End Kitchens, Corporate Office Interiors, THE HEAVEN WORKS`
    *   **Robots:** `index, follow`
*   **Open Graph Support:**
    *   `og:title` & `og:description` match luxury SEO targets.
    *   `og:type` is `website`, referencing domain `https://theheavenworks.com`.
    *   `og:image` points to `images/living-room.jpg` for thumbnail shares.
*   **Semantic Structure:**
    *   One singular `<h1>` tag inside the hero text column.
    *   Strict hierarchy: `<h2>` used for section titles, `<h3>` for nested cards, accordion items, and step headers.
    *   Use of HTML5 structural elements (`<nav>`, `<header>`, `<main>`, `<section>`, `<footer>`, `<address>`, `<button>`).
*   **Schema.org LD+JSON Structured Data:**
    *   Configures a `HomeAndConstructionBusiness` block.
    *   Defines geo-coordinates (`latitude: 40.7128`, `longitude: -74.0060`), working hours, street address ("Metropolis, US"), phone number (`+1-800-HEAVEN`), price range indicator (`$$$$`), and social link array.

---

## 11. Current Known Issues

1.  **Form Submission Simulative Only:** The contact form currently runs on a simulated backend submission handler (`js/contact.js` using `setTimeout` at `1800ms`). It resets input states and fires a success block locally, but does not send emails or write to an API.
2.  **Schema and Visible Contact Discrepancy:** The schema structured data points to `Metropolis, US` with phone `+1-800-HEAVEN`. In contrast, the visible page sections list `Civil Lines, Kanpur, India` with phone `+91 98765 43210`. This mismatch should be corrected to avoid local ranking confusion.
3.  **Drawer Trapping Focus Jump:** Opening the mobile navigation drawer immediately targets the Close ("X") button. Keyboard accessibility users might find this jump disorienting compared to placing focus on the first link item.

---

## 12. Constraints

*   **Do NOT Alter Branding Style:** The fonts (`'Cormorant Garamond'` and `'Manrope'`), monochrome icons, and signature gray accent colors must remain untouched.
*   **Layout Adaptability Rules:** The transition between desktop hover states and mobile accordions/stacked cards is critical. Do not replace the JS listeners in `services.js` or `process.js` with layout patterns that break this responsive adaptation.
*   **No Heavy Frameworks:** The project must remain a vanilla codebase (HTML/CSS/JS). Do not install bundlers (webpack/vite) or add CSS utility libraries (TailwindCSS/Bootstrap) unless specifically requested by the client.
*   **Keyboard Accessibility Compliance:** Ensure that any future alterations to the navigation headers or sliders maintain full ARIA attributes, key event observers, and tabindex management.

---

## 13. Future Improvement Notes

1.  **Form Dispatch Integration:** Connect the consultation form submission script to a reliable endpoint such as a serverless function, custom backend API, or email form collector (e.g. EmailJS, Web3Forms, Formspree).
2.  **Asset Optimization:** Several background files exceed `700KB` (e.g. `living-room.jpg`, `bedroom.jpg`, `villa.jpg`, `project-villa.png`). Compress these files and compile them into modern WebP/AVIF formats to speed up performance.
3.  **Local Schema Alignment:** Align the Schema metadata coordinates and telephone properties to point to the Kanpur, Uttar Pradesh studio location.
4.  **Portfolio Subpages:** Extend the selected portfolio items to redirect to detailed subpages detailing material boards, blueprints, and specific client goals.

---

## 14. Final Developer Handover Summary

This is a premium static landing page site for **THE HEAVEN WORKS**, built with high-performance vanilla HTML5, CSS3, and JavaScript.

**Immediate Onboarding Actions:**
1.  Open the workspace folder and launch `index.html` via a local preview tool (such as Live Server).
2.  To tweak styling details, find variables in [style.css](file:///c:/Users/Sumit%20Sharma/Desktop/the-heaven-works-landing/css/style.css). Modify individual sections by looking at their dedicated stylesheet files (e.g. [navbar.css](file:///c:/Users/Sumit%20Sharma/Desktop/the-heaven-works-landing/css/navbar.css), [contact.css](file:///c:/Users/Sumit%20Sharma/Desktop/the-heaven-works-landing/css/contact.css)).
3.  Examine how UI events are bound in [navbar.js](file:///c:/Users/Sumit%20Sharma/Desktop/the-heaven-works-landing/js/navbar.js), [hero-slider.js](file:///c:/Users/Sumit%20Sharma/Desktop/the-heaven-works-landing/js/hero-slider.js), and [projects-marquee.js](file:///c:/Users/Sumit%20Sharma/Desktop/the-heaven-works-landing/js/projects-marquee.js).
4.  If resolving forms dispatch functionality, modify the `submitForm()` wrapper at the end of [contact.js](file:///c:/Users/Sumit%20Sharma/Desktop/the-heaven-works-landing/js/contact.js).
