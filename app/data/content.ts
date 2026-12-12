export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
  note?: string;
};

export type WorkItem = {
  id: string;
  title: string;
  role: string;
  place?: string;
  dates?: string;
  blurb: string;
  summary: string;
  achievements: string[];
  tags: string[];
  featured?: boolean;
  href?: string;
  externalHref?: string;
};

export type PortfolioCard = {
  id: string;
  title: string;
  role: string;
  label: string;
  description: string;
  image?: string;
  imagePosition?: string;
  href?: string;
  logos?: { src: string; alt: string }[];
};

export type PortfolioRow = {
  year: string;
  cards: PortfolioCard[];
};

export const publicationContexts = {
  lectures: "Lectures",
  interviews: "Interviews",
  press: "Press",
  "film-audio": "Film & audio"
} as const;

export type PublicationRelatedLink = {
  label: string;
  href: string;
};

export type PublicationSite = {
  href: string;
  shortName: string;
  logo?: string;
  wordmark?: boolean;
};

// The host's website is separate from the specific recording or article.
export const publicationSites = {
  "Orchlon International School": {
    href: "https://orchlon.edu.mn/", shortName: "Orchlon", logo: "/paper-assets/orgs/orchlon.png"
  },
  "NOVA X SPACE": {
    href: "https://www.novax.space/", shortName: "NOVA X", logo: "/paper-assets/orgs/nova-x.png"
  },
  "UNREAD Today": {
    href: "https://unread.today/", shortName: "UNREAD", logo: "/paper-assets/orgs/unread.png"
  },
  "Deeptech Decoded": {
    href: "https://deeptech-decoded.com/", shortName: "Deeptech Decoded", logo: "/paper-assets/orgs/deeptech-decoded.png"
  },
  "Johnathan Bi": { href: "https://www.johnathanbi.com/", shortName: "Johnathan Bi" },
  "Columbia Entrepreneurship": {
    href: "https://entrepreneurship.columbia.edu/", shortName: "Columbia", logo: "/paper-assets/orgs/columbia-crown.svg"
  },
  "HUR Education": {
    href: "https://thehur.com/", shortName: "HUR", logo: "/paper-assets/orgs/hur-compact.png", wordmark: true
  },
  "MICC Capital": {
    href: "https://en.micc.mn/", shortName: "MICC", logo: "/paper-assets/micc-logo.png", wordmark: true
  },
  "CNN World": {
    href: "https://edition.cnn.com/world", shortName: "CNN", logo: "/paper-assets/orgs/cnn.ico"
  },
  "MARS-V": { href: "/work/mars-v", shortName: "MARS-V" }
} satisfies Record<string, PublicationSite>;

export type PublicationFigure = {
  image: string;
  caption: string;
};

export type PublicationPiece = {
  id: string;
  title: string;
  /** ISO date when known, otherwise the year and a separate season. */
  date: string;
  season?: "Summer";
  context: keyof typeof publicationContexts;
  format: string;
  venue: keyof typeof publicationSites;
  summary: string;
  intro: string;
  body: string | (string | PublicationRelatedLink)[];
  note?: string;
  image: string;
  previewImage?: string;
  imageCaption?: string;
  recordingTitle?: string;
  href?: string;
  linkLabel?: string;
  audience?: { value: string; label: string }[];
  videoEmbed?: string;
  websiteEmbed?: string;
  relatedLinks?: PublicationRelatedLink[];
  figures?: PublicationFigure[];
};

export type MindColumn = {
  label: string;
  items: string[];
};

export type ShelfBook = {
  id: string;
  title: string;
  author: string;
  cover: string;
  spineLabel?: string;
};

export type MindShelf = {
  id: string;
  label: string;
  code: string;
  meta: string;
  books: ShelfBook[];
};

export type CalendarLane = {
  label: string;
  title: string;
  note: string;
  tone: "solid" | "dashed" | "event";
  dates?: string;
  open?: boolean;
  href?: string;
  logo?: string;
  image?: string;
  org?: string;
};

export const meetInvite = {
  eyebrow: "Open door",
  body: "Conversation, coffee, a walk -- say hello if you're nearby.",
  cta: "Let's grab coffee",
  ctaHref: "https://calendar.app.google/3W9cPNgdQNXhHL1t7"
};

export const person = {
  name: "Tsogt (Todd) Enkhbat",
  shortName: "Todd",
  formalName: "Tsogt Enkhbat",
  location: "New York",
  tagline: "Physics, spacecraft engineering, and space infrastructure",
  opener: "Hi, I’m Todd. I founded",
  openerEmphasis: "Nomos Orbital",
  openerTail: "— a space infrastructure company.",
  letter:
    "I double major in Philosophy and Physics at Columbia University as a John Jay Scholar, with a minor in AI. I founded Nomos Orbital, a space infrastructure company, and work on spacecraft CAD, thermal analysis, and downlink studies for T-REX. Previously, I worked on exoplanet modeling at Harvard & Smithsonian CfA and product strategy at ONDO Space. Before Columbia, I founded Trend Mart Group in Ulaanbaatar, a self-funded retail business with four locations and more than $1 million in lifetime revenue.",
  inspiration: "I take inspiration from Brendan McCord's idea of a Benjamin-Franklin-like figure who is a philosopher founder.",
  researchInterests:
    "I research and write about space, civilization, the political and ethical dilemmas of a life well lived, classics, Buddhism, and AI. I often think about sentient beings on cosmic timescales. In the future, I’d like to explore self-replicating robots (robonauts), machine consciousness, and psi in machines.",
  emails: {
    academic: "tsogt.e@columbia.edu",
    academicAlt: "te2346@columbia.edu",
    personal: "todd.enkhbat@gmail.com"
  },
  social: {
    linkedin: "https://www.linkedin.com/in/tsogt-enkhbat-/",
    x: "https://x.com/the_tallerpoppy",
    instagramPersonal: "https://www.instagram.com/tsokue___/?hl=en",
    instagramPro: "https://www.instagram.com/todd.enk/",
    goodreads: "https://www.goodreads.com/user/show/189398350-tsogt-enkhbat",
    letterboxd: "https://boxd.it/m92mb",
    nomos: "https://nomosorbital.com"
  }
};

export const nav: LinkItem[] = [
  { label: "Main", href: "/" },
  { label: "Portfolio", href: "/work" },
  { label: "Nomos", href: "/nomos" },
  { label: "Publications", href: "/publications" },
  { label: "Feeding the Mind", href: "/feeding-the-mind" },
  { label: "Philosophy / Physics", href: "/philosophy-physics" },
  { label: "Calendar", href: "/calendar" },
  { label: "Contact", href: "/contact" }
];

export const linkedReferences: LinkItem[] = [
  { label: "Columbia University", href: "https://college.columbia.edu", external: true },
  {
    label: "John Jay Scholar",
    href: "https://college.columbia.edu/alumni/jj-scholars-program",
    external: true
  },
  { label: "Brendan McCord", href: "https://brendanmccord.com", external: true },
  { label: "Harvard Smithsonian", href: "https://cfa.harvard.edu", external: true },
  { label: "ONDO Space", href: "https://ondospace.com", external: true },
  { label: "Seraphim", href: "https://seraphim.vc", external: true },
  {
    label: "Princeton Space Physics",
    href: "https://spacephysics.princeton.edu",
    external: true
  },
  { label: "NASA JPL", href: "https://jpl.nasa.gov", external: true },
  { label: "Brown", href: "https://brown.edu", external: true }
];

export const sections: LinkItem[] = [
  { label: "Portfolio", href: "/work" },
  { label: "Nomos", href: "/nomos" },
  { label: "Publications", href: "/publications" },
  { label: "Feeding the Mind", href: "/feeding-the-mind" },
  { label: "Calendar", href: "/calendar" },
  { label: "Contact", href: "/contact" }
];

