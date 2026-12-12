import type { ModelKind } from "../lib/portfolioModels";
import retainedProjectMedia from "./retainedProjectMedia.json";

export type ProjectMetric = { value: string; label: string; context?: string };
export type ProjectImage = { src: string; alt: string; caption: string };
export type ProjectChapter = { title: string; paragraphs: string[]; image?: number; supportingImages?: number[]; film?: boolean };
export type ProjectStory = {
  id: string; title: string; shortTitle?: string; lead: string; role: string; year: string;
  category: "Space" | "Business" | "Science" | "Culture";
  status: string; skills: string[]; metrics: ProjectMetric[];
  headline: string; introduction: string; chapters: ProjectChapter[]; images: ProjectImage[];
  links: { label: string; href: string }[];
  model?: ModelKind; modelNote?: string;
  film?: { src: string; poster: string; caption: string; portrait?: boolean };
  cover?: ProjectImage;
  website?: { href: string; label: string; views?: { title: string; description: string; image: ProjectImage; href: string }[] };
  sequence?: { title: string; steps: { title: string; text: string }[] };
};
const asset = (name: string, caption: string, alt = caption): ProjectImage => ({ src: `/paper-assets/${name}`, caption, alt });

export const projectStories: Record<string, ProjectStory> = {
  nomos: {
    id: "nomos", title: "Nomos Orbital", year: "2026–present", category: "Space", role: "Founder · product & engineering",
    film: { src: "/paper-assets/studies/record.mp4", poster: "/paper-assets/studies/record.webp", caption: "A rotating study of the Golden Record, the inspiration for the Nomos mark." },
    status: "Space infrastructure company", skills: ["Orbital mechanics", "Full-stack engineering", "Product design", "Research"],
    lead: "A space infrastructure company connecting satellites, ground stations, and cloud computing.",
    headline: "How does data get from orbit to the ground?",
    introduction: "A satellite can collect an image long before anyone can use it. Nomos brings satellite catalogs, ground station records, and computing options into one place so teams can see when they can reach a satellite and where they can process the data.",
    metrics: [{ value: "API + SDK", label: "infrastructure software", context: "Interface, backend, and Python tooling" }, { value: "30 pages", label: "foundational research", context: "Policy, technology, and capability review at Columbia" }],
    chapters: [
      { title: "From infrastructure research to working software", paragraphs: ["A 30-page review at Columbia explored the policy and technology behind space infrastructure. The resulting software lets teams compare capabilities through a visual interface, an API, or a Python SDK.", "The atlas combines Next.js, FastAPI, and PostGIS. SGP4 and Skyfield calculate orbital passes and contact windows. Each recommendation includes the records and constraints behind it."], image: 0 },
      { title: "Calculated contact windows and provider integration", paragraphs: ["The demo ranks options using orbital calculations and a fixed set of public records. It distinguishes calculated contact windows from catalog entries and flags missing provider capabilities. Compute execution, detections, and confidence scores are simulated.", "Teams can compare options before approaching a provider. Booking services and carrying out a mission still require provider integrations."] }
    ],
    images: [asset("nomos-product.png", "The live Nomos network atlas — sourced ground stations, orbital geometry, and contact windows")],
    links: [{ label: "Open Nomos Orbital", href: "https://nomosorbital.com/" }, { label: "Explore the network atlas", href: "https://nomosorbital.com/network" }, { label: "Read the founding thesis", href: "/nomos" }],
    sequence: { title: "From observation to access", steps: [
      { title: "Objective", text: "Define the observation or space-data task and the constraints that matter to it." },
      { title: "Orbit", text: "Inspect public satellite catalogs and calculate plausible passes using SGP4 and Skyfield." },
      { title: "Ground & cloud", text: "Compare contact windows and the infrastructure needed to move and process the data." },
      { title: "Plan", text: "Review ranked options with their sources, assumptions, and unresolved provider gaps." }
    ] }
  },
  trex: {
    id: "trex", title: "T-REX Black Hole Explorer", shortTitle: "T-REX", year: "2025–present", category: "Space", role: "Founding engineer",
    film: { src: "/paper-assets/studies/satellite.mp4", poster: "/paper-assets/studies/satellite.webp", caption: "T-REX spacecraft concept · Illustrative 3D reconstruction" },
    status: "Student-developed mission proposal", skills: ["Satellite CAD", "Thermal & structural analysis", "Mission simulation", "Subsystem integration"],
    lead: "Spacecraft CAD, thermal analysis, and downlink studies for an 86 GHz radio telescope proposed to image Sagittarius A*.",
    headline: "A moving picture of Sagittarius A*",
    introduction: "The region around Sagittarius A* changes too quickly for a conventional still image. T-REX proposes adding a radio telescope in low Earth orbit to a network on the ground. Together, the telescopes could follow that motion using very-long-baseline interferometry.",
    metrics: [ { value: "86 GHz", label: "observing frequency", context: "Radio-band mission design" }, { value: "~22 min", label: "target time resolution", context: "Proposed black-hole imaging cadence" }, { value: "87 kg", label: "spacecraft mass", context: "Current mission concept" }, { value: "2.5 m", label: "reflector diameter", context: "January 2026 proposal" } ],
    chapters: [
      { title: "Reflector, thermal, and downlink design", film: true, paragraphs: ["Changing the size of the reflector affects the structure that holds it, the heat the spacecraft must manage, and the data it can collect. The team studies those constraints together in CAD models, thermal and structural analyses, observation simulations, and downlink calculations.", "The January 2026 proposal lists contributors from Brown, Columbia, Princeton, and Utah State, with Brown’s Brendan Keith identified as institutional PI. It separately describes correspondence with MIT Lincoln Laboratory about a potential TBIRD-derived downlink."], image: 0 },
      { title: "86 GHz observations at a 22-minute cadence", paragraphs: ["The proposed 86 GHz observations combine an orbiting telescope with ground stations to sample the black hole as it evolves. The spacecraft’s orbit, sensitivity, and data handling all have to support the roughly 22-minute imaging goal.", "T-REX is being developed as a proposal for NASA Pioneers. The mission website and technical proposal provide the current design, science case, and simulation notebooks."], image: 1 }
    ],
    images: [asset("trex-sat.jpg", "T-REX operations architecture — observation, spacecraft, and ground systems"), asset("trex-antenna.jpg", "Space-to-ground interferometry and the observing concept"), asset("trex-diagram.jpg", "Antenna design constraints from the mission study"), asset("trex-fig2.jpg", "Scientific analysis from the T-REX study")],
    links: [{ label: "Visit T-REX", href: "https://www.t-rexsat.org/" }, { label: "Read the mission proposal", href: "https://cdn.b12.io/client_media/PDpwHsnx/e3533923-ed03-11f0-b7d6-0242ac110002-T_REX_Proposal_Jan2026_2.pdf" }],
    model: "satellite", modelNote: "A geometric reconstruction of the radio-telescope concept, informed by the mission diagrams and reflector reference. Component placement is illustrative; this is not flight CAD."
  },
  ares: {
    id: "ares", title: "Autonomous Red-Planet Experimental Shelter", shortTitle: "ARES · Mars habitat", year: "2025", category: "Space", role: "Mission architecture · Columbia ARES / NASA RASC-AL",
    status: "Mission and habitat design study", skills: ["Systems engineering", "ISRU", "Materials research", "Mass & power budgets"],
    lead: "A robotic Mars habitat proposal combining ice extraction, regolith construction, and power systems before crew arrival.",
    headline: "A home on Mars, built before anyone arrives",
    introduction: "A crew landing on Mars needs shelter, water, and power from the first day. Columbia’s Autonomous Red-Planet Experimental Shelter (ARES) proposal for NASA RASC-AL explores how robots could prepare a habitat at an ice-rich site and handle failures without immediate human help.",
    metrics: [{ value: "2037", label: "design deployment horizon", context: "Mission study target" }, { value: "2 phases", label: "deployment → occupancy", context: "Robotic preparation before crew arrival" }],
    chapters: [
      { title: "Ice extraction and landing-site selection", paragraphs: ["The two-phase mission architecture and site-selection logic combine radar mapping, cryospheric analysis, and terrain constraints. Accessible ice matters because the habitat’s water supply and construction process depend on resources already present at the landing site.", "The ISRU work connected MOXIE-derived oxygen production, Aqua Factorem ice extraction, and regolith chemistry for geopolymer cement. Those systems had to support each other under the mission’s mass, power, and payload limits."], image: 0 },
      { title: "AERODOME enclosure and regolith-printed interior", paragraphs: ["The AERODOME study explored a layered TPU, aerogel, and ETFE enclosure with an auxetic structure. The materials and systems study considered pressurization, insulation, radiation exposure, and how the shell would protect construction inside it.", "SPEAR and RASSOR robotics prepare the site and handle regolith; continuous printing forms the interior. That construction sequence depends on Kilopower, thermal loops, and failure-mode analysis."], image: 1 },
      { title: "Mass, power, deployment order, and failure analysis", paragraphs: ["The integrated study evaluates mass and power budgets, technology readiness, risk mitigation, and construction order under Starship payload limits. Each subsystem had to fit into an autonomous deployment sequence, including a response to failures in robotics, thermal loops, or regolith printing."], image: 2 }
    ],
    images: [asset("ares-dome.png", "AERODOME exterior — the team’s original Mars habitat rendering"), asset("ares-section.jpg", "Habitat section: the enclosure and the interior construction system"), asset("ares-baseaxo.jpg", "Axonometric view of the habitat arrangement"), asset("ares-topview.jpg", "Site and habitat plan"), asset("ares-flpl.jpg", "Interior floor plan"), asset("ares-elevation.jpg", "Habitat elevation"), asset("ares-outside.jpg", "Exterior architectural study")],
    links: [], model: "habitat", modelNote: "A spatial reconstruction of the project drawings: geodesic enclosure, printed modules, airlock, and surface equipment. Separate the shell to inspect the interior; dimensions are illustrative.",
    sequence: { title: "Building before the crew arrives", steps: [
      { title: "Select", text: "Use ice, terrain, and radar evidence to choose a site that supports resource extraction and landing." },
      { title: "Prepare", text: "Establish power and use SPEAR / RASSOR robotics to prepare the site and move regolith." },
      { title: "Enclose", text: "Deploy the protective AERODOME and establish the environment needed for interior construction." },
      { title: "Build", text: "Print the habitat interior and commission life-support resources before crew occupancy." }
    ] }
  },
  halo: {
    id: "halo", title: "HALO Space Solar Gimbal", shortTitle: "HALO", year: "2026", category: "Space", role: "Design & engineering · Helios Precision",
    film: { src: "/paper-assets/halo/bench-film.mp4", poster: "/paper-assets/halo/film-poster.jpg", caption: "Silent bench footage of HALO’s assembled mechanism and electronics.", portrait: true },
    status: "Assembled and wired prototype", skills: ["Onshape", "Mechanical design", "3D printing", "Electromechanical assembly"],
    lead: "A 3D-printed, motor-driven platform for pointing CubeSat solar arrays through tip, tilt, and vertical motion.",
    headline: "Keeping a solar panel pointed at the light",
    introduction: "As a satellite changes orientation, its solar panels can turn away from the light. HALO uses three arms beneath a single platform to adjust the panel’s angle and height. The bench prototype brings the printed parts, motors, and light sensors together.",
    metrics: [{ value: "3 DOF", label: "platform motion", context: "Tip, tilt, and heave" }, { value: "3 × NEMA 17", label: "stepper-motor actuation", context: "Paired with A4988 drivers" }],
    chapters: [
      { title: "Three-arm linkage and printed joints", paragraphs: ["Three motor-driven arms support the same platform. Moving their attachment points changes the platform’s tip, tilt, and height. The links need enough clearance to move without colliding, while the joints must fit the printed mounts and fasteners.", "Onshape models defined the motor mounts, paired links, and platform attachments. PLA parts were iterated before the physical mechanism was assembled."], image: 0, supportingImages: [5] },
      { title: "Motor drivers, sensing, and bench integration", paragraphs: ["The prototype uses three NEMA 17 stepper motors, A4988 drivers, an Arduino, and light sensors. Wiring connects the motor drivers and sensors to the assembled mechanism and bench power supply.", "Firmware remained a blocker before powered tracking. The result is an assembled and wired mechanism, with closed-loop control still to validate."], supportingImages: [2, 3, 4] }
    ],
    images: [
      asset("halo/linkage-photo.jpg", "HALO’s assembled three-arm mechanism — printed links, motor mounts, and moving platform"),
      asset("halo/platform-photo.jpg", "Top view of the printed platform and its three supporting arms"),
      asset("halo/electronics-photo.jpg", "Arduino, breadboard wiring, and bench power equipment used during integration"),
      asset("halo/bench-photo.jpg", "The assembled platform alongside its bench electronics"),
      asset("halo/assembly.jpg", "Assembly work: motor hardware, fasteners, and hand tools"),
      asset("halo-cad.jpg", "The CAD assembly and linkage geometry"),
      asset("halo-hero.jpg", "Original design rendering of the HALO mechanism")
    ],
    links: [], model: "gimbal", modelNote: "A reconstruction of the three-arm assembly shown in the project CAD. Separate the components to inspect the geometry; this is not a simulation of measured actuation."
  },
  "trend-mart": {
    id: "trend-mart", title: "Trend Mart Group", year: "2017–2024", category: "Business", role: "Founder & CEO",
    status: "Operated for seven years", skills: ["Product sourcing", "Retail operations", "Hiring", "Supply-chain management"],
    lead: "A self-funded retail group spanning toys, literacy, and home products, developed over seven years.",
    headline: "Growing a store from its own sales",
    introduction: "A small toy business grew into three brands selling toys, literacy products, and home goods. Products came from manufacturers in China and reached customers online and in stores in Ulaanbaatar. Each expansion depended on money the business had already earned.",
    metrics: [{ value: "$1M+", label: "lifetime revenue", context: "Across seven years of operation" }, { value: "4", label: "retail locations", context: "Ulaanbaatar" }, { value: "~50%", label: "gross margin", context: "At peak operation" }, { value: "$0", label: "external funding", context: "Built from operating cash flow" }],
    chapters: [
      { title: "Sourcing, inventory, sales, and staffing", paragraphs: ["Operations covered sourcing, supplier negotiations, product selection, logistics, and sales. The catalog grew to more than 60 SKUs, supported by an online audience of over 100,000 followers and a physical retail presence.", "As the business expanded, so did the operating work: inventory, customer service, hiring, and coordination across locations. The team reached 15 staff at peak, with more than 50 people hired over the life of the company."], image: 0 },
      { title: "Three retail brands and the 2024 closure", paragraphs: ["The group’s three brands served distinct customer needs through a shared retail operation. The same operation handled product sourcing, shipping, inventory, and sales across the three brands.", "The business closed in 2024 when its founder began studying at Columbia."] }
    ], images: [asset("trend-store.jpg", "Trend Home — brand material from the retail group")], links: []
  },
  micc: {
    id: "micc", title: "MICC Capital", year: "2025", category: "Business", role: "Investment banking summer analyst",
    status: "Research published on S&P Capital IQ", skills: ["Financial modeling", "DCF & comparable valuation", "Equity research", "Investment memoranda"],
    lead: "Nine investment research deliverables in eight weeks, including two equity reports published on S&P Capital IQ.",
    headline: "What is a company worth?",
    introduction: "At MICC, a Mongolian investment bank and brokerage, the answer took different forms. Equity reports made a public case for a valuation. Private transaction materials explained how a business earns money to a prospective investor.",
    metrics: [{ value: "9", label: "research deliverables", context: "Completed during the analyst program" }, { value: "2", label: "published equity reports", context: "Gobi HK and Erdenes Tavan Tolgoi · S&P Capital IQ" }, { value: "8 weeks", label: "analyst program" }],
    chapters: [
      { title: "DCF models and published equity reports", paragraphs: ["The financial models used discounted cash flow and comparable-company analysis, alongside sector and ESG research. The analysis needed a clear chain from business assumptions to valuation.", "Two full equity research reports—on Gobi HK and Erdenes Tavan Tolgoi—were published on S&P Capital IQ. The broader set of nine deliverables included market updates, sector research, and transaction-oriented work."] },
      { title: "StorePay and Sartoria information memoranda", paragraphs: ["Information memoranda covered StorePay and Sartoria. That meant adapting the depth of the research to the question at hand: what matters about this company, how does it earn money, and what would a potential investor need to understand?", "The deliverables combined company models, valuation, sector and ESG research, weekly market updates, and investor-facing writing."] }
    ], images: [asset("micc-logo.png", "MICC — Mongolian International Capital Corporation")], links: [{ label: "Visit MICC", href: "https://en.micc.mn/" }]
  },
  "mars-v": {
    id: "mars-v", title: "MARS-V", year: "2023–2025", category: "Space", role: "Core member · design, engineering & fundraising",
    status: "Mars analog research and field campaigns", skills: ["EVA suit research", "Prototyping", "Fundraising", "Public communication"],
    lead: "EVA suit research and prototyping for Mars analog field work, alongside public outreach and infrastructure development.",
    headline: "Testing a suit in the Mongolian landscape",
    introduction: "MARS-V uses fieldwork in Mongolia to study how crews might work on Mars. Research on equipment for trips outside a habitat ran alongside investment proposals and public campaigns to build support for the program.",
    metrics: [{ value: "4,500+", label: "stakeholders reached", context: "Across investment and outreach campaigns" }, { value: "8,000 km", label: "campaign travel" }, { value: "1,000+", label: "lecture audience", context: "MARS-V Spot event" }],
    chapters: [
      { title: "Equipment for work outside the habitat", paragraphs: ["EVA suit research and prototyping involved UCCS collaborators for MDRS. The project connected design choices with the practical requirements of analog field work: people need equipment that supports observation, movement, and operations in a demanding environment."], image: 0 },
      { title: "Fundraising and public presentations", paragraphs: ["Investment proposals and in-person campaigns supported the technical work. Those campaigns reached more than 4,500 stakeholders and covered roughly 8,000 kilometers to build support for Mars analog infrastructure.", "MARS-V Spot brought the effort to an audience of more than 1,000 people, alongside national media appearances. Explaining the project clearly was part of building the support it needed."], image: 1, supportingImages: [4, 5] }
    ],
    images: [asset("mars-v/spacesuit-cutout.png", "EVA suit design study — isolated concept render"), asset("marsv-crew-field.jpg", "MARS-V analog field crew"), asset("marsv-habitat-render.jpg", "Mars analog habitat concept"), asset("marsv-analog-terrain.jpg", "The analog terrain"), asset("mars-v/project-office-sign.jpg", "MARS-V signage in the project workspace"), asset("mars-v/project-office-artwork.jpg", "Mars exploration artwork displayed beneath MARS-V signage"), asset("mars-v/space-exploration-reference.jpg", "Space-exploration reference artwork")], links: [{ label: "Visit MARS-V", href: "https://www.mars-v.com/" }]
  },
  ondo: {
    id: "ondo", title: "ONDO Space / GerGrid", shortTitle: "ONDO Space", year: "2025", category: "Space", role: "Product & strategy intern",
    status: "Telecom planning concept and investor work", skills: ["Geospatial analysis", "RF propagation", "Product strategy", "Investor communication"],
    lead: "A telecom tower-siting concept using terrain, population data, and 3D radio propagation, plus investor materials for ONDO.",
    headline: "Where should the next tower go?",
    introduction: "A radio signal may reach across a valley while missing the people who live there. GerGrid brings terrain, demand, and signal coverage into the same view. The concept grew out of a summer at ONDO working on product strategy and investor materials alongside CEO Nami Bold.",
    metrics: [{ value: "3D", label: "RF propagation analysis", context: "Ray-tracing in the proposed GerGrid workflow" }],
    chapters: [
      { title: "Mapping signal coverage and demand", paragraphs: ["A useful site is more than a point on a map. The proposed workflow combines ArcGIS terrain and surface models, satellite imagery, population and usage data, and radio-frequency ray tracing. The aim was to compare coverage and capital requirements before committing to a location.", "GerGrid brought a technical question—where a signal can travel—together with the commercial question of which coverage is worth building."], image: 0 },
      { title: "ONDO investor materials and technical briefings", paragraphs: ["ONDO Holding’s investor pitch and technical briefings connected satellite and telecom engineering to company decisions: what the product does, why it matters, and how to describe its value precisely."], image: 1 }
    ], images: [asset("pub-ondo-cleanroom.jpg", "ONDO Space cleanroom — company project photography"), asset("pub-ondo-flag.jpg", "The ONDO Space team with its satellites"), asset("pub-ondo-satellite.jpg", "ONDO satellite reference image")],
    links: [{ label: "Visit ONDO Space", href: "https://ondospace.com/" }], model: "cubesat", modelNote: "A simplified reconstruction of the CubeSat in ONDO’s project imagery. Included to explain the hardware context; the satellite is ONDO’s work, not an independently designed satellite.",
    sequence: { title: "From terrain to a siting decision", steps: [ { title: "Terrain", text: "Bring together elevation, surface models, and satellite imagery." }, { title: "Demand", text: "Locate population and expected network usage." }, { title: "Coverage", text: "Model RF propagation and compare candidate tower locations." }, { title: "Investment", text: "Weigh coverage against infrastructure and capital requirements." } ] }
  },
  thrive: {
    id: "thrive", title: "Thrive Agritech", year: "2025", category: "Business", role: "Go-to-market strategy intern",
    status: "Canadian market-entry strategy", skills: ["Primary research", "Market entry", "Customer discovery", "Partnership strategy"],
    lead: "A Y Combinator-backed horticultural lighting startup. Canadian market-entry research included more than 100 grower and partner calls.",
    headline: "How growers choose their lights",
    introduction: "For a grower in Leamington, Ontario, choosing new lights means weighing electrical capacity, operating costs, and the experience of nearby farms. Thrive’s Canadian market study explored who growers turn to when making that decision.",
    metrics: [{ value: "YC-backed", label: "Y Combinator-backed startup", context: "Go-to-market strategy internship" }, { value: "100+", label: "primary research calls", context: "Growers, partners, and market stakeholders" }],
    chapters: [
      { title: "Grower interviews and local distribution partners", paragraphs: ["Primary research identified the decision makers, industry gatekeepers, and partner relationships that shape purchasing. Organizations such as OGVG and BioPhi mattered as potential validators and routes to trusted conversations.", "The positioning strategy connected Thrive’s lighting to greenhouse power infrastructure and facility economics, connecting the product to the investment growers were considering."], image: 0 },
      { title: "Proposal for two or three reference installations", paragraphs: ["The proposed market-entry sequence centered on local partners and two or three reference installations. Those installations were a strategy target, not booked sales. The recommendation gave the team a practical way to demonstrate value, build trust, and earn the next customer."], image: 1 }
    ], images: [asset("thrive-product.jpg", "Thrive’s horticultural lighting hardware"), asset("thrive-facility.jpg", "Greenhouse environment for the market-entry work")], links: [{ label: "Visit Thrive Agritech", href: "https://www.thriveagritech.com/" }]
  },
  csi: {
    id: "csi", title: "CSI Rocketry", shortTitle: "CSI · Ablative liners", year: "2025", category: "Space", role: "Mechanical engineer · Columbia Space Initiative",
    status: "Liner development and test instrumentation", skills: ["Thermal protection", "Fabrication", "Test-rig design", "Data acquisition"],
    lead: "Phenolic liners for a six-inch hybrid rocket, with thermocouple instrumentation to measure ablation and heat penetration.",
    headline: "Measuring what happens beneath the surface",
    introduction: "Columbia Space Initiative needed a repeatable way to evaluate the materials lining its six-inch hybrid rocket chamber. The study paired observations of each sample with a record of how its temperature changed during a test.",
    metrics: [{ value: "6 in", label: "hybrid rocket diameter", context: "Chamber-liner application" }, { value: "3", label: "thermal-response measurements", context: "Ablation, char, and heat penetration" }],
    chapters: [
      { title: "The liner and its interfaces", paragraphs: ["The chamber-liner design includes nozzle-transition bonding, where the material and mechanical interface both affect performance. Fabrication included molds, resin-mixing procedures, and regression-test rigs.", "A repeatable process matters because inconsistent specimens make test results hard to compare. The test program established the team’s first reproducible method for evaluating ablation, char formation, and thermal penetration."] },
      { title: "Thermocouple instrumentation and data acquisition", paragraphs: ["Heat-flux tests use thermocouples, MAX31855 interfaces, and Arduino data acquisition. The aim was to connect the observed condition of a specimen with its thermal history, so the next design decision could be based on measurements."], image: 1 }
    ], images: [asset("csi-field.jpg", "Columbia Space Initiative team in the field"), asset("csi-thermal-review.jpg", "Design review slide outlining thermal-property and regression-rate tests for an ablative sample")], links: [{ label: "Visit CSI Rocketry", href: "https://columbiaspace.org/missions/rockets/" }]
  },
  hur: {
    id: "hur", title: "HUR. Education", year: "2024–2025", category: "Business", role: "Founder & COO",
    status: "Student research and mentorship network", skills: ["Team building", "Program operations", "Product strategy", "Education"],
    lead: "An education network connecting students with mentorship, research, and application tools, supported by a 22-person team.",
    headline: "A college network built around mentorship",
    introduction: "HUR connects students with mentors and research opportunities across more than 120 colleges. The team’s platform extends that support to writing essays, choosing schools, and tracking application deadlines.",
    metrics: [{ value: "22", label: "educators and staff" }, { value: "120+", label: "colleges connected" }, { value: "1,100", label: "students reached", context: "Through lectures" }],
    chapters: [
      { title: "Building the team and the student network", paragraphs: ["The 22-person team of educators and staff supported mentorship, research opportunities, and student programs. Founder and COO responsibilities centered on team building and the operating work behind those programs.", "Connections across more than 120 colleges helped students reach people and projects beyond their immediate institutions. Turning those connections into a usable program required educators, student support, and ongoing coordination."], image: 0 },
      { title: "A connected application experience", paragraphs: ["The current public platform demonstrates a writing workspace for Common App, Coalition, and UC essays, with word limits, grammar suggestions, draft management, and counselor review. A reuse map connects related supplemental prompts across schools instead of treating every essay as a separate task.", "College tracking, deadlines and costs, test planning, scholarships, financial-aid preparation, and post-admission checklists address the rest of the student journey. The interactive views show the team's public demonstrations using example data." ] },
      { title: "Lectures, mentorship, and student milestones", paragraphs: ["Lectures reached roughly 1,100 students, alongside invited speakers and mentorship activity. These programs gave the network a practical route from information to student participation.", "HUR's original community posts document university admission announcements and student milestones. They show the people and relationships behind the platform."], image: 1, supportingImages: [2] }
    ], images: [asset("hur-hero.jpg", "HUR’s education and mentorship program"), asset("hur-fb-01.jpg", "A student milestone published by HUR"), asset("hur-fb-03.jpg", "A university admission announcement from the HUR community")], links: [{ label: "Explore HUR", href: "https://thehur.com/" }, { label: "Explore the student platform", href: "https://thehur.com/thehurplatform" }]
  },
  "balloon-summit": {
    id: "balloon-summit", title: "International Space Balloon Summit", shortTitle: "Space Balloon Summit", year: "2024", category: "Space", role: "Organizer",
    status: "Ulaanbaatar · March 22–23, 2024", skills: ["Event operations", "Institutional coordination", "Science outreach"],
    lead: "A public balloon launch and scientific conference connecting space researchers, universities, and government in Ulaanbaatar, March 22–23, 2024.",
    headline: "Two days in Ulaanbaatar",
    introduction: "The International Space Balloon Summit brought students, researchers, and government representatives together for a public launch and a scientific conference. The event took place under presidential patronage with university and ministry partners.",
    metrics: [{ value: "22–23 Mar", label: "2024 summit dates", context: "Ulaanbaatar, Mongolia" }],
    chapters: [
      { title: "National Park launch and scientific conference", paragraphs: ["The first day centered on a public balloon launch at National Park in Ulaanbaatar; the next day brought participants into a scientific conference. Coordination linked the participants and program across those two settings.", "Organizers coordinated the institutions taking part so students could see the launch and meet the researchers behind the program."], image: 0 }
    ], images: [asset("balloon-summit-poster.jpg", "The summit program and participating organizations")], links: [{ label: "Watch the summit coverage", href: "https://www.facebook.com/marsapage/videos/646521701496242/" }]
  },
  "starry-tours": {
    id: "starry-tours", title: "Starry Tours Mongolia", year: "2023–2024", category: "Culture", role: "Founder",
    status: "Astronomy tourism and public outreach", skills: ["Experience design", "Astronomy communication", "Tourism", "Entrepreneurship"],
    lead: "Guided telescope observations and dark-sky tours combining astronomy with Mongolian sky traditions.",
    headline: "The night sky over Mongolia",
    introduction: "On a Starry Tours outing, a telescope offered one way to understand what was overhead. Mongolian sky traditions offered another. The tours brought both to travelers and local communities.", metrics: [],
    chapters: [
      { title: "At the telescope", paragraphs: ["Guides paired observations through the telescope with accounts of how people in Mongolia have understood the same sky. The program combined dark-sky tours with local astronomy outreach."], image: 0 }
    ], images: [asset("starry-tours-hero.jpg", "Dark-sky setting for the astronomy tourism project")], links: []
  },
  cfa: {
    id: "cfa", title: "Harvard & Smithsonian CfA", shortTitle: "CfA · Exoplanet research", year: "2022", category: "Science", role: "Exoplanet research apprentice",
    status: "K2-18b and host-star modeling", skills: ["Light-curve analysis", "EXOFAST", "Scientific computing", "Exoplanet research"],
    lead: "Modeling K2-18b and its host star with TESS light curves, archival data, and EXOFAST on Harvard’s Cannon cluster.",
    headline: "Reading a planet in its star’s light",
    introduction: "The Harvard & Smithsonian Center for Astrophysics project used changes in starlight to study K2-18b. Modeling the planet together with its host star helped connect the observations to questions about habitability.", metrics: [],
    chapters: [
      { title: "TESS photometry and EXOFAST fitting", paragraphs: ["TESS light curves supplied a record of the star’s brightness over time. The analysis combined those measurements with data from the NASA Exoplanet Archive and ExoFOP.", "EXOFAST computations on Harvard’s Cannon cluster fit a model of the planet and star to those observations. Interpreting the fitted properties required checking which assumptions shaped the results."], image: 0 }
    ], images: [asset("cfa-k218b.jpg", "K2-18b — artist’s illustration of the research subject, not an observation")], links: [{ label: "Visit the Center for Astrophysics", href: "https://cfa.harvard.edu/" }],
    sequence: { title: "The research process", steps: [ { title: "Observations", text: "TESS photometry and archival information provide the starting measurements." }, { title: "Model", text: "EXOFAST computations connect the light-curve data to properties of the planet and its host star." }, { title: "Interpret", text: "Inspect the results and assumptions before relating them to questions of planetary habitability." } ] }
  },
  kublai: {
    id: "kublai", title: "Kublai Institute of Astrophysics", shortTitle: "Kublai Institute", year: "2023–2024", category: "Science", role: "Astrophysics research intern",
    status: "Research and planetarium work", skills: ["Time-series analysis", "Observational astronomy", "Science communication"],
    lead: "Penumbral lunar-eclipse time-series research and public planetarium commentary under cosmonaut J. Gurragchaa.",
    headline: "From the observatory to the planetarium",
    introduction: "At the Kublai Institute, research under cosmonaut J. Gurragchaa centered on a penumbral lunar eclipse. In the planetarium, the work shifted to explaining astronomical events to visitors.", metrics: [],
    chapters: [
      { title: "Lunar-eclipse time-series research", paragraphs: ["During a penumbral eclipse, the Moon passes through the faint outer part of Earth’s shadow. A series of observations over time follows that subtle change in brightness."], image: 1, supportingImages: [3] },
      { title: "Observatory and public astronomy", paragraphs: ["Planetarium commentary explained astronomical objects and events to visitors alongside the research program."], image: 4, supportingImages: [0, 2] },
      { title: "Solar observation reference images", paragraphs: ["The institute photographs supplied here also include a sunspot, prominences above the solar limb, and the corona during a solar eclipse. They show different structures visible when observing the Sun.", "These are institute reference images, separate from the penumbral lunar-eclipse research. The website copies have been lightly enhanced for display; they are not calibrated measurement data."], image: 5, supportingImages: [6, 7] }
    ],
    images: [
      asset("kublai/observatory-aerial.jpg", "Aerial view of the observatory dome, telescope opening, and surrounding hillside"),
      asset("kublai/telescope-monochrome.jpg", "Telescope and mount inside the observatory dome"),
      asset("kublai/observatory-hillside.jpg", "The observatory’s hillside setting"),
      asset("kublai/telescope-detector.jpg", "Detector assembly and cabling attached to the telescope"),
      asset("kublai/observatory-dome.jpg", "Open observatory dome with the telescope visible inside"),
      asset("kublai/solar-sunspot.jpg", "Sunspot and surrounding solar structure — institute reference image"),
      asset("kublai/solar-prominence.jpg", "Prominences above the solar limb — institute reference image"),
      asset("kublai/solar-eclipse.jpg", "Solar corona during an eclipse — institute reference image")
    ], links: []
  },
  piano: {
    id: "piano", title: "Concert Piano", year: "2016–2018 · selected performances", category: "Culture", role: "Concert pianist",
    status: "International performance and competition", skills: ["Performance", "Musical interpretation", "Long-term practice"],
    lead: "Eleven years of training, international competition, and performances at Windsor Castle and the Mongolian Philharmonic.",
    headline: "Eleven years at the piano",
    introduction: "Training with pianist Saya Sangidorj led to performances and competitions across Europe and Asia. This selection follows the concert years from 2016 to 2018.",
    metrics: [{ value: "11 years", label: "piano training", context: "Under Saya Sangidorj" }, { value: "6 countries", label: "international competitions", context: "France, Spain, Italy, England, South Korea, and Russia" }],
    chapters: [
      { title: "From the practice room to the stage", paragraphs: ["Competition results include Grand Prix, gold, and silver awards. Performances included Windsor Castle and the Mongolian Philharmonic, with invitations from Carnegie Hall and the Mongolian Musical Conservatory.", "Competition venues spanned France, Spain, Italy, England, South Korea, and Russia."], image: 0 }
    ], images: [asset("piano-hero.png", "Concert piano")], links: []
  }
};

