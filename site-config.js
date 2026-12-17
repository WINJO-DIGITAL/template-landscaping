/**
 * ============================================================================
 *  WINJO DIGITAL — LANDSCAPING, DRIVEWAYS & GARDEN DESIGN TEMPLATE
 *  site-config.js  ·  THE ONLY FILE YOU NEED TO EDIT FOR A NEW CLIENT
 * ============================================================================
 *  Change the values below and the whole website updates: brand name, colours,
 *  fonts, phone, WhatsApp, services, portfolio, reviews, areas, FAQs, SEO and
 *  the estimator. No build step. Just save and refresh.
 *
 *  Everything marked "EXAMPLE" is demo/template data and must be replaced with
 *  the client's real details before the site goes live for a real business.
 * ============================================================================
 */
(function () {
  "use strict";

  window.SITE_CONFIG = {
    /* ------------------------------------------------------------------
     * 1. TEMPLATE / PREVIEW FLAGS
     * ---------------------------------------------------------------- */
    template: {
      isPreview: true, // set to false when the site belongs to a real client
      bannerText: "WINJO Digital Template Preview — all business details, reviews and projects on this page are examples.",
      credit: "Website template by WINJO Digital"
    },

    /* ------------------------------------------------------------------
     * 2. BRAND
     * ---------------------------------------------------------------- */
    brand: {
      name: "Greenstone Landscapes & Driveways", // EXAMPLE
      shortName: "Greenstone", // EXAMPLE
      tagline: "Landscaping · Driveways · Garden Design",
      logoInitials: "GL",
      established: "", // e.g. "Est. 2009" — leave empty to hide
      region: "Fylde Coast & Lancashire" // EXAMPLE
    },

    /* ------------------------------------------------------------------
     * 3. THEME — colours & fonts (applied as CSS variables)
     * ---------------------------------------------------------------- */
    theme: {
      colors: {
        primary: "#1B3B2B",      // deep botanical forest green
        primaryDark: "#122A1E",
        primarySoft: "#2F5A43",
        background: "#F7F5EF",   // warm limestone cream
        surface: "#FFFFFF",
        accent: "#C58940",       // natural sandstone / terracotta gold
        accentSoft: "#E9D3B0",
        text: "#1E2A23",
        muted: "#5C6A61",
        line: "#E3DED1"
      },
      fonts: {
        heading: "'Fraunces', Georgia, 'Times New Roman', serif",
        body: "'Plus Jakarta Sans', system-ui, -apple-system, 'Segoe UI', sans-serif",
        googleFontsUrl:
          "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      },
      radius: "18px"
    },

    /* ------------------------------------------------------------------
     * 4. CONTACT  (Ofcom drama / demo numbers used for the preview)
     * ---------------------------------------------------------------- */
    contact: {
      phone: "01253 496005",          // EXAMPLE (demo number)
      phoneLink: "+441253496005",
      whatsapp: "07700 900105",       // EXAMPLE (Ofcom reserved drama number)
      whatsappLink: "447700900105",
      email: "hello@example.com",     // EXAMPLE
      addressLocality: "Lytham St Annes", // EXAMPLE
      addressRegion: "Lancashire",
      postcode: "",
      hours: "Mon–Sat, 8am–6pm",
      surveyCtaLabel: "Book Free Garden Survey"
    },

    /* ------------------------------------------------------------------
     * 5. SEO
     * ---------------------------------------------------------------- */
    seo: {
      siteUrl: "https://template-landscaping-three.vercel.app",
      title: "Landscaping, Driveways & Garden Design | Fylde Coast & Lancashire",
      description:
        "Porcelain patios, resin and block driveways, artificial grass and full garden makeovers across the Fylde Coast and Lancashire. Book a free garden survey.",
      locale: "en_GB"
    },

    /* ------------------------------------------------------------------
     * 6. NAVIGATION
     * ---------------------------------------------------------------- */
    nav: [
      { label: "Services", href: "#services" },
      { label: "Estimator", href: "#estimator" },
      { label: "Our Work", href: "#portfolio" },
      { label: "How It Works", href: "#process" },
      { label: "Areas", href: "#areas" },
      { label: "FAQs", href: "#faq" }
    ],

    /* ------------------------------------------------------------------
     * 7. HERO
     * ---------------------------------------------------------------- */
    hero: {
      eyebrow: "Landscaping & Driveways · Fylde Coast & Lancashire",
      title: "Beautiful gardens,",
      titleAccent: "built to last.",
      subtitle:
        "Porcelain patios, resin and block driveways, artificial grass and complete garden makeovers — designed around how you live, and finished with care.",
      primaryCta: { label: "Book Free Garden Survey", href: "#estimator" },
      secondaryCta: { label: "View Our Work", href: "#portfolio" },
      highlights: [
        { value: "Free", label: "Garden survey & quote" },
        { value: "Fixed", label: "Written price, no surprises" },
        { value: "Tidy", label: "Clean site, every day" }
      ],
      planCaption: "Example garden plan — porcelain patio, lawn & planting",
      // Optional hero photo. Set image to "" to show the illustrated garden plan instead.
      image: "/assets/images/decking-dining.jpg",
      imageAlt: "Timber decking with outdoor dining table, pergola and planting"
    },

    /* ------------------------------------------------------------------
     * 8. TRUST & GUARANTEE BAR
     *    Only switch on items the client can genuinely back up.
     * ---------------------------------------------------------------- */
    trust: [
      { icon: "shield", title: "Fully Insured", text: "Public liability cover for every job" },
      { icon: "award", title: "Workmanship Guarantee", text: "Written guarantee on completed work" },
      { icon: "ruler", title: "Free Survey", text: "We measure up and talk through ideas" },
      { icon: "leaf", title: "Quality Materials", text: "Trusted UK suppliers and brands" }
    ],

    /* ------------------------------------------------------------------
     * 9. SERVICES (6 balanced cards)
     * ---------------------------------------------------------------- */
    servicesIntro: {
      eyebrow: "What we do",
      title: "Outdoor spaces, designed and built by one team",
      text: "From a single patio to a complete garden transformation, we handle design, groundworks and finishing."
    },
    services: [
      { icon: "patio", title: "Porcelain & Stone Patios", text: "Low-maintenance porcelain, sandstone and limestone patios with precise falls and crisp joints.", href: "#estimator" },
      { icon: "driveway", title: "Driveways", text: "Resin bound, block paved and tarmac driveways with proper sub-bases and neat edging.", href: "#estimator" },
      { icon: "garden", title: "Garden Design & Makeovers", text: "Full garden redesigns, from layout and levels to planting, lighting and finishing touches.", href: "#estimator" },
      { icon: "grass", title: "Artificial Grass & Turfing", text: "Realistic artificial lawns and fresh natural turf, laid on a prepared, free-draining base.", href: "#estimator" },
      { icon: "fence", title: "Fencing & Decking", text: "Panel, slatted and close-board fencing plus timber and composite decking built to last.", href: "#estimator" },
      { icon: "wall", title: "Walls, Steps & Features", text: "Retaining walls, raised beds, steps, pathways and outdoor lighting that tie the garden together.", href: "#estimator" }
    ],

    /* ------------------------------------------------------------------
     * 10. ESTIMATOR
     *     Guide prices are EXAMPLES for the template only. Replace with the
     *     client's own guide rates, or set showGuidePrice: false to hide.
     * ---------------------------------------------------------------- */
    estimator: {
      // Where the estimator sends enquiries. Leave as "/api/enquiry" (see api/enquiry.js).
      endpoint: "/api/enquiry",
      eyebrow: "Instant project estimator",
      title: "Plan your outdoor project in under a minute",
      text: "Tell us what you're planning and we'll prepare a tailored quote ahead of your free survey.",
      showGuidePrice: true,
      guideNote: "Example guide range for this template only — not a quote. Your fixed price is confirmed after the free survey.",
      projectTypes: [
        { id: "patio", label: "Porcelain Patio", icon: "patio", unit: "m²", min: 10, max: 150, step: 5, defaultArea: 35, low: 110, high: 170 },
        { id: "driveway", label: "Resin or Block Driveway", icon: "driveway", unit: "m²", min: 15, max: 200, step: 5, defaultArea: 50, low: 75, high: 130 },
        { id: "garden", label: "Full Garden Makeover", icon: "garden", unit: "m²", min: 20, max: 400, step: 10, defaultArea: 90, low: 60, high: 140 },
        { id: "grass", label: "Artificial Grass & Turfing", icon: "grass", unit: "m²", min: 10, max: 250, step: 5, defaultArea: 45, low: 40, high: 75 },
        { id: "fencing", label: "Fencing & Decking", icon: "fence", unit: "m²", min: 5, max: 120, step: 5, defaultArea: 25, low: 70, high: 160 }
      ],
      accessOptions: [
        { id: "easy", label: "Easy access", text: "Direct access for a mini digger or wheelbarrow", factor: 1 },
        { id: "side", label: "Side passage only", text: "Materials carried through the house or a narrow side path", factor: 1.08 },
        { id: "restricted", label: "Restricted / steps", text: "Steps, tight corners or no vehicle access nearby", factor: 1.15 }
      ],
      prepOptions: [
        { id: "clear", label: "Mostly clear", text: "Lawn or soil, little to remove" },
        { id: "remove", label: "Old surface to remove", text: "Existing slabs, concrete, tarmac or decking" },
        { id: "levels", label: "Uneven or sloped", text: "Levels, drainage or retaining work likely" }
      ],
      timeframes: ["As soon as possible", "Within 1–3 months", "3–6 months", "Just researching"]
    },

    /* ------------------------------------------------------------------
     * 11. PORTFOLIO (illustrated with custom SVG plans — no photo files)
     *     art: patio | driveway | garden | grass | decking | resin
     *     category: patios | driveways | gardens
     * ---------------------------------------------------------------- */
    portfolioIntro: {
      eyebrow: "Our work",
      title: "Recent outdoor transformations",
      text: "Browse example projects by type — patios, driveways and full garden makeovers."
    },
    portfolioFilters: [
      { id: "all", label: "All" },
      { id: "patios", label: "Patios" },
      { id: "driveways", label: "Driveways" },
      { id: "gardens", label: "Full Gardens" }
    ],
    portfolio: [
      { title: "Stone Patio & Courtyard", location: "Lytham", category: "patios", art: "patio", image: "/assets/images/patio-garden.jpg", alt: "Stone patio seating area with garden furniture, pots and climbers", detail: "Natural stone patio with planting and seating" },
      { title: "Front Driveway & Lawn", location: "St Annes", category: "driveways", art: "driveway", image: "/assets/images/driveway-house.jpg", alt: "Concrete driveway leading up to a family house with lawn and shrubs", detail: "Driveway with lawn and planted borders" },
      { title: "Family Garden Makeover", location: "Poulton-le-Fylde", category: "gardens", art: "garden", image: "/assets/images/garden-path.jpg", alt: "Garden path winding through mature shrubs, trees and planting", detail: "Paths, mature planting and seating" },
      { title: "Block Paved Driveway", location: "Blackpool", category: "driveways", art: "driveway", detail: "Charcoal blocks with contrasting edge" },
      { title: "Sandstone Dining Terrace", location: "Kirkham", category: "patios", art: "terrace", detail: "Indian sandstone with raised beds" },
      { title: "Low-Maintenance Rear Garden", location: "Cleveleys", category: "gardens", art: "grass", detail: "Artificial lawn, porcelain path, fencing" }
    ],

    /* ------------------------------------------------------------------
     * 12. PROCESS (4 steps)
     * ---------------------------------------------------------------- */
    process: {
      eyebrow: "How it works",
      title: "How your transformation works",
      steps: [
        { title: "Free Measure", text: "We visit, measure up, look at access and listen to how you want to use the space." },
        { title: "Design & Samples", text: "You receive a clear plan, material samples to see at home, and a fixed written quote." },
        { title: "Groundworks & Build", text: "Our team prepares the base properly, builds to the plan and keeps the site tidy." },
        { title: "Handover & Care Guide", text: "We walk you round the finished space and leave a simple care guide." }
      ]
    },

    /* ------------------------------------------------------------------
     * 13. REVIEWS (EXAMPLES — replace with genuine, sourced reviews)
     * ---------------------------------------------------------------- */
    reviewsIntro: {
      eyebrow: "Reviews",
      title: "What homeowners say",
      note: "Example reviews for template preview — replace with real customer reviews."
    },
    reviews: [
      { text: "From the first visit the plan was clear and the price didn't change. The patio looks fantastic.", name: "Example Customer", place: "Lytham" },
      { text: "The team were tidy, friendly and finished the driveway on time. We've had so many compliments.", name: "Example Customer", place: "St Annes" },
      { text: "They turned a tired garden into our favourite part of the house. Great ideas and lovely finish.", name: "Example Customer", place: "Poulton-le-Fylde" }
    ],

    /* ------------------------------------------------------------------
     * 14. AREAS COVERED
     * ---------------------------------------------------------------- */
    areas: {
      eyebrow: "Areas we cover",
      title: "Landscaping and driveways across the Fylde Coast & Lancashire",
      text: "Based on the Fylde Coast, we design and build outdoor spaces for homes across:",
      towns: [
        "Lytham", "St Annes", "Blackpool", "Poulton-le-Fylde", "Kirkham", "Wesham",
        "Freckleton", "Warton", "Wrea Green", "Cleveleys", "Thornton", "Fleetwood",
        "Bispham", "Preston", "Garstang", "Lancaster"
      ]
    },

    /* ------------------------------------------------------------------
     * 15. FAQs (also used for FAQPage structured data)
     * ---------------------------------------------------------------- */
    faqIntro: { eyebrow: "Common questions", title: "Questions, answered" },
    faqs: [
      { q: "Is the garden survey really free?", a: "Yes. We visit, measure up and talk through your ideas at no cost, then send a clear written quote." },
      { q: "How long does a new patio or driveway take?", a: "It depends on size, access and ground conditions. Most domestic patios and driveways take from a few days to a couple of weeks, and we'll confirm timings in your quote." },
      { q: "Do I need planning permission for a driveway?", a: "In England, a front garden driveway usually doesn't need planning permission if the surface is permeable, or if rainwater drains to a lawn or border. Larger or impermeable areas may need permission. We'll advise on your project." },
      { q: "What affects the price of landscaping work?", a: "The main factors are the size of the area, the materials you choose, access for machinery, and how much groundwork, removal or drainage is needed." },
      { q: "Can you remove my old patio, driveway or decking?", a: "Yes. Removing and disposing of old surfaces can be included in your quote." },
      { q: "Which areas do you cover?", a: "We cover the Fylde Coast and Lancashire, including Lytham, St Annes, Blackpool, Poulton-le-Fylde, Kirkham, Cleveleys and Preston." }
    ],

    /* ------------------------------------------------------------------
     * 16. FINAL CALL TO ACTION & FOOTER
     * ---------------------------------------------------------------- */
    finalCta: {
      title: "Ready to love your outdoor space?",
      text: "Book your free garden survey and get a clear, fixed quote with no obligation."
    },
    footer: {
      about: "Landscaping, driveways and garden design across the Fylde Coast and Lancashire.",
      legal: "Example template website. Business details shown are for demonstration only."
    },

    /* ------------------------------------------------------------------
     * 17. FEATURE SWITCHES
     * ---------------------------------------------------------------- */
    features: {
      estimator: true,
      portfolio: true,
      reviews: true,
      areas: true,
      faq: true,
      whatsapp: true,
      stickyMobileBar: true
    }
  };
})();