export const work: WorkItem[] = [
  {
    id: "nomos",
    title: "Nomos Orbital",
    role: "Founder",
    place: "New York, NY",
    dates: "June 2026-Present",
    featured: true,
    blurb: "Founder of a space infrastructure company connecting satellite, ground & cloud",
    summary:
      "Founded Nomos Orbital, a space infrastructure company connecting satellite, ground, and cloud capabilities. The current software compares infrastructure options and calculated orbital contact windows. Solo founder across research, product, and engineering.",
    achievements: [
      "Shipped full-stack MVP: FastAPI, Next.js, Python SDK, PostGIS; real SGP4/Skyfield contact windows",
      "Columbia 30-page policy, research, and technology review set the capability boundary before product claims",
      "Source-backed infrastructure comparisons and calculated orbital contact windows"
    ],
    tags: [
      "Founder · solo",
      "Space infrastructure",
      "SGP4 · provenance",
      "FastAPI · Next.js · SDK",
      "API + Python SDK"
    ],
    href: "/nomos",
    externalHref: "https://nomosorbital.com"
  },
  {
    id: "trex",
    title: "T-REX Black Hole Explorer",
    role: "Founding Engineer",
    place: "Providence / distributed",
    dates: "April 2025-Present",
    featured: true,
    blurb:
      "T-REX is a student-developed NASA Pioneers mission proposal for an 86 GHz LEO radio telescope targeting time-resolved black-hole imaging. Work includes spacecraft CAD, thermal/structural analysis, and subsystem integration.",
    summary:
      "T-REX (Time-Resolving Explorer) is a student-developed NASA Pioneers mission proposal aiming to capture time-resolved images of Sagittarius A* at 86 GHz. Collaboration spans NASA JPL, Princeton Space Physics, MIT Lincoln Lab, Brown, Columbia, and Utah State.",
    achievements: [
      "Lead CAD modeling of subsystems from T-REX published research: thermal and structural analyses, quantum-link architectures, observation simulations, data-downlink calculations, and multi-institution integration",
      "Mission targets ≤10% spin/mass constraints on Sgr A* via ~22-minute temporal resolution at 86 GHz"
    ],
    tags: [
      "NASA Pioneers proposal",
      "LEO VLBI · BH video",
      "CAD · thermal · structural",
      "86 GHz · ~87 kg",
      "Multi-institution collaboration"
    ],
    href: "/work/trex",
    externalHref: "https://www.t-rexsat.org"
  },
  {
    id: "plasma",
    title: "Columbia Plasma Physics Laboratory",
    role: "Undergraduate Researcher",
    blurb: "Undergraduate Researcher: stellarator coils & turbulence",
    summary:
      "Undergraduate research on stellarator coils and plasma turbulence at Columbia’s Plasma Physics Laboratory.",
    achievements: [],
    tags: ["Stellarator", "Turbulence", "Plasma"]
  },
  {
    id: "ares",
    title: "Autonomous Red-Planet Experimental Shelter",
    role: "NASA RASC-AL · ARES",
    place: "NASA RASC-AL",
    dates: "2025",
    blurb:
      "Columbia ARES, autonomous Martian habitat for 2037: ISRU, AERODOME, site selection, mass/power budgets.",
    summary:
      "As part of Columbia’s ARES project for NASA RASC-AL, I worked across mission architecture, ISRU systems, materials engineering, and scientific modeling to help design a fully autonomous Martian habitat deployable by 2037. I contributed to the mission’s two-phase structure, site-selection logic, and scientific rationale, integrating radar mapping, cryospheric analysis, and terrain constraints for an ice-rich landing zone. Technical work centered on ISRU (scaling NASA’s MOXIE for atmospheric generation, adapting Aqua Factorem for Martian ice, regolith chemistry for geopolymer cement), the auxetic AERODOME (TPU-aerogel-ETFE layering, pressurization, thermal/radiation performance), Kilopower reasoning, and failure-mode logic for robotics, autonomy, thermal loops, and regolith-printing. Beyond subsystems, I helped validate integrated mass/power budgets, TRL assessments, risk mitigation, and the end-to-end construction sequence (SPEAR, RASSOR, continuous 3D printing under the pressurized dome) under Starship payload limits and NASA’s Moon-to-Mars objectives.",
    achievements: [
      "Mission architecture: two-phase structure, site-selection logic, radar/cryosphere/terrain constraints for ice-rich landing",
      "ISRU: MOXIE scaling, Aqua Factorem ice extraction, regolith chemistry for geopolymer cement in 3D-printed interiors",
      "AERODOME: TPU-aerogel-ETFE layering, pressurization behavior, thermal/radiation performance",
      "Systems: Kilopower reasoning; failure modes for robotics, autonomy, thermal loops, regolith-printing",
      "Integration: mass/power budgets, TRL assessments, SPEAR / RASSOR / dome printing sequence"
    ],
    tags: ["ISRU", "AERODOME", "RASC-AL", "2037"],
    href: "/work/ares"
  },
  {
    id: "halo",
    title: "HALO Space Solar Gimbal",
    role: "Design & Engineering: Helios Precision",
    dates: "2026",
    blurb: "3-DOF parallel pointing platform for CubeSat solar arrays",
    summary:
      "Designed and assembled a 3-arm parallel pointing platform for CubeSat solar arrays, tip, tilt, and heave from base-mounted steppers. Mechanism built and wired; firmware blocked before powered actuation.",
    achievements: [
      "Onshape CAD through multiple iterations; PLA 3-arm frame printed and assembled",
      "3× NEMA 17 + A4988 breadboard wiring; LDR quad-array mounted",
      "Retired sub-100g mass claim; reclassified from 2-axis gimbal to 3-DOF parallel manipulator"
    ],
    tags: ["Parallel kinematics", "CubeSat", "Rapid prototyping"],
    href: "/work/halo"
  },
  {
    id: "rocketry",
    title: "Columbia Space Initiative Rocketry",
    role: "Mechanical Engineer · Ablatives",
    dates: "2025",
    blurb: "Ablative-engineering pipeline for 6-inch hybrid: phenolic liners, regression rigs, DAQ",
    summary:
      "At CSI Rockets I helped transform the propulsion program by building a real ablative-engineering pipeline, moving from slow, inconsistent homemade materials to a research-grade thermal protection system for our 6-inch hybrid rocket. I led the shift to phenolic chamber liners, designed the bonding and interface architecture for the CC-nozzle transition, and developed testing infrastructure: ablative regression rigs, mold/CAD tooling, resin-mixing protocols, and thermocouple-instrumented heat-flux characterization. This established the team’s first reproducible, data-driven method for measuring ablation rate, char formation, and thermal penetration under high pressure and extreme heat.",
    achievements: [
      "Phenolic chamber liners and CC-nozzle bonding / interface architecture",
      "Ablative regression rigs, mold/CAD tooling, resin-mixing protocols (resole/novolac, microballoon fillers)",
      "Thermocouple-instrumented heat-flux characterization (K-type TC, MAX31855, Arduino DAQ)",
      "First reproducible ablation-rate / char / thermal-penetration measurement method for the team"
    ],
    tags: ["Ablatives", "Hybrid", "500-psi class", "Materials"],
    href: "/work/csi",
    externalHref: "https://columbiaspace.org/missions/rockets/"
  },
  {
    id: "thrive",
    title: "Thrive Agritech (YC)",
    role: "GTM Strategy Intern",
    place: "New York / remote",
    dates: "October 26, 2025 - December 14, 2025",
    featured: true,
    blurb: "GTM Strategy Intern: Leamington expansion, 100+ calls, infrastructure positioning",
    summary:
      "Led market intelligence and GTM strategy for Thrive’s expansion into Canadian controlled-environment agriculture at a critical inflection point. Through 100+ calls, primary research, and an expert interview, I mapped Leamington, the largest greenhouse cluster in North America, as a concentrated power structure with specific gatekeepers (OGVG, BioPhi), trust networks, and decision-making patterns that structurally block cold outreach. I developed a GTM strategy centered on positioning Thrive as greenhouse power infrastructure rather than a lighting vendor competing head-on with Philips, plus a lighthouse-customer path: land 2-3 credible installs, use validators to de-risk, then scale through local partners.",
    achievements: [
      "Mapped Leamington market structure: gatekeepers (OGVG, BioPhi), trust networks, relationship-gated outreach",
      "Strategic reframe: position as greenhouse power infrastructure, not fixture brand vs Philips",
      "Lighthouse customer strategy: 2-3 credible installs → validators → local partners",
      "100+ calls, primary research, and expert interview for expansion diligence"
    ],
    tags: ["GTM", "YC-backed", "Leamington", "CEA"],
    href: "/work/thrive",
    externalHref: "https://www.thriveagritech.com"
  },
  {
    id: "ondo",
    title: "ONDO Space · GerGrid",
    role: "Intern · CEO shadowing & product",
    place: "ONDO Space",
    dates: "Summer 2025",
    featured: true,
    blurb: "CEO-level shadowing with Nami Bold; GerGrid RF/GIS network-planning platform",
    summary:
      "As an intern at ONDO Space I worked directly under CEO Nami Bold, shadowing strategic negotiations, partner discussions, and internal decision-making while contributing to research, design validation, technical documentation, and geospatial tool architecture. I educated the broader team on space-tech, satellite infrastructure, and telecom principles; co-developed investor pitches and financial projections; and participated in C-suite conversations shaping long-term strategy. On GerGrid, I helped design an AI-driven telecom network-planning platform fusing ArcGIS terrain models, satellite imagery, population density, and usage data for tower placement and coverage simulations, spanning geospatial modeling, RF optimization with 3D ray-tracing, data engineering, and B2B/B2G SaaS positioning.",
    achievements: [
      "CEO shadowing (Nami Bold): negotiations, partner discussions, pivot planning, investor pitches",
      "Team education on space industry, satellite coverage, and RF fundamentals",
      "GerGrid: ArcGIS DEM/DSM, land-use, RF propagation, 3D ray-tracing, spatial analytics",
      "Differentiator: automated planning replacing slow manual workflows; CAPEX/coverage simulation",
      "ONDO Holding investor pitch (Aug 18, 2025), research experience incorporating ONDO Space"
    ],
    tags: ["ONDO", "GerGrid", "RF", "GIS", "Seraphim"],
    href: "/work/ondo",
    externalHref: "https://ondospace.com"
  },
  {
    id: "micc",
    title: "MICC Capital",
    role: "IB Summer Analyst · Industrials",
    place: "Mongolia",
    dates: "2025",
    featured: true,
    blurb: "8-week IB program: nine deliverables; Gobi HK & Erdenes Tavan Tolgoi on Capital IQ",
    summary:
      "Over an intensive 8-week program I produced nine research deliverables, including two full professional equity research reports on Gobi HK and Erdenes Tavan Tolgoi, both published on S&P Capital IQ, with financial modeling, forecasting, valuation, and ESG analysis. I ran weekly global and domestic market updates, deep dives across Mongolia’s major sectors (commodities, mining, dairy, beverages, fintech, retail, consumer goods), and contributed to Information Memoranda for StorePay and Sartoria. Work spanned DCF, comps, bond-issuance exercises, negotiation workshops, and Business Model Canvas practice, including negotiation case studies with INSEAD MBAs.",
    achievements: [
      "Nine research deliverables; two equity reports (Gobi HK, Erdenes Tavan Tolgoi) on S&P Capital IQ",
      "Weekly market updates; sector deep dives across commodities, mining, dairy, beverages, fintech, retail, consumer",
      "IM drafting for StorePay and Sartoria; bond issuance exercises; negotiation workshops",
      "DCF, comps, ESG/risk analysis, executive-ready research writing"
    ],
    tags: ["IB", "Capital IQ", "Industrials", "DCF"],
    href: "/work/micc",
    externalHref: "https://en.micc.mn"
  },
  {
    id: "mars-v",
    title: "MARS-V",
    role: "Core Member · Design & Engineering",
    place: "Mongolia / MDRS Utah",
    dates: "September 2023 - February 2025",
    featured: true,
    blurb: "EVA suit engineering for MDRS and public campaigns for Mars analog infrastructure",
    summary:
      "EVA-suit prototyping with UCCS collaborators for Utah’s MDRS, alongside investment proposals and in-person campaigns for Mars analog infrastructure.",
    achievements: [
      "Led EVA suit research and engineering with UCCS scientists for MDRS",
      "Campaigns reached 4,500+ stakeholders across 8,000 km of travel",
      "Public lecture (MARS-V Spot, 1,000+ attendees) and national documentary coverage"
    ],
    tags: ["EVA", "MDRS", "Mars analog"],
    href: "/work/mars-v",
    externalHref: "https://www.mars-v.com"
  },
  {
    id: "balloon-summit",
    title: "International Space Balloon Summit",
    role: "Organizer",
    place: "Ulaanbaatar, Mongolia",
    dates: "March 22–23, 2024",
    featured: true,
    blurb:
      "Two-day summit under presidential patronage, public balloon launch + scientific conference",
    summary:
      "The Mongolian Space Research and Science Agency organized the International Space Balloon Summit on March 22–23, 2024, under the patronage of the President of Mongolia. Co-organized with the Ministry of Digital Development, Innovation, and Communications, Koosen Technology College of MUST, New Mongol Technology College, Mongol Koosen, and partner institutions. Day 1: public space balloon launch at the 360 Archery Range of the National Park (March 22). Day 2: Space Balloon Scientific Conference.",
    achievements: [
      "Summit under patronage of the President of Mongolia",
      "Co-organized with Ministry of Digital Development, Innovation, and Communications and academic partners",
      "Public Day-1 balloon launch at National Park; Day-2 scientific conference"
    ],
    tags: ["Balloon", "Outreach", "Conference", "Mongolia"],
    href: "/work/balloon-summit",
    externalHref: "https://www.facebook.com/marsapage/videos/646521701496242/"
  },
  {
    id: "starry-tours",
    title: "Starry Tours Mongolia",
    role: "Founder",
    place: "Mongolia",
    dates: "2023-2024",
    blurb: "First establishment of astro-tourism in Mongolia: dark skies, telescopes, nomadic sky culture",
    summary:
      "Founded Starry Tours Mongolia, the country’s first dedicated astro-tourism project, to bring astronomy engagement and unconventional night-sky experiences to travelers and local audiences under some of Asia’s darkest skies.",
    achievements: [
      "Established Mongolia’s first dedicated astro-tourism offering",
      "Designed experiences around dark-sky viewing, astronomy engagement, and nomadic sky culture",
      "Connected public outreach with observational astronomy in steppe and desert settings"
    ],
    tags: ["Astro-tourism", "Outreach", "Dark skies", "Mongolia"],
    href: "/work/starry-tours"
  },
  {
    id: "kublai",
    title: "Kublai Institute of Astrophysics",
    role: "Astrophysics Research Intern",
    place: "Mongolia",
    dates: "June 2023 - March 2024",
    blurb: "Sole research intern: penumbral lunar eclipses under cosmonaut Gurragchaa",
    summary:
      "Only research intern at Mongolia’s astronomy observatory under guidance of the first cosmonaut from Mongolia, Mr. Gurragchaa, penumbral lunar eclipse studies and planetarium commentary.",
    achievements: [
      "Penumbral lunar eclipse observational studies and time-series analysis",
      "Research assistant and planetarium commentator",
      "Sole research intern under cosmonaut Gurragchaa"
    ],
    tags: ["Astronomy", "Eclipses", "Planetarium"],
    href: "/work/kublai"
  },
  {
    id: "cfa",
    title: "Harvard & Smithsonian CfA",
    role: "Exoplanet Research Apprentice",
    place: "Massachusetts, United States",
    dates: "2022",
    featured: true,
    blurb: "Exoplanet habitability: TESS; K2-18b; EXOFAST on Cannon cluster",
    summary:
      "Assessed habitability of K2-18b (temperate super-Earth, 124 ly) using TESS data and EXOFAST modeling on Harvard’s Cannon cluster; sourced NASA Exoplanet Archive and ExoFOP.",
    achievements: [
      "Analyzed K2-18b mass, orbit, and atmospheric conditions with EXOFAST",
      "Examined planetary and stellar properties of the host star",
      "Ran computations on Harvard’s Cannon cluster using NASA archive / ExoFOP data"
    ],
    tags: ["Exoplanets", "TESS", "CfA", "K2-18b"],
    href: "/work/cfa",
    externalHref: "https://cfa.harvard.edu"
  },
  {
    id: "piano",
    title: "Concert Piano",
    role: "Solo Performer | Concert Pianist",
    place: "Benasque, Aragon, Spain",
    dates: "Jan 2016 - Dec 2018",
    blurb: "International competitions and stages from Spain to Windsor and Moscow",
    summary:
      "Eleven years at the instrument under pianist Saya Sangidorj (Saya Piano School / C.E.M. Tchaikovsky Huesca). Professional invitations from Carnegie Hall and the Mongolian Musical Conservatory; stages including the Queen’s palace, Windsor Castle, and the Mongolian Philharmonic; Grand Prix, gold, and silver across France, Spain, Italy, England, South Korea, and Russia.",
    achievements: [
      "Professional invitations from Carnegie Hall and the Mongolian Musical Conservatory",
      "Performed at the Queen’s palace, Windsor Castle, and the Mongolian Philharmonic",
      "Grand Prix, gold, and silver medals in competitions across six countries",
      "Stages in Paris, Lyon, Madrid, Barcelona, Rome, London, Windsor, Moscow, and more"
    ],
    tags: ["Piano", "Concert", "Competitions", "Saya Sangidorj"],
    href: "/work/piano"
  },
  {
    id: "hur",
    title: "HUR. (EdTech)",
    role: "COO & Founder",
    place: "Ulaanbaatar, Mongolia",
    dates: "April 2024 - November 2025",
    featured: true,
    blurb: "COO & Founder: 22 educators and staff, 120+ colleges, student research hub",
    summary:
      "Founded and scaled an education and research startup building a global student community across 120+ colleges, mentorship, funding access, and peer collaboration.",
    achievements: [
      "Built a team of 22 educators and staff for student programs and mentorship",
      "Networked 120+ colleges; lectured 1,100 students with nationwide reach",
      "Funded student-led research and hosted speakers for real-world projects"
    ],
    tags: ["EdTech", "Founder", "Mentorship"],
    href: "/work/hur",
    externalHref: "https://thehur.com"
  },
  {
    id: "trend-mart",
    title: "Trend Mart Group",
    role: "Founder & CEO",
    place: "Ulaanbaatar, Mongolia",
    dates: "2017-2024",
    featured: true,
    blurb: "Founder from age 12: $1M+ revenue, #1 toy seller, 4 locations, zero funding",
    summary:
      "Bootstrapped Trend Mart Group as a vertically integrated, omnichannel consumer retail company across three brand verticals in Ulaanbaatar. Founded in 2017 and strategically wound down in 2024 when I transitioned to Columbia. At peak: $1M+ lifetime revenue over 7 years, ~50% gross margins, entirely self-funded, 50 employees hired (peak headcount 15), 60+ SKUs, 100K+ organic social followers, 4 retail locations (Shangrilla Mall, Hunnu Mall, Urgoo 2 Cinema district, Sukhbaatar Square), and #1 toy seller in Mongolia in a single calendar year. Brands: Trend Mart (toys), Smart Kids (English literacy bookstore), Home Essentials (home/lifestyle). Product sourcing was hands-on in China without speaking Chinese, manufacturer negotiation, SKU curation, and supplier relationships built on the ground.",
    achievements: [
      "$1M+ lifetime revenue; ~50% gross margins; zero external funding",
      "#1 toy seller in Mongolia in a single calendar year; 60+ SKUs",
      "4 flagship locations including Shangrilla and Hunnu Mall; peak team of 15",
      "Omnichannel + Facebook Live commerce; China sourcing without speaking Chinese",
      "Strategic wind-down for Columbia, exit on own terms, not failure"
    ],
    tags: ["Retail", "Founder", "$1M+", "Toys"],
    href: "/work/trend"
  }
];