// Preserve the galleries assigned to each experience before the portfolio redesign.
for (const [id, images] of Object.entries(retainedProjectMedia)) {
  const story = projectStories[id];
  if (!story) continue;
  const existing = new Set(story.images.map(image => image.src));
  for (const image of images) {
    if (!existing.has(image.src)) { story.images.push(image); existing.add(image.src); }
  }
}

// Bring existing project artifacts into the sections they explain, instead of
// leaving the relevant diagrams and interface screens only in the archive.
projectStories.trex.chapters[0].supportingImages = [2];
projectStories.trex.chapters[1].supportingImages = [3];
projectStories.ares.chapters[0].supportingImages = [3];
projectStories.ares.chapters[1].supportingImages = [4, 5];
const gergridScreens = ["pub-gergrid-ui.png", "pub-gergrid-before-after.png"].map(name =>
  projectStories.ondo.images.findIndex(image => image.src === `/paper-assets/${name}`)
).filter(index => index >= 0);
if (gergridScreens.length) {
  projectStories.ondo.chapters[0].image = gergridScreens[0];
  projectStories.ondo.chapters[0].supportingImages = gergridScreens.slice(1);
}
const evaCrew = projectStories["mars-v"].images.findIndex(image => image.src === "/paper-assets/marsv-eva-crew.png");
if (evaCrew >= 0) {
  projectStories["mars-v"].images[evaCrew] = asset("marsv-eva-crew.png", "Analog field crew wearing the EVA suit prototype");
  projectStories["mars-v"].chapters[0].image = evaCrew;
  projectStories["mars-v"].chapters[0].supportingImages = [0];
}

