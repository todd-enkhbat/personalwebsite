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
    id: "nomos", title: "Nomos Orbital", year: "2026 to present", category: "Space", role: "Founder · product & engineering",
    film: { src: "/paper-assets/studies/record.mp4", poster: "/paper-assets/studies/record.webp", caption: "The Voyager Golden Record inspired the Nomos Orbital mark." },
    status: "Space infrastructure company", skills: ["Orbital mechanics", "Software engineering", "Product design", "Research"],
    lead: "A space infrastructure company connecting satellites, ground stations, and computing resources.",
    headline: "New York Harbor from orbit",
    introduction: "On November 2, 2026, Sentinel-2C captured New York Harbor in one pass. To return an image of the harbor, Nomos needed just over 3% of the archived file.",
    metrics: [{ value: "10.49 MB", label: "transferred", context: "From a 313.22 MB source file" }, { value: "785 × 1024", label: "pixels in the final image", context: "A georeferenced crop of the harbor" }],
    chapters: [
      { title: "A single satellite pass", paragraphs: ["The scene covers much more than the requested area. Astra reads the parts of the file that contain the harbor and crops them on a local CPU. The result includes a GeoTIFF for analysis and a PNG for a quick look."], image: 0 },
      { title: "When the archive is too old", paragraphs: ["For a new observation, the network atlas shows when a satellite could reach a ground station. Nomos compares transfer times and processing locations. The operator still has to confirm the observation and antenna time.", "A 30-page study at Columbia shaped the first version of Nomos. The console, API, and Python SDK now give teams access to the same infrastructure records."], film: true }
    ],
    images: [asset("nomos-reference/console-example.webp", "The Nomos Orbital result for New York Harbor, showing the Sentinel-2C image and the download options")],
    links: [{ label: "Nomos Orbital", href: "https://nomosorbital.com/" }, { label: "Try the request", href: "https://nomosorbital.com/console?scene=new-york" }, { label: "Network atlas", href: "https://nomosorbital.com/network" }, { label: "About Nomos", href: "/nomos" }],
    sequence: { title: "Inside the request", steps: [
      { title: "Search", text: "Find the most recent scene covering the whole harbor between October 4 and November 3, 2026." },
      { title: "Coverage", text: "The November 2 pass covered the requested area. Clouds obscured 17.36% of the full scene." },
      { title: "Processing", text: "The image was already on the ground. Reading just the harbor required about 3% of the source file." }
    ] }
  },
  trex: {
    id: "trex", title: "T-REX Black Hole Explorer", shortTitle: "T-REX", year: "2025 to present", category: "Space", role: "Founding engineer",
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
    images: [asset("trex-sat.jpg", "T-REX operations architecture, observation, spacecraft, and ground systems"), asset("trex-antenna.jpg", "Space-to-ground interferometry and the observing concept"), asset("trex-diagram.jpg", "Antenna design constraints from the mission study"), asset("trex-fig2.jpg", "Scientific analysis from the T-REX study")],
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
    images: [asset("ares-dome.png", "AERODOME exterior, the team’s original Mars habitat rendering"), asset("ares-section.jpg", "Habitat section: the enclosure and the interior construction system"), asset("ares-baseaxo.jpg", "Axonometric view of the habitat arrangement"), asset("ares-topview.jpg", "Site and habitat plan"), asset("ares-flpl.jpg", "Interior floor plan"), asset("ares-elevation.jpg", "Habitat elevation"), asset("ares-outside.jpg", "Exterior architectural study")],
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
      asset("halo/linkage-photo.jpg", "HALO’s assembled three-arm mechanism, printed links, motor mounts, and moving platform"),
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
    id: "trend-mart", title: "Trend Mart Group", year: "2017 to 2024", category: "Business", role: "Founder & CEO",
    status: "Operated for seven years", skills: ["Product sourcing", "Retail operations", "Hiring", "Supply-chain management"],
    lead: "A self-funded retail group spanning toys, literacy, and home products, developed over seven years.",
    headline: "Growing a store from its own sales",
    introduction: "A small toy business grew into three brands selling toys, literacy products, and home goods. Products came from manufacturers in China and reached customers online and in stores in Ulaanbaatar. Each expansion depended on money the business had already earned.",
    metrics: [{ value: "$1M+", label: "lifetime revenue", context: "Across seven years of operation" }, { value: "4", label: "retail locations", context: "Ulaanbaatar" }, { value: "~50%", label: "gross margin", context: "At peak operation" }, { value: "$0", label: "external funding", context: "Built from operating cash flow" }],
    chapters: [
      { title: "Sourcing, inventory, sales, and staffing", paragraphs: ["Operations covered sourcing, supplier negotiations, product selection, logistics, and sales. The catalog grew to more than 60 SKUs, supported by an online audience of over 100,000 followers and a physical retail presence.", "As the business expanded, so did the operating work: inventory, customer service, hiring, and coordination across locations. The team reached 15 staff at peak, with more than 50 people hired over the life of the company."], image: 0 },
      { title: "Three retail brands and the 2024 closure", paragraphs: ["The group’s three brands served distinct customer needs through a shared retail operation. The same operation handled product sourcing, shipping, inventory, and sales across the three brands.", "The business closed in 2024 when its founder began studying at Columbia."] }
    ], images: [asset("trend-store.jpg", "Trend Home, brand material from the retail group")], links: []
  },
  micc: {
    id: "micc", title: "MICC Capital", year: "2025", category: "Business", role: "Investment banking summer analyst",
    status: "Research published on S&P Capital IQ", skills: ["Financial modeling", "DCF & comparable valuation", "Equity research", "Investment memoranda"],
    lead: "Equity research on two Mongolian companies, published on S&P Capital IQ.",
    headline: "Gobi HK and Erdenes Tavan Tolgoi",
    introduction: "The two reports estimated each company’s value using projected cash flows and the prices of comparable businesses. MICC published my research on S&P Capital IQ.",
    metrics: [{ value: "9", label: "research assignments" }, { value: "8 weeks", label: "at MICC in Ulaanbaatar" }],
    chapters: [
      { title: "Published equity research", paragraphs: ["The reports combined sector research, environmental and governance risks, and company financials. Each forecast linked the operating assumptions to a valuation."] },
      { title: "StorePay and Sartoria", paragraphs: ["Private memoranda for prospective investors explained how each business earns money, where it spends capital, and which assumptions matter most to its valuation."] }
    ], images: [asset("micc-folio.webp", "MICC’s embossed leather folio")], links: [{ label: "MICC", href: "https://en.micc.mn/" }, { label: "S&P Capital IQ", href: "https://www.capitaliq.com/" }, { label: "Summer talk at MICC", href: "/publications#micc" }]
  },
  "mars-v": {
    id: "mars-v", title: "MARS-V", year: "2023 to 2025", category: "Space", role: "Core member · design, engineering & fundraising",
    status: "Mars analog research and field campaigns", skills: ["EVA suit research", "Prototyping", "Fundraising", "Public communication"],
    lead: "EVA suit research and prototyping for Mars analog field work, alongside public outreach and infrastructure development.",
    headline: "Testing a suit in the Mongolian landscape",
    introduction: "MARS-V uses fieldwork in Mongolia to study how crews might work on Mars. Research on equipment for trips outside a habitat ran alongside investment proposals and public campaigns to build support for the program.",
    metrics: [{ value: "4,500+", label: "stakeholders reached", context: "Across investment and outreach campaigns" }, { value: "8,000 km", label: "campaign travel" }, { value: "1,000+", label: "lecture audience", context: "MARS-V Spot event" }],
    chapters: [
      { title: "Equipment for work outside the habitat", paragraphs: ["EVA suit research and prototyping involved UCCS collaborators for MDRS. The project connected design choices with the practical requirements of analog field work: people need equipment that supports observation, movement, and operations in a demanding environment."], image: 0 },
      { title: "Fundraising and public presentations", paragraphs: ["Investment proposals and in-person campaigns supported the technical work. Those campaigns reached more than 4,500 stakeholders and covered roughly 8,000 kilometers to build support for Mars analog infrastructure.", "MARS-V Spot brought the effort to an audience of more than 1,000 people, alongside national media appearances. Explaining the project clearly was part of building the support it needed."], image: 1, supportingImages: [4, 5] }
    ],
    images: [asset("mars-v/spacesuit-cutout.png", "EVA suit design study, isolated concept render"), asset("marsv-crew-field.jpg", "MARS-V analog field crew"), asset("marsv-habitat-render.jpg", "Mars analog habitat concept"), asset("marsv-analog-terrain.jpg", "The analog terrain"), asset("mars-v/project-office-sign.jpg", "MARS-V signage in the project workspace"), asset("mars-v/project-office-artwork.jpg", "Mars exploration artwork displayed beneath MARS-V signage"), asset("mars-v/space-exploration-reference.jpg", "Space-exploration reference artwork")], links: [{ label: "Visit MARS-V", href: "https://www.mars-v.com/" }]
  },
  ondo: {
    id: "ondo", title: "ONDO Space / GerGrid", shortTitle: "ONDO Space", year: "2025", category: "Space", role: "Product & strategy intern",
    status: "Telecom planning concept and investor work", skills: ["Geospatial analysis", "RF propagation", "Product strategy", "Investor communication"],
    lead: "A telecom tower-siting concept using terrain, population data, and 3D radio propagation, plus investor materials for ONDO.",
    headline: "Where should the next tower go?",
    introduction: "A radio signal may reach across a valley while missing the people who live there. GerGrid brings terrain, demand, and signal coverage into the same view. The concept grew out of a summer at ONDO working on product strategy and investor materials alongside CEO Nami Bold.",
    metrics: [{ value: "3D", label: "RF propagation analysis", context: "Ray-tracing in the proposed GerGrid workflow" }],
    chapters: [
      { title: "Mapping signal coverage and demand", paragraphs: ["A useful site is more than a point on a map. The proposed workflow combines ArcGIS terrain and surface models, satellite imagery, population and usage data, and radio-frequency ray tracing. The aim was to compare coverage and capital requirements before committing to a location.", "GerGrid compares where a signal can travel with where enough customers would use it."], image: 0 },
      { title: "ONDO investor materials and technical briefings", paragraphs: ["ONDO Holding’s investor pitch and technical briefings connected satellite and telecom engineering to company decisions: what the product does, why it matters, and how to describe its value precisely."], image: 1 }
    ], images: [asset("pub-ondo-cleanroom.jpg", "ONDO Space cleanroom, company project photography"), asset("pub-ondo-flag.jpg", "The ONDO Space team with its satellites"), asset("pub-ondo-satellite.jpg", "ONDO satellite reference image")],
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
    id: "hur", title: "HUR Education", year: "2024 to 2025", category: "Business", role: "Founder & COO",
    status: "Student research and mentorship network", skills: ["Team building", "Program operations", "Product strategy", "Education"],
    lead: "College advising, research mentorship, and application tools for students in Mongolia.",
    headline: "Applying to college from Mongolia",
    introduction: "HUR connects students with mentors at more than 120 colleges. Students can talk through a choice of schools with someone on campus, ask for feedback on an essay, or find a research opportunity.",
    metrics: [{ value: "1,100", label: "students reached through lectures" }, { value: "22", label: "educators and staff" }],
    chapters: [
      { title: "Advising in Ulaanbaatar", paragraphs: ["At a summer event with Gobi Scholars and Science Café, students tried experiments and met individually with advisers. The team gave away 50 books. Personal coaching continues beyond events like this one."] },
      { title: "The HUR Platform", paragraphs: ["Students write essays for the Common App, Coalition, and University of California applications in one place. The platform maps overlapping prompts and tracks deadlines, test dates, and costs. The public demo uses sample applications."] },
      { title: "Letters from campus", paragraphs: ["HUR’s student stories follow applicants to campuses including NYU and Barnard. The team also shares admissions news from the University of Washington and Duke Kunshan."] }
    ], images: [
      asset("hur-website/science-cafe.webp", "HUR’s August 25 event with Gobi Scholars and Science Café in Ulaanbaatar"),
      asset("hur-website/coaching.webp", "HUR’s announcement for personal coaching enrollment"),
      asset("hur-website/nyu.webp", "HUR student story at New York University"),
      asset("hur-website/barnard.webp", "HUR student story at Barnard College"),
      asset("hur-fb-01.jpg", "Duke Kunshan admission announcement"),
      asset("hur-fb-03.jpg", "University of Washington admission announcement")
    ], links: [{ label: "Student platform", href: "https://thehur.com/thehurplatform" }, { label: "HUR on Instagram", href: "https://www.instagram.com/_thehur_/" }, { label: "Science Café event", href: "/publications#hur-education" }]
  },
  "balloon-summit": {
    id: "balloon-summit", title: "International Space Balloon Summit", shortTitle: "Space Balloon Summit", year: "2024", category: "Space", role: "Organizer",
    status: "Ulaanbaatar · March 22 and 23, 2024", skills: ["Event operations", "Institutional coordination", "Science outreach"],
    lead: "A public balloon launch and scientific conference connecting space researchers, universities, and government in Ulaanbaatar, March 22 and 23, 2024.",
    headline: "Two days in Ulaanbaatar",
    introduction: "The International Space Balloon Summit brought students, researchers, and government representatives together for a public launch and a scientific conference. The event took place under presidential patronage with university and ministry partners.",
    metrics: [{ value: "22 and 23 Mar", label: "2024 summit dates", context: "Ulaanbaatar, Mongolia" }],
    chapters: [
      { title: "National Park launch and scientific conference", paragraphs: ["The first day centered on a public balloon launch at National Park in Ulaanbaatar; the next day brought participants into a scientific conference. Coordination linked the participants and program across those two settings.", "Organizers coordinated the institutions taking part so students could see the launch and meet the researchers behind the program."], image: 0 }
    ], images: [asset("balloon-summit-poster.jpg", "The summit program and participating organizations")], links: [{ label: "Watch the summit coverage", href: "https://www.facebook.com/marsapage/videos/646521701496242/" }]
  },
  "starry-tours": {
    id: "starry-tours", title: "Starry Tours Mongolia", year: "2023 to 2024", category: "Culture", role: "Founder",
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
    ], images: [asset("cfa-k218b.jpg", "K2-18b, artist’s illustration of the research subject, not an observation")], links: [{ label: "Visit the Center for Astrophysics", href: "https://cfa.harvard.edu/" }],
    sequence: { title: "The research process", steps: [ { title: "Observations", text: "TESS photometry and archival information provide the starting measurements." }, { title: "Model", text: "EXOFAST computations connect the light-curve data to properties of the planet and its host star." }, { title: "Interpret", text: "Inspect the results and assumptions before relating them to questions of planetary habitability." } ] }
  },
  kublai: {
    id: "kublai", title: "Kublai Institute of Astrophysics", shortTitle: "Kublai Institute", year: "2023 to 2024", category: "Science", role: "Astrophysics research intern",
    status: "Research and planetarium work", skills: ["Time-series analysis", "Observational astronomy", "Science communication"],
    lead: "Lunar eclipse research and public astronomy with Jügderdemidiin Gürragchaa, the first Mongolian in space.",
    headline: "At the Kublai Institute",
    introduction: "The institute brought together an observatory and a public planetarium. I worked directly with Jügderdemidiin Gürragchaa, tracking a lunar eclipse and explaining the night sky to visitors.", metrics: [],
    chapters: [
      { title: "Soyuz 39, March 1981", paragraphs: ["Gürragchaa flew with Vladimir Dzhanibekov to the Salyut 6 space station. Among their experiments were observations of Mongolia from orbit."], image: 8, supportingImages: [9, 10] },
      { title: "Measuring a lunar eclipse", paragraphs: ["During a penumbral eclipse, the Moon passes through the faint outer part of Earth’s shadow. A series of observations over time follows that subtle change in brightness."], image: 1, supportingImages: [3] },
      { title: "The planetarium", paragraphs: ["At the planetarium, I helped visitors make sense of the objects and events they could see in the night sky."], image: 4, supportingImages: [0, 2] },
      { title: "Solar observation reference images", paragraphs: ["The institute photographs supplied here also include a sunspot, prominences above the solar limb, and the corona during a solar eclipse. They show different structures visible when observing the Sun.", "These are institute reference images, separate from the penumbral lunar-eclipse research. The website copies have been lightly enhanced for display; they are not calibrated measurement data."], image: 5, supportingImages: [6, 7] }
    ],
    images: [
      asset("kublai/observatory-aerial.jpg", "Aerial view of the observatory dome, telescope opening, and surrounding hillside"),
      asset("kublai/telescope-monochrome.jpg", "Telescope and mount inside the observatory dome"),
      asset("kublai/observatory-hillside.jpg", "The observatory’s hillside setting"),
      asset("kublai/telescope-detector.jpg", "Detector assembly and cabling attached to the telescope"),
      asset("kublai/observatory-dome.jpg", "Open observatory dome with the telescope visible inside"),
      asset("kublai/solar-sunspot.jpg", "Sunspot and surrounding solar structure, institute reference image"),
      asset("kublai/solar-prominence.jpg", "Prominences above the solar limb, institute reference image"),
      asset("kublai/solar-eclipse.jpg", "Solar corona during an eclipse, institute reference image"),
      asset("kublai/soyuz-39.webp", "Vladimir Dzhanibekov and Jügderdemidiin Gürragchaa in their Soyuz 39 flight suits"),
      asset("kublai/soyuz-training.webp", "The two cosmonauts in training for Soyuz 39"),
      asset("kublai/salyut-6.webp", "Gürragchaa aboard Salyut 6 during the Soyuz 39 flight"),
      asset("kublai/gurragchaa.webp", "Jügderdemidiin Gürragchaa and Todd Enkhbat at the Kublai Institute")
    ], links: []
  },
  piano: {
    id: "piano", title: "Concert Piano", year: "2016 to 2018 · selected performances", category: "Culture", role: "Concert pianist",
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

projectStories.micc.cover = asset("micc-portrait.webp", "Todd at the MICC office in Ulaanbaatar");
projectStories["trend-mart"].cover = asset("trend-hero.jpg", "Toy inventory, retail reference photograph");
projectStories.thrive.cover = asset("thrive-altus-hero.jpg", "Thrive lighting installed inside an Altus greenhouse");
projectStories.nomos.cover = asset("nomos-reference/coast.webp", "The Pacific coast from orbit, NASA");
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
    { title: "Essay editor", description: "The Mongolian language guide alongside the essay editor and counselor review tools.", image: asset("hur-website/essays.webp", "HUR’s platform demo with an essay in progress"), href: "https://thehur.com/thehurplatform" },
    { title: "Prompts", description: "Related prompts appear together with their schools and word limits.", image: asset("hur-website/essay-reuse-map.jpg", "A map of related essay prompts"), href: "https://thehur.com/thehurplatform" },
    { title: "College list", description: "An applicant compares schools, admission rounds, and application progress.", image: asset("hur-website/college-tracker-screen.jpg", "HUR’s college tracker with sample schools"), href: "https://thehur.com/thehurplatform" },
    { title: "Calendar", description: "The calendar pairs upcoming application and testing deadlines with their fees.", image: asset("hur-website/deadline-calendar.jpg", "HUR’s deadlines and costs calendar"), href: "https://thehur.com/thehurplatform" },
    { title: "Advising", description: "The globe on HUR’s homepage connects students to the platform and individual advising programs.", image: asset("hur-website/home.jpg", "HUR homepage and interactive globe"), href: "https://thehur.com/" }
  ] },
  cfa: { href: "https://cfa.harvard.edu/", label: "Harvard & Smithsonian CfA" }
};
for (const [id, website] of Object.entries(projectWebsites)) projectStories[id].website = website;

export const projectOrder = ["nomos", "trex", "ares", "halo", "ondo", "mars-v", "thrive", "micc", "hur", "cfa", "trend-mart", "csi", "balloon-summit", "starry-tours", "kublai", "piano"];
export const projectPath = (id: string) => `/work/${id === "trend-mart" ? "trend" : id}`;