export const portfolioRows: PortfolioRow[] = [
  {
    year: "2026",
    cards: [
      {
        id: "nomos",
        title: "Nomos Orbital",
        role: "Founder · product & engineering",
        label: "Nomos",
        description:
          "Founder of Nomos Orbital, a space infrastructure company spanning satellite, ground & cloud. FastAPI · Next.js · SGP4.",
        image: "/paper-assets/nomos-card-hero.png",
        href: "/nomos"
      },
      {
        id: "trex",
        title: "T-REX Black Hole Explorer",
        role: "Founding Engineer",
        label: "T-REX",
        description:
          "NASA Pioneers mission proposal; CAD, thermal/structural analysis, and subsystem integration for an 86 GHz LEO radio telescope.",
        image: "/paper-assets/trex-diagram.jpg",
        href: "/work/trex"
      },
      {
        id: "halo",
        title: "HALO Space Solar Gimbal",
        role: "Rapid Prototyping",
        label: "HALO",
        description:
          "3-DOF parallel pointing platform for CubeSat solar arrays, tip, tilt, and heave from one compact mechanism.",
        image: "/paper-assets/halo-hero.jpg",
        href: "/work/halo"
      },
      {
        id: "csi",
        title: "CSI Rocketry, Ablative Liners",
        role: "Mechanical Eng.",
        label: "CSI",
        description:
          "Ablative pipeline for 6-inch hybrid, phenolic liners, regression rigs, TC heat-flux DAQ, CC-nozzle interface.",
        image: "/paper-assets/csi-hero.jpg",
        href: "/work/csi"
      }
    ]
  },
  {
    year: "2025",
    cards: [
      {
        id: "thrive",
        title: "Thrive Agritech, Horticulture (YC-backed Startup)",
        role: "GTM Strategy Intern",
        label: "Thrive",
        description:
          "Leamington CEA expansion, mapped gatekeepers, infrastructure positioning vs lighting vendor, lighthouse installs; 100+ calls.",
        image: "/paper-assets/thrive-hero.jpg",
        href: "/work/thrive"
      },
      {
        id: "ondo",
        title: "ONDO Space · GerGrid",
        role: "Intern · Product",
        label: "GerGrid",
        description:
          "CEO shadowing with Nami Bold; GerGrid AI telecom planning. ArcGIS, RF ray-tracing, tower placement & coverage simulation.",
        image: "/paper-assets/gergrid-hero.jpg",
        href: "/work/ondo"
      },
      {
        id: "micc",
        title: "MICC Capital, Industrials Investment Banking",
        role: "IB Analyst",
        label: "MICC",
        description:
          "Nine deliverables in 8 weeks; Gobi HK & Erdenes Tavan Tolgoi equity reports on Capital IQ; IMs for StorePay & Sartoria.",
        image: "/paper-assets/micc-hero.jpg",
        href: "/work/micc"
      },
      {
        id: "ares",
        title: "NASA Martian Habitat Mission Design",
        role: "NASA RASC-AL",
        label: "ARES",
        description:
          "Columbia ARES, autonomous Martian habitat for 2037: ISRU, AERODOME, site selection, mass/power budgets under Starship limits.",
        image: "/paper-assets/ares-dome.png",
        href: "/work/ares"
      }
    ]
  },
  {
    year: "2024",
    cards: [
      {
        id: "mars-v",
        title: "MARS-V",
        role: "Design & Engineering",
        label: "MARS-V",
        description:
          "EVA suit engineering for Utah’s MDRS analog station, alongside investment proposals and 8,000 km of in-person campaigns.",
        image: "/paper-assets/marsv-hero.png",
        href: "/work/mars-v"
      },
      {
        id: "balloon-summit",
        title: "International Space Balloon Summit",
        role: "Organizer",
        label: "Balloon Summit",
        description:
          "March 22–23, 2024, presidential patronage; public balloon launch at National Park + scientific conference with ministry and university co-organizers.",
        image: "/paper-assets/balloon-summit-launch.jpg",
        href: "/work/balloon-summit"
      },
      {
        id: "hur",
        title: "HUR. EdTech",
        role: "Founder & COO",
        label: "HUR.",
        description:
          "Built a team of 22 and a network across 120+ colleges for student research, mentorship, and real-world projects.",
        image: "/paper-assets/hur-hero.jpg",
        href: "/work/hur"
      }
    ]
  },
  {
    year: "2023",
    cards: [
      {
        id: "starry-tours",
        title: "Starry Tours Mongolia",
        role: "Founder · Astro-Tourism",
        label: "Starry Tours",
        description:
          "First dedicated astro-tourism project in Mongolia, dark-sky experiences, astronomy engagement, and nomadic sky culture.",
        image: "/paper-assets/starry-tours-hero.jpg",
        imagePosition: "center 40%",
        href: "/work/starry-tours"
      },
      {
        id: "kublai",
        title: "Kublai Institute",
        role: "Assistant Researcher",
        label: "Kublai",
        description:
          "Sole intern, penumbral lunar eclipses and planetarium work under cosmonaut Gurragchaa.",
        image: "/paper-assets/kublai-stars.jpg",
        href: "/work/kublai"
      }
    ]
  },
  {
    year: "2022",
    cards: [
      {
        id: "cfa",
        title: "Harvard & Smithsonian CfA, Exoplanet Research",
        role: "Exoplanet Researcher",
        label: "CfA",
        description:
          "K2-18b habitability with TESS + EXOFAST on Harvard’s Cannon cluster; NASA Exoplanet Archive / ExoFOP data.",
        image: "/paper-assets/cfa-k218b.jpg",
        href: "/work/cfa",
        logos: [
          { src: "/paper-assets/orgs/harvard-logo.svg", alt: "Harvard University" },
          { src: "/paper-assets/orgs/cfa-logo.png", alt: "Center for Astrophysics | Harvard & Smithsonian" }
        ]
      }
    ]
  },
  {
    year: "2018",
    cards: [
      {
        id: "trend-mart",
        title: "Trend Mart Group",
        role: "Founder & CEO",
        label: "Trend Mart",
        description:
          "From age 12: $1M+ revenue, #1 toy seller in Mongolia, 4 locations, ~50% margins, zero funding, wound down for Columbia.",
        image: "/paper-assets/trend-hero.jpg",
        href: "/work/trend"
      }
    ]
  },
  {
    year: "2016",
    cards: [
      {
        id: "piano",
        title: "Concert Piano Journey",
        role: "Solo Performer · Concert Pianist",
        label: "Piano",
        description:
          "Saya Piano School / C.E.M. Tchaikovsky: Carnegie Hall and Mongolian Conservatory invitations; Windsor Castle; medals across Europe and Asia.",
        image: "/paper-assets/piano-hero.png",
        imagePosition: "center 35%",
        href: "/work/piano"
      }
    ]
  }
];