projectStories.micc.cover = asset("micc-hero.jpg", "Financial district architecture — capital-markets reference photograph");
projectStories["trend-mart"].cover = asset("trend-hero.jpg", "Toy inventory — retail reference photograph");
projectStories.thrive.cover = asset("thrive-altus-hero.jpg", "Thrive lighting installed inside an Altus greenhouse");
projectStories.nomos.cover = asset("nomos-card-hero.png", "Nomos website — galaxy and classical columns");
projectStories.nomos.shortTitle = "Nomos";
projectStories.nomos.images.push(asset("nomos-card-hero.png", "Galaxy and columns illustration used on the Nomos website"), asset("nomos-bg-still.png", "Nomos website background artwork"));
projectStories["mars-v"].images.push(asset("mars-v/spot-stage.jpg", "Presenting MARS-V Spot to a public audience"));

const projectWebsites: Record<string, NonNullable<ProjectStory['website']>> = {
  nomos: { href: "/nomos", label: "Nomos" },
  trex: { href: "https://www.t-rexsat.org/", label: "T-REX" },
  micc: { href: "https://en.micc.mn/", label: "MICC Capital" },
  thrive: { href: "https://www.thriveagritech.com/", label: "Thrive Agritech" },
  ondo: { href: "https://ondospace.com/", label: "ONDO Space" },
  "mars-v": { href: "https://www.mars-v.com/", label: "MARS-V" },
  csi: { href: "https://columbiaspace.org/missions/rockets/", label: "CSI Rocketry" },
  hur: { href: "https://thehur.com/", label: "HUR", views: [
    { title: "The website", description: "The interactive globe connects HUR's student services: counseling, the application platform, and individual programs. This is the actual public homepage.", image: asset("hur-website/home.jpg", "HUR's public homepage and interactive globe"), href: "https://thehur.com/" },
    { title: "Essay workspace", description: "Common App, Coalition, and UC writing share a workspace with application-specific prompts, word limits, grammar suggestions, and counselor review. The screen shows the public website's example essay editor.", image: asset("hur-website/essay-workspace.jpg", "The actual HUR essay-workspace demonstration, using example student data"), href: "https://thehur.com/thehurplatform" },
    { title: "Essay reuse map", description: "Related prompts are grouped by theme, with the schools and word limits a draft can cover shown together. Overlap warnings help students adapt an essay without repeating the same topic within an application.", image: asset("hur-website/essay-reuse-map.jpg", "HUR's essay reuse map, captured from the public demonstration"), href: "https://thehur.com/thehurplatform" },
    { title: "College tracker", description: "School information, application rounds, deadlines, and progress are connected in one tracker. The public demonstration shows how choosing a college becomes a plan for the work still ahead.", image: asset("hur-website/college-tracker-screen.jpg", "HUR's college tracker and application stages, using example data"), href: "https://thehur.com/thehurplatform" },
    { title: "Deadlines & costs", description: "Application, test, and scholarship dates share a calendar, with associated fees visible alongside them. This connects the student's schedule to the cost of the application plan.", image: asset("hur-website/deadline-calendar.jpg", "HUR's deadline calendar and cost tracker, using example data"), href: "https://thehur.com/thehurplatform" }
  ] },
  cfa: { href: "https://cfa.harvard.edu/", label: "Harvard & Smithsonian CfA" }
};
for (const [id, website] of Object.entries(projectWebsites)) projectStories[id].website = website;

export const projectOrder = ["nomos", "trex", "ares", "halo", "ondo", "mars-v", "thrive", "micc", "hur", "cfa", "trend-mart", "csi", "balloon-summit", "starry-tours", "kublai", "piano"];
export const projectPath = (id: string) => `/work/${id === "trend-mart" ? "trend" : id}`;
