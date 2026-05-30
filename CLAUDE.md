# Website Redesign & Enhancement Brief: Villa Küçük

## 1. Project Overview & Objective
The goal is to redesign and elevate the digital presence of Villa Küçük, a boutique two-bedroom holiday property located in Kalkan, Turkey. The current website will be replaced by a vibrant, high-end luxury digital brochure. 

The end result must be heavily inspired by the editorial, spacious, and sophisticated aesthetic of Cheval Blanc, but tailored to a private, standalone villa. The site will focus entirely on immersive storytelling, emotional resonance, and seamless contact options rather than direct transactional bookings.

## 2. Target Audience & Guest Personas
The design, tone, and user experience must resonate with affluent, independent travellers who shun commercialised resorts in favour of authentic boutique luxury:

* **The Dual-Couple Retreat (Primary):** Affluent friends or couples (aged 30 to 60) who value equal-status bedrooms, private communal spaces, and a walkable location (10 to 15 minutes) to Kalkan's Old Town.
* **The Small, Independent Family:** Discerning parents with older children looking for a private "home from home" with a pool and effortless foot access to local culture and beaches.
* **The Authentic Escapist:** Honeymooners, professionals, or early retirees seeking tranquillity, architectural character, and mature Mediterranean nature over sterile minimalism.

## 3. Design, Aesthetic & Motion Guidelines
* **Visual Style:** Vibrant, high-end luxury balanced with authentic Mediterranean charm. The layout must feel editorial, utilising expansive whitespace, elegant and refined typography, and an unhurried, premium rhythm.
* **Motion & Animation:** Subtle, refined, and purposeful. Avoid overt or distracting WebGL gimmicks. Instead, implement smooth scroll-triggered fades, gentle image scaling, and elegant transitions that support the imagery rather than taking centre stage.
* **Content Integration:** The site relies on six specific, high-resolution `.png` images provided in the `/public/assets` directory. These must take precedence in the visual hierarchy.

## 4. Key Pillars & Content Hierarchy
The narrative must be anchored around three unique selling points, woven into the homepage and supporting sections:

1.  **Panoramic Views:** Highlighting the villa's elevated vantage point overlooking the Kalkan coastline.
2.  **Private Pool:** Showcasing the pool area as a luxurious, private sanctuary for relaxation and socialising.
3.  **The Kalkan Experience:** Celebrating the specific geographical location, emphasising the rare luxury of absolute privacy paired with a genuine 10 to 15-minute walk to Kalkan's historic Old Town, restaurants, and beaches.

## 5. Functional Scope & Technical Requirements
* **No Booking Engine:** A dedicated booking page or calendar application is explicitly not required. The site functions purely as an exclusive, high-conversion presentation layer.
* **Primary Conversion Goals:** The user journey must culminate in low-friction, concierge-style communication channels. The site must prominently yet elegantly feature a bespoke enquiry form, direct email links, and direct telephone click-to-call capabilities.
* **Performance:** Exceptional frontend optimisation to ensure heavy image assets load instantly and fluidly across all mobile and desktop devices.

***

## Technical Directives for Claude Code

### 1. Design Tokens and Visual Guardrails
Do not invent styles or guess utility classes. Strictly adhere to the following design system to ensure the high-end, editorial aesthetic:

* **Typography:** * **Headings:** Use 'Playfair Display' (or a similar high-contrast serif) to establish an elegant, unhurried tone.
    * **Body Copy:** Use 'Inter' or 'Lato' (sans-serif) for high legibility and a modern, clean interface. 
    * **Spacing:** Enforce generous line heights and vast whitespace padding between sections.
* **Colour Palette:**
    * **Primary Background:** Soft Linen (Hex `#FAF9F6`).
    * **Primary Text:** Deep Charcoal (Hex `#1A1A1A`) rather than pure black for a softer contrast.
    * **Accents:** Muted Olive (Hex `#7A8B76`) or Warm Terracotta (Hex `#C28F70`) for interactive elements and buttons.

### 2. Component Architecture & Asset Mapping
Build the application using Next.js and Tailwind CSS. You must break the user interface down into modular React components and strictly map the provided assets as follows:

* `<HeroMedia>`: Full-screen opening component. **Asset:** `/public/assets/hero-background.png`
* `<NarrativeBlock>`: Reusable text blocks for storytelling.
* `<FeatureGrid>`: A structured layout highlighting the three key pillars.
    * *Pillar 1 (Views) Asset:* `/public/assets/pillar-views.png`
    * *Pillar 2 (Pool) Asset:* `/public/assets/pillar-pool.png`
    * *Pillar 3 (Kalkan) Asset:* `/public/assets/pillar-kalkan.png`
* `<AccommodationGallery>`: A section dedicated to the interior luxury.
    * *Master Suite Asset:* `/public/assets/master-suite.png`
    * *Bathroom Asset:* `/public/assets/bathroom-luxury.png`
* `<ContactFooter>`: A clean section housing the enquiry form, email link, and click-to-call number.

### 3. Phased Execution Plan
Execute the build strictly in the following phases. Do not proceed to the next phase until the user has reviewed and approved the current one.

* **Phase 1: Scaffolding and Configuration:** Initialise the Next.js project, install Tailwind CSS, set up the custom font variables, and configure the global colour tokens in `tailwind.config.js`.
* **Phase 2: Static Layout and Asset Integration:** Build the modular components and assemble the static homepage layout. Integrate the specific `.png` assets mapped in section 2. Ensure the layout is fully responsive.
* **Phase 3: Interaction and Animation:** Introduce GSAP or Framer Motion to implement subtle, scroll-triggered reveals and gentle image scaling.