export const organizationLinks: LinkItem[] = [
  { label: "T-REX", href: "https://www.t-rexsat.org", external: true },
  {
    label: "Harvard & Smithsonian CfA",
    href: "https://cfa.harvard.edu",
    external: true
  },
  {
    label: "Columbia Space Initiative",
    href: "https://columbiaspace.org",
    external: true
  },
  { label: "Thrive Agritech", href: "https://www.thriveagritech.com", external: true },
  { label: "ONDO Space", href: "https://ondospace.com", external: true },
  { label: "MICC", href: "https://en.micc.mn", external: true },
  { label: "Seraphim", href: "https://seraphim.vc", external: true },
  { label: "Brown", href: "https://brown.edu", external: true },
  { label: "NASA JPL", href: "https://jpl.nasa.gov", external: true },
  {
    label: "Princeton Space Physics",
    href: "https://spacephysics.princeton.edu",
    external: true
  }
];

export const nomos = {
  hero: {
    label: "NOMOS ORBITAL / SPACE INFRASTRUCTURE",
    headline: "Space infrastructure connecting satellite, ground, and cloud systems.",
    lede: "Nomos Orbital is a space infrastructure company. Its current software combines satellite catalogs, ground-station records, and calculated orbital contact windows."
  },
  continuity: {
    label: "THE PLANNING PROBLEM",
    headline: "A satellite pass is only one part of a mission.",
    body: "An observation also needs a ground contact to receive its data and compute resources to process it. Nomos brings these choices into one plan so users can compare feasibility and inspect the information behind a recommendation."
  },
  cortex: {
    label: "PRODUCT WORKFLOW",
    headline: "From a mission objective to ranked infrastructure options.",
    body: "The current software combines orbital calculations with sourced infrastructure records. The public demo uses real orbital mathematics over pinned public data; compute execution, detections, and confidence scores are simulated. Provider capabilities still require confirmation.",
    loops: [
      ["Define the mission", "Specify the observation or space-data objective and its constraints."],
      ["Calculate access", "Use SGP4 and Skyfield to calculate orbital passes and contact windows."],
      ["Compare plans", "Review satellite, ground, and compute options with their sources and unresolved constraints."]
    ]
  },
  requirements: [
    ["Traceable sources", "Keep catalog entries, station locations, and capability sources attached to the plan."],
    ["Calculated contact windows", "Use orbital propagation to estimate when a spacecraft can communicate with a ground station."],
    ["Explicit integration status", "Distinguish a planning recommendation from a booked service or an executed mission."]
  ],
  research: [
    ["R-01", "Space infrastructure review", "A 30-page review of policy, technology, and capabilities completed at Columbia.", "FOUNDATIONAL RESEARCH"],
    ["R-02", "Orbital access", "SGP4 and Skyfield calculations for satellite passes and ground contact windows.", "IMPLEMENTED IN MVP"],
    ["R-03", "Provider capabilities", "Sourced infrastructure records and explicit gaps where provider integrations are incomplete.", "PRODUCT DEVELOPMENT"],
    ["R-04", "Autonomy during communication delays", "Longer-term research into what a spacecraft can decide locally when Earth contact is unavailable.", "RESEARCH DIRECTION"],
    ["R-05", "Preserving mission context", "Longer-term research into retaining data provenance and decision history across tools and operators.", "RESEARCH DIRECTION"]
  ],
  program: [
    ["Mission-planning MVP", "Next.js interface, FastAPI backend, and Python SDK."],
    ["Network atlas", "PostGIS-backed infrastructure records with ground-station locations and orbital geometry."],
    ["Contact-window calculations", "SGP4 and Skyfield support the orbital access calculations."],
    ["Provider integrations", "Booking and execution require provider connections beyond the current planning workflow."]
  ]
};

export const publications: PublicationPiece[] = [
  {
    id: "orchlon",
    title: "Space and the art of wonder",
    date: "2026",
    season: "Summer",
    context: "lectures",
    format: "School lecture",
    venue: "Orchlon International School",
    summary: "A conversation at Orchlon International School about the space industry and the philosophy of wonder.",
    intro: "How does looking up at the night sky turn into a life spent working on spacecraft?",
    body: "At Orchlon International School in Mongolia, I spoke to several classes about the space industry. The engineering question was how to build something that works in orbit. The philosophical one was why a distant point of light makes us want to go there at all.",
    note: "We talked about wonder as the beginning of an investigation. I also gave away books for the students to take home over the summer.",
    image: "/paper-assets/starry-tours-cosmos.jpg",
    imageCaption: "Under the Milky Way, from the Starry Tours archive."
  },
  {
    id: "nova-x-columbia",
    title: "A walk through Columbia",
    date: "2026-05-23",
    context: "interviews",
    format: "Video interview",
    venue: "NOVA X SPACE",
    summary: "Campus life and the American college application process, in Mongolian.",
    intro: "A campus tour gives students a way to picture the ordinary days that come after an acceptance letter.",
    body: "For the second episode of NOVA X Tour, I walked through the places I use every day at Columbia University. Along the way, I talked about my own application, from deciding what to write in an essay to asking for recommendations.",
    note: "We recorded the interview in Mongolian for students and families weighing a decision to study in the United States.",
    image: "/paper-assets/pub-nova-columbia.png",
    recordingTitle: "NOVA X Tour #2 · Columbia Campus",
    href: "https://youtu.be/_CKEw4vLGpM",
    videoEmbed: "https://www.youtube.com/embed/_CKEw4vLGpM",
    linkLabel: "Watch on YouTube",
    audience: [{ value: "~5,000", label: "YouTube views" }]
  },
  {
    id: "unread-journal",
    title: "UNREAD Journal",
    date: "2026-03-17",
    context: "press",
    format: "Journal profile",
    venue: "UNREAD Today",
    summary: "A day in New York, from physics at Columbia to a proposal for a radio telescope in space.",
    intro: "UNREAD asked me to walk readers through an ordinary day in New York, hour by hour.",
    body: "The profile follows my physics studies at Columbia and my work on T-REX, a proposed radio telescope in space. Its target is Sagittarius A*, the black hole at the center of our galaxy.",
    note: "The day appears as a timeline online and as a newspaper spread in the print edition distributed across Mongolia.",
    image: "/paper-assets/pub-unread-source.png",
    previewImage: "/paper-assets/pub-unread-print.png",
    imageCaption: "UNREAD Today’s online edition of the profile.",
    href: "https://unread.today/c/journal-tsogt",
    relatedLinks: [{ label: "UNREAD Newspaper", href: "https://newspaper.mn/" }, { label: "The T-REX project", href: "/work/trex" }],
    linkLabel: "Read full interview",
    audience: [{ value: "10,000", label: "Print copies" }, { value: "~100,000", label: "Views" }],
    figures: [
      {
        image: "/paper-assets/pub-unread-print.png",
        caption: "The profile in UNREAD’s print edition."
      }
    ]
  },
  {
    id: "deeptech-decoded",
    title: "Deeptech Decoded",
    date: "2026-01-01",
    context: "film-audio",
    format: "Podcast series",
    venue: "Deeptech Decoded",
    summary: "A podcast and newsletter with founders and researchers working in quantum technology, AI, and space.",
    intro: "What has to happen between a promising research result and a product someone can use?",
    body: "I’m a founding member of Deeptech Decoded. We ask founders, researchers, and operators to walk us through the technical decisions behind their work, from quantum technology to infrastructure in orbit.",
    note: "The series pairs recorded conversations with a newsletter, so readers can follow a topic across episodes.",
    image: "/paper-assets/pub-deeptech-decoded.png",
    recordingTitle: "Deeptech Decoded · Featured episode",
    videoEmbed: "https://www.youtube.com/embed/QA14lpyDOuE",
    relatedLinks: [
      {
        label: "Watch the featured episode",
        href: "https://www.youtube.com/watch?v=QA14lpyDOuE"
      },
      {
        label: "Episodes on YouTube",
        href: "https://www.youtube.com/@deeptechdecodedai/videos"
      },
      {
        label: "Episodes & newsletter",
        href: "https://deeptech-decoded.com/episodes"
      }
    ]
  },
  {
    id: "johnathan-bi",
    title: "Machiavelli’s two republics",
    date: "2025-10-01",
    context: "lectures",
    format: "Lecture dialogue",
    venue: "Johnathan Bi",
    summary: "A dialogue with Johnathan Bi on Sparta, Rome, and the place of conflict in a republic.",
    intro: "What makes a republic last? For Machiavelli, the answer depends in part on whether it plans to expand.",
    body: "In this exchange with Johnathan Bi, we compared the stability of Sparta’s institutions with the demands of Roman expansion. Rome poses a puzzle. Could conflict among its citizens help keep the republic alive?",
    note: "The recording opens at 30:37, where our exchange begins.",
    image: "/paper-assets/pub-1.png",
    recordingTitle: "Johnathan Bi · Machiavelli lecture",
    href: "https://www.youtube.com/watch?v=zXUvEN-LI_M&t=1837s",
    videoEmbed: "https://www.youtube.com/embed/zXUvEN-LI_M?start=1837&rel=0",
    linkLabel: "Watch on YouTube"
  },
  {
    id: "coolppl",
    title: "Space projects at Columbia",
    date: "2025-08-01",
    context: "interviews",
    format: "Short interview",
    venue: "Columbia Entrepreneurship",
    summary: "A short conversation for Columbia Entrepreneurship’s Coolppldoingcoolthings series.",
    intro: "Columbia Entrepreneurship asked what I was working on in space technology and where I hoped to take it.",
    body: "The interview appeared on Instagram as part of Coolppldoingcoolthings, a series about people developing new projects at Columbia. It’s a snapshot of what I wanted to try next that summer.",
    image: "/paper-assets/pub-2.png",
    recordingTitle: "Coolppldoingcoolthings · Columbia Entrepreneurship",
    href: "https://www.instagram.com/reel/DWfFiXGChkw",
    linkLabel: "Watch on Instagram",
    audience: [{ value: "~20,000", label: "Total views" }]
  },
  {
    id: "hur-education",
    title: "Fifty books and a day of science",
    date: "2025",
    season: "Summer",
    context: "lectures",
    format: "Community event",
    venue: "HUR Education",
    summary: "HUR Education, Gobi Scholars, and Science Café Ulaanbaatar brought talks and experiments together.",
    intro: "At HUR Education’s summer philanthropy event, I gave a talk and handed out 50 books.",
    body: [
      "We partnered with ",
      { label: "Gobi Scholars", href: "https://www.gobischolars.com/" },
      " and ",
      { label: "Science Café Ulaanbaatar", href: "https://www.instagram.com/sciencecafeub/" },
      " for a day of speeches, consultations, and hands-on science experiments."
    ],
    note: "For a student with a question about their own education, the most useful part of a public talk might be the conversation that follows. The consultations made time for those questions.",
    image: "/paper-assets/reading-collage/sunlit-study.jpg",
    imageCaption: "A sunlit study room. Illustrative photograph.",
    relatedLinks: [{ label: "HUR Education in the portfolio", href: "/work/hur" }]
  },
  {
    id: "micc",
    title: "The history of work, from Earth to orbit",
    date: "2025",
    season: "Summer",
    context: "lectures",
    format: "Talk",
    venue: "MICC Capital",
    summary: "A talk at MICC on finance, accelerationism, and the future of work in space.",
    intro: "What kinds of work would a space economy create, and who would finance them?",
    body: "During my summer at MICC, I gave a talk about the history of work. I drew on Yuval Noah Harari’s writing to trace how changes in technology have shaped the way people organize labor.",
    note: "At an investment bank, accelerationism raised a question of timing. A space company might spend years building infrastructure before it earns its first dollar. If we want technology to advance faster, who will invest in that interval?",
    image: "/paper-assets/micc-hero.jpg",
    imageCaption: "Looking up through the financial district. Illustrative photograph.",
    relatedLinks: [{ label: "My summer at MICC", href: "/work/micc" }]
  },
  {
    id: "ondo-space",
    title: "ONDO Space on CNN",
    date: "2025-02-03",
    context: "press",
    format: "TV feature",
    venue: "CNN World",
    summary: "Inside Mongolia’s commercial satellite industry and the team behind ONDO’s CubeSats.",
    intro: "CNN World profiled the team behind Mongolia’s first commercial space startup.",
    body: "The feature introduces ONDO Space through its CubeSats. The photographs here show the hardware up close, from the satellite chassis to the cleanroom where the team prepared for launch.",
    note: "My internship at ONDO covered product strategy, telecom planning, and investor materials. The launch footage here complements CNN’s reporting on the company.",
    image: "/paper-assets/pub-ondo-flag.jpg",
    recordingTitle: "ONDO satellite launch footage",
    href: "https://edition.cnn.com/2025/02/03/world/video/mongolia-ondo-space-satellite-spc-hnk",
    linkLabel: "Watch the CNN feature",
    // CNN’s player is not iframe-embeddable; launch footage plays on-page, CNN is the headline link.
    videoEmbed: "https://www.youtube.com/embed/XYtd6zP3DHQ",
    figures: [
      {
        image: "/paper-assets/pub-ondo-cleanroom.jpg",
        caption:
          "Cleanroom integration ahead of a Transporter rideshare. ONDO CubeSats on the bench with Exolaunch and Spire."
      },
      {
        image: "/paper-assets/pub-ondo-satellite.jpg",
        caption:
          "ONDO CubeSat chassis, the commercial hardware behind Mongolia’s first private satellites."
      }
    ],
    relatedLinks: [
      {
        label: "New Space Intelligence × ONDO MoU",
        href: "https://www.newspaceint.com/post/ondospace"
      },
      {
        label: "ispace × ONDO lunar collaboration",
        href: "https://www.ispace-inc.com/2024/12/04/ispace-signs-memorandum-of-understanding-with-ondo-space-to-strategically-collaborate-for-future-lunar-programs-in-mongolia/"
      },
      {
        label: "ONDO satellite launch footage",
        href: "https://youtu.be/XYtd6zP3DHQ?si=X_RpIeefF3VtgNfz"
      }
    ]
  },
  {
    id: "mars-v-spot",
    title: "MARS V SPOT",
    date: "2024-06-01",
    context: "lectures",
    format: "Public lecture",
    venue: "MARS-V",
    summary: "A public lecture in Mongolia on what an expedition on Earth can teach us about Mars.",
    intro: "How do you prepare for a journey to Mars while the entire crew is still on Earth?",
    body: "At MARS V SPOT, I introduced the idea of a Mars analog, a place on Earth where a crew can rehearse parts of a mission. The lecture explored how the MARS-V program in Mongolia approaches that work.",
    note: "The event was held in collaboration with the Government of Mongolia. More than 1,000 people attended, and Mongolian National Television later broadcast the lecture.",
    image: "/paper-assets/mars-v/spot-poster.jpg",
    previewImage: "/paper-assets/mars-v/spot-stage.jpg",
    imageCaption: "MARS V SPOT · Original event poster",
    href: "https://www.marssociety.org/news/2023/08/04/update-about-mongolas-partnership-with-the-mars-society-its-growing-involvement-in-space/",
    linkLabel: "MARS-V at the Mars Society",
    audience: [{ value: "1,000+", label: "Attendees" }],
    relatedLinks: [
      {
        label: "MARSA × Mars Society convention talk (2020)",
        href: "https://www.youtube.com/watch?v=4SY2ag4kLbM"
      }
    ],
    figures: [
      { image: "/paper-assets/mars-v/spot-stage.jpg", caption: "Illuminated MARS-V lettering on the event stage." },
      { image: "/paper-assets/mars-v/science-fiction-program.jpg", caption: "Science-fiction screening and discussion program posters." }
    ]
  },
  {
    id: "mars-is-not-far",
    title: "Mars is not far II",
    date: "2024-04-01",
    context: "film-audio",
    format: "Documentary",
    venue: "MARS-V",
    summary: "A documentary following the people and fieldwork behind Mongolia’s Mars analog program.",
    intro: "Mars is not far II follows the preparations for a simulated Mars mission in Mongolia.",
    body: "The film introduces the people behind MARS-V and the terrain they use to study life on a mission. Thirteen national television outlets carried the documentary across Mongolia.",
    note: "The broadcast poster lists the participating stations. The production photograph shows how the team set up the interview room.",
    image: "/paper-assets/mars-v/documentary-poster.jpg",
    previewImage: "/paper-assets/mars-v/documentary-lighting.jpg",
    imageCaption: "Mars is not far II · Broadcast poster",
    href: "/paper-assets/mars-v/documentary-poster.jpg",
    linkLabel: "View the broadcast poster",
    audience: [{ value: "13", label: "TV outlets" }],
    figures: [
      { image: "/paper-assets/mars-v/documentary-lighting.jpg", caption: "Lighting setup in the MARS-V interview room, with the project flag and helmet." }
    ]
  }
];

export const feedingTheMind: MindColumn[] = [
  {
    label: "Reading",
    items: [
      "Buddhist & classic philosophy",
      "Political philosophy",
      "Jazz scores & composition notes",
      "Visual arts references"
    ]
  },
  {
    label: "Projects",
    items: [
      "T-REX Black Hole Explorer research",
      "Stellarator coil experiments",
      "Music composition sketches"
    ]
  }
];

/** Columbia Contemporary Civilization shelves (CC1101 / CC1102). */
export const mindShelves: MindShelf[] = [
  {
    id: "fall",
    label: "Fall",
    code: "CC1101",
    meta: "Ancient to early modern",
    books: [
      {
        id: "i-ching",
        title: "I Ching",
        author: "Anonymous · translated by John Minford",
        cover: "/paper-assets/books/curated/i-ching-9780143106920.jpg"
      },
      {
        id: "mahabharata",
        title: "Mahabharata",
        author: "Traditionally attributed to Vyasa · translated by John D. Smith",
        cover: "/paper-assets/books/curated/mahabharata-9780140446814.jpg"
      },
      {
        id: "art-of-war",
        title: "The Art of War",
        author: "Sun Tzu",
        cover: "/paper-assets/books/curated/art-of-war-9780143105756.jpg"
      },
      {
        id: "republic",
        title: "Republic",
        author: "Plato",
        cover: "/paper-assets/books/curated/republic-9781857150988.webp"
      },
      {
        id: "nicomachean-ethics",
        title: "Nicomachean Ethics",
        author: "Aristotle",
        cover: "/paper-assets/books/curated/nicomachean-ethics-9781647922795.webp"
      },
      {
        id: "politics",
        title: "Politics",
        author: "Aristotle",
        cover: "/paper-assets/books/curated/politics-9780674992917.webp"
      },
      {
        id: "letter-to-menoeceus",
        title: "Letter to Menoeceus",
        author: "Epicurus",
        cover: "/paper-assets/books/curated/letter-to-menoeceus-9780143107217.webp",
        spineLabel: "Menoeceus"
      },
      {
        id: "handbook",
        title: "Handbook",
        author: "Epictetus",
        cover: "/paper-assets/books/curated/handbook-9780241764060.webp"
      },
      {
        id: "meditations",
        title: "Meditations",
        author: "Marcus Aurelius",
        cover: "/paper-assets/books/curated/meditations-9780141395869.webp"
      },
      {
        id: "city-of-god",
        title: "City of God",
        author: "Augustine",
        cover: "/paper-assets/books/curated/city-of-god-9780679600879.webp"
      },
      {
        id: "quran",
        title: "The Qur'an",
        author: "",
        cover: "/paper-assets/books/curated/quran-9780061125867.webp",
        spineLabel: "The Qur'an"
      },
      {
        id: "hayy-ibn-yaqzan",
        title: "Hayy Ibn Yaqzan",
        author: "Ibn Tufayl",
        cover: "/paper-assets/books/curated/hayy-ibn-yaqzan-9780226303093.webp",
        spineLabel: "Hayy Ibn Yaqzan"
      },
      {
        id: "rescuer-from-error",
        title: "The Rescuer from Error",
        author: "Al-Ghazali",
        cover: "/paper-assets/books/curated/rescuer-from-error-9781887752275.webp",
        spineLabel: "Rescuer from Error"
      },
      {
        id: "muqaddimah",
        title: "Muqaddimah",
        author: "Ibn Khaldun",
        cover: "/paper-assets/books/curated/muqaddimah-9780691166285.webp"
      },
      {
        id: "city-of-ladies",
        title: "The Book of the City of Ladies",
        author: "Christine de Pizan",
        cover: "/paper-assets/books/curated/city-of-ladies-9780892552306.webp",
        spineLabel: "City of Ladies"
      },
      {
        id: "prince",
        title: "The Prince",
        author: "Machiavelli",
        cover: "/paper-assets/books/curated/prince-9780141395876.webp",
        spineLabel: "The Prince"
      },
      {
        id: "discourse-on-method",
        title: "Discourse on Method",
        author: "Descartes",
        cover: "/paper-assets/books/curated/discourse-on-method-9780140446999.webp",
        spineLabel: "Discourse"
      },
      {
        id: "leviathan",
        title: "Leviathan",
        author: "Hobbes",
        cover: "/paper-assets/books/curated/leviathan-9780141395098.webp"
      },
      {
        id: "second-treatise",
        title: "Second Treatise of Government",
        author: "Locke",
        cover: "/paper-assets/books/curated/second-treatise-9780393428926.webp",
        spineLabel: "Second Treatise"
      },
      {
        id: "discourse-on-inequality",
        title: "Discourse on Inequality",
        author: "Rousseau",
        cover: "/paper-assets/books/curated/discourse-on-inequality-9780140444391.webp",
        spineLabel: "Inequality"
      },
      {
        id: "social-contract",
        title: "The Social Contract",
        author: "Rousseau",
        cover: "/paper-assets/books/curated/social-contract-9781857151626.webp",
        spineLabel: "Social Contract"
      }
    ]
  },
  {
    id: "spring",
    label: "Spring",
    code: "CC1102",
    meta: "Modern political thought",
    books: [
      {
        id: "wealth-of-nations",
        title: "The Wealth of Nations",
        author: "Adam Smith",
        cover: "/paper-assets/books/curated/wealth-of-nations-9780679424734.webp",
        spineLabel: "Wealth of Nations"
      },
      {
        id: "groundwork",
        title: "Groundwork of the Metaphysics of Morals",
        author: "Immanuel Kant",
        cover: "/paper-assets/books/curated/groundwork-9781107008519.webp",
        spineLabel: "Groundwork"
      },
      {
        id: "what-is-enlightenment",
        title: "What is Enlightenment?",
        author: "Immanuel Kant",
        cover: "/paper-assets/books/curated/what-is-enlightenment-9780141043883.webp",
        spineLabel: "Enlightenment"
      },
      {
        id: "vindication",
        title: "A Vindication of the Rights of Woman",
        author: "Mary Wollstonecraft",
        cover: "/paper-assets/books/curated/vindication-9781857150865.webp",
        spineLabel: "Vindication"
      },
      {
        id: "democracy-in-america",
        title: "Democracy in America",
        author: "Alexis de Tocqueville",
        cover: "/paper-assets/books/curated/democracy-in-america-9781931082549.webp",
        spineLabel: "Democracy"
      },
      {
        id: "narrative-douglass",
        title: "Narrative of the Life of Frederick Douglass",
        author: "Frederick Douglass",
        cover: "/paper-assets/books/curated/narrative-douglass-9781529040302.webp",
        spineLabel: "Douglass"
      },
      {
        id: "on-liberty",
        title: "On Liberty",
        author: "John Stuart Mill",
        cover: "/paper-assets/books/curated/on-liberty-9780141441474.webp"
      },
      {
        id: "marx-engels-reader",
        title: "The Marx-Engels Reader",
        author: "Karl Marx & Friedrich Engels",
        cover: "/paper-assets/books/curated/marx-engels-reader-9780393090406.webp",
        spineLabel: "Marx-Engels"
      },
      {
        id: "genealogy-of-morals",
        title: "On the Genealogy of Morals",
        author: "Friedrich Nietzsche",
        cover: "/paper-assets/books/curated/genealogy-of-morals-9781647922818.webp",
        spineLabel: "Genealogy"
      },
      {
        id: "civilization-and-its-discontents",
        title: "Civilization and Its Discontents",
        author: "Sigmund Freud",
        cover: "/paper-assets/books/curated/civilization-and-its-discontents-9780141018997.webp",
        spineLabel: "Civilization"
      },
      {
        id: "souls-of-black-folk",
        title: "The Souls of Black Folk",
        author: "W.E.B. Du Bois",
        cover: "/paper-assets/books/curated/souls-of-black-folk-9780143134435.webp"
      },
      {
        id: "annihilation-of-caste",
        title: "Annihilation of Caste",
        author: "B.R. Ambedkar",
        cover: "/paper-assets/books/curated/annihilation-of-caste-9781781688311.webp",
        spineLabel: "Ambedkar"
      },
      {
        id: "hind-swaraj",
        title: "Hind Swaraj",
        author: "M.K. Gandhi",
        cover: "/paper-assets/books/curated/hind-swaraj-9780521197038.webp"
      },
      {
        id: "second-sex",
        title: "The Second Sex",
        author: "Simone de Beauvoir",
        cover: "/paper-assets/books/curated/second-sex-9780099595731.webp",
        spineLabel: "Second Sex"
      },
      {
        id: "wretched-of-the-earth",
        title: "The Wretched of the Earth",
        author: "Frantz Fanon",
        cover: "/paper-assets/books/curated/wretched-of-the-earth-9780802158635.webp",
        spineLabel: "Fanon"
      },
      {
        id: "human-condition",
        title: "The Human Condition",
        author: "Hannah Arendt",
        cover: "/paper-assets/books/human-condition.jpg",
        spineLabel: "Arendt"
      },
      {
        id: "letter-birmingham",
        title: "Letter from Birmingham Jail",
        author: "Martin Luther King Jr.",
        cover: "/paper-assets/books/curated/letter-birmingham-9780063425811.webp",
        spineLabel: "Birmingham Jail"
      },
      {
        id: "discipline-and-punish",
        title: "Discipline and Punish",
        author: "Michel Foucault",
        cover: "/paper-assets/books/curated/discipline-and-punish-9780241386019.webp",
        spineLabel: "Foucault"
      }
    ]
  }
];

export const calendarLanes: CalendarLane[] = [
  {
    label: "Based in",
    title: "New York",
    note: "Around Columbia, coffee welcome.",
    tone: "solid",
    open: false
  },
  {
    label: "Past itinerary",
    dates: "Aug 8-20",
    title: "San Francisco",
    note: "Previous Bay Area travel plan.",
    tone: "dashed",
    open: false
  },
  {
    label: "Past itinerary",
    dates: "Aug 20-26",
    title: "Los Angeles",
    note: "Previous Los Angeles travel plan.",
    tone: "dashed",
    open: false
  },
  {
    label: "Past itinerary",
    dates: "Aug 26 - Sep 1",
    title: "Seattle · Redmond",
    note: "Previous Washington-area travel plan.",
    tone: "dashed",
    open: false
  },
  {
    label: "Past itinerary",
    dates: "Sep 23-24",
    title: "Houston",
    note: "Payload Off World · Space Center Houston",
    tone: "event",
    open: false,
    org: "Payload",
    href: "https://payloadspace.com/event/off-world/",
    logo: "/paper-assets/events/payload-logo-pro.svg",
    image: "/paper-assets/events/off-world-summit.jpg"
  }
];

export const calendarPhotos: { src: string; alt: string; wide?: boolean }[] = [
  { src: "/paper-assets/calendar/nypl.jpg", alt: "New York Public Library at night" },
  { src: "/paper-assets/calendar/russian-tea-room.jpg", alt: "Russian Tea Room awning on a rainy street" },
  { src: "/paper-assets/calendar/world-leaders-forum.jpg", alt: "Columbia University World Leaders Forum", wide: true },
  { src: "/paper-assets/calendar/fayerweather.jpg", alt: "Fayerweather Hall at Columbia in evening light" },
  { src: "/paper-assets/calendar/subway-sign.jpg", alt: "Downtown and Brooklyn subway sign", wide: true },
  { src: "/paper-assets/calendar/bridge.jpg", alt: "Stone bridge tower against blue sky", wide: true },
  { src: "/paper-assets/calendar-visual.jpg", alt: "Calendar visual", wide: true },
  { src: "/paper-assets/calendar/utopia.jpg", alt: "UTOPIA on a screen", wide: true }
];

export const contactChannels: LinkItem[] = [
  {
    label: "Academic Email",
    note: "tsogt.e@columbia.edu",
    href: "mailto:tsogt.e@columbia.edu"
  },
  {
    label: "LinkedIn",
    note: "Professional profile",
    href: "https://www.linkedin.com/in/tsogt-enkhbat-/",
    external: true
  },
  {
    label: "X",
    note: "@the_tallerpoppy",
    href: "https://x.com/the_tallerpoppy",
    external: true
  },
  {
    label: "Instagram · Personal",
    note: "@tsokue___",
    href: "https://www.instagram.com/tsokue___/?hl=en",
    external: true
  },
  {
    label: "Instagram · Professional",
    note: "@todd.enk",
    href: "https://www.instagram.com/todd.enk/",
    external: true
  },
  {
    label: "Nomos Orbital",
    note: "Company site",
    href: "https://nomosorbital.com",
    external: true
  },
  {
    label: "Goodreads",
    note: "Reading list",
    href: "https://www.goodreads.com/user/show/189398350-tsogt-enkhbat",
    external: true
  },
  {
    label: "Letterboxd",
    note: "Film diary",
    href: "https://boxd.it/m92mb",
    external: true
  }
];

export type ContactMapItem = LinkItem & { glyph: string };

export const contactMap: { left: ContactMapItem[]; right: ContactMapItem[] } = {
  left: [
    {
      label: "Academic Email",
      note: "tsogt.e@columbia.edu",
      href: "mailto:tsogt.e@columbia.edu",
      glyph: "@"
    },
    {
      label: "LinkedIn",
      note: "Professional profile",
      href: "https://www.linkedin.com/in/tsogt-enkhbat-/",
      external: true,
      glyph: "in"
    },
    {
      label: "Instagram · Personal",
      note: "@tsokue___",
      href: "https://www.instagram.com/tsokue___/?hl=en",
      external: true,
      glyph: "◎"
    },
    {
      label: "Goodreads",
      note: "Reading list",
      href: "https://www.goodreads.com/user/show/189398350-tsogt-enkhbat",
      external: true,
      glyph: "G"
    },
    {
      label: "GitHub",
      note: "@todd-enkhbat",
      href: "https://github.com/todd-enkhbat",
      external: true,
      glyph: "GH"
    }
  ],
  right: [
    {
      label: "X Profile",
      note: "@the_tallerpoppy",
      href: "https://x.com/the_tallerpoppy",
      external: true,
      glyph: "𝕏"
    },
    {
      label: "Instagram · Professional",
      note: "@todd.enk",
      href: "https://www.instagram.com/todd.enk/",
      external: true,
      glyph: "◎"
    },
    {
      label: "Nomos Orbital",
      note: "Company site",
      href: "https://nomosorbital.com",
      external: true,
      glyph: "N"
    },
    {
      label: "Letterboxd",
      note: "Film diary",
      href: "https://boxd.it/m92mb",
      external: true,
      glyph: "LB"
    },
    {
      label: "Substack",
      note: "@thetallerpoppy",
      href: "https://substack.com/@thetallerpoppy",
      external: true,
      glyph: "S"
    }
  ]
};

export const trainings = [
  {
    id: "philosophy",
    title: "Philosophical Training",
    subtitle: "Classical philosophy, Buddhism, and the philosophy of physics",
    body: "I study classical philosophy at Columbia, with a particular interest in David Albert’s work on time and statistical mechanics. Outside the syllabus, I study Buddhist philosophy with Tibetan teachers in the Nalanda lineage and read Jorge Luis Borges.",
    image: "/paper-assets/train-armillary.png"
  },
  {
    id: "physics",
    title: "Physics Training",
    subtitle: "Columbia physics and spacecraft engineering",
    body: "I double major in philosophy and physics at Columbia, with a minor in AI. Brian Greene’s Origins and Meaning course connected cosmology with readings by Russell, Tolstoy, and Ernest Becker. My project work includes exoplanet modeling, EVA suit research, Mars habitat systems, and spacecraft studies for T-REX.",
    image: "/paper-assets/train-column.png"
  }
];
