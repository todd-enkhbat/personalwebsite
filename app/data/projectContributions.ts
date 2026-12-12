// Individual scope comes from the supplied project records; team outcomes and
// proposed work remain identified as such in the project narrative.
export const projectContributions: Record<string, {
  scope: string;
  deliverables: { title: string; description: string }[];
}> = {
  nomos: {
    scope: "Solo-founder work spans the company thesis, infrastructure research, product design, and implementation of the current software.",
    deliverables: [
      { title: "Interface, API, and SDK", description: "A Next.js interface, FastAPI backend, PostGIS data layer, and Python SDK bring satellite, ground, and cloud infrastructure records into a common workflow." },
      { title: "Orbital access and evidence", description: "SGP4 and Skyfield calculations produce contact windows. Recommendations retain their sources and distinguish calculated access from simulated compute execution." }
    ]
  },
  trex: {
    scope: "Founding engineering work connects spacecraft geometry and subsystem analysis to the team's radio-astronomy mission proposal.",
    deliverables: [
      { title: "CAD and subsystem integration", description: "Spacecraft CAD studies address how the reflector, receiver, structure, and thermal environment fit together." },
      { title: "Thermal, structural, and downlink studies", description: "Engineering analyses, observation simulations, and downlink calculations translate the proposed observing cadence into spacecraft constraints." }
    ]
  },
  ares: {
    scope: "Mission-architecture work brings site selection, resource extraction, construction, and habitat systems into an autonomous deployment sequence.",
    deliverables: [
      { title: "Resource and construction architecture", description: "Ice-access research, ISRU systems, regolith chemistry, and robotic preparation inform the sequence from landing site to an enclosed construction environment." },
      { title: "Integrated engineering budgets", description: "Materials research, mass and power budgets, technology readiness, and failure analysis test whether the proposed systems can work together under payload limits." }
    ]
  },
  halo: {
    scope: "Design and engineering work progressed from Onshape geometry through printed-part iteration to an assembled and wired bench prototype.",
    deliverables: [
      { title: "Linkage geometry and fabrication", description: "Three-arm linkage CAD, motor mounts, joints, and iterated PLA parts form the physical tip, tilt, and heave mechanism." },
      { title: "Bench integration", description: "NEMA 17 motors, A4988 drivers, Arduino, and light sensors are wired into the assembly. The photographs and silent bench film document its state; powered closed-loop tracking remained to validate." }
    ]
  },
  ondo: {
    scope: "The product and strategy placement combined the GerGrid telecom-siting concept with investor materials and technical briefings for ONDO.",
    deliverables: [
      { title: "GerGrid planning concept", description: "A workflow combining terrain and surface models, satellite imagery, population demand, and RF ray tracing to compare coverage and investment requirements." },
      { title: "Investor communication", description: "Pitch materials and technical briefings translate satellite and telecom capabilities into a company strategy that an investor can assess." }
    ]
  },
  "mars-v": {
    scope: "The contribution spans EVA suit research and prototyping, analog-field collaboration, investment proposals, and public communication.",
    deliverables: [
      { title: "EVA equipment studies", description: "Suit research and prototyping connect equipment design to movement and operations in an analog field environment, alongside UCCS collaborators for MDRS work." },
      { title: "Technical program outreach", description: "Investment proposals, traveling stakeholder campaigns, MARS-V Spot presentations, and media appearances build support for the broader infrastructure effort." }
    ]
  },
  thrive: {
    scope: "The market-entry work centered on primary customer research and a practical path into Canada's greenhouse industry.",
    deliverables: [
      { title: "More than 100 research calls", description: "Grower and partner conversations map purchasing decisions, industry gatekeepers, and potential validators in Leamington's greenhouse market." },
      { title: "Partner-led entry strategy", description: "Positioning connects horticultural LEDs to facility economics and power infrastructure, with a proposed sequence of local partnerships and two or three reference installations." }
    ]
  },
  micc: {
    scope: "The eight-week analyst placement produced nine deliverables across valuation, published equity research, and investor-facing transaction materials.",
    deliverables: [
      { title: "Models and equity reports", description: "DCF and comparable-company valuation, sector and ESG research, and full reports on Gobi HK and Erdenes Tavan Tolgoi published on S&P Capital IQ." },
      { title: "Information memoranda", description: "Company analysis and investor writing for StorePay and Sartoria, alongside weekly market updates and supporting research." }
    ]
  },
  hur: {
    scope: "Founder and COO responsibilities covered team building, education-program operations, mentorship, and development of the student community. The current website below shows the wider experience built by the team.",
    deliverables: [
      { title: "A 22-person education operation", description: "A team of educators and staff supported mentorship, research opportunities, and programs connecting students across more than 120 colleges." },
      { title: "Student programs and outreach", description: "Lectures reached roughly 1,100 students, alongside invited speakers, mentorship activity, and student-led research opportunities. Original community posts document student milestones." }
    ]
  },
  cfa: {
    scope: "The research apprenticeship focused on modeling K2-18b and its host star, connecting observational data to fitted planetary and stellar properties.",
    deliverables: [
      { title: "Photometry and archive data", description: "TESS light curves, NASA Exoplanet Archive records, and ExoFOP information form the observational inputs to the study." },
      { title: "EXOFAST analysis", description: "Computations on Harvard's Cannon cluster support planet and host-star modeling, with interpretation of fitted properties and the assumptions behind habitability questions." }
    ]
  },
  "trend-mart": {
    scope: "Founder and CEO responsibilities covered the day-to-day operating system behind three retail brands over seven years.",
    deliverables: [
      { title: "Sourcing through sale", description: "Supplier negotiations in China, product selection, logistics, inventory, sales, and customer service supported a catalog of more than 60 SKUs." },
      { title: "Stores and staffing", description: "Operations expanded to four Ulaanbaatar retail locations and 15 staff at peak, with more than 50 people hired over the life of the company." }
    ]
  },
  csi: {
    scope: "Mechanical engineering work joins phenolic-liner fabrication with a repeatable method for measuring its thermal response.",
    deliverables: [
      { title: "Liners and test specimens", description: "Molds, resin-mixing procedures, nozzle-transition bonding, and regression-test rigs support chamber-liner development for a six-inch hybrid rocket." },
      { title: "Measurement and data acquisition", description: "Thermocouples, MAX31855 interfaces, and Arduino data acquisition connect specimen condition to ablation, char formation, and heat penetration." }
    ]
  },
  "balloon-summit": {
    scope: "Organizing work connected institutions, participants, and the program across the public launch and the scientific conference.",
    deliverables: [
      { title: "Event coordination", description: "Operational coordination linked the balloon launch at National Park with the following day's scientific program in Ulaanbaatar." },
      { title: "Institutional collaboration", description: "Government, universities, and researchers participated in a shared science-outreach event. Organizer and university relationships are identified in the original program below." }
    ]
  },
  "starry-tours": {
    scope: "The founder role combines astronomy communication, guided observation, and the design of an experience rooted in Mongolia's night sky.",
    deliverables: [
      { title: "Guided observation", description: "Dark-sky tours and telescope-viewing experiences introduce astronomical objects to travelers and local communities." },
      { title: "Cultural interpretation", description: "Scientific explanations of the sky are connected to Mongolian traditions, making the experience about both observation and place." }
    ]
  },
  kublai: {
    scope: "The research placement under cosmonaut J. Gurragchaa combined observational research assistance with public planetarium interpretation.",
    deliverables: [
      { title: "Time-series research", description: "Research assistance focused on observations of a penumbral lunar eclipse. Observatory and telescope photographs provide the context for that work." },
      { title: "Public astronomy", description: "Planetarium commentary explained astronomical objects and events to visitors alongside the research program. Institute solar reference images are identified separately from the eclipse study." }
    ]
  },
  piano: {
    scope: "Concert performance grew out of eleven years of training under Saya Sangidorj, with selected competition and performance records collected here.",
    deliverables: [
      { title: "Interpretation and stage performance", description: "Long-term practice and musical interpretation led to performances at Windsor Castle and the Mongolian Philharmonic." },
      { title: "International competition", description: "Competitions across six countries produced Grand Prix, gold, and silver results. Invitations are distinguished from completed performances in the record below." }
    ]
  }
};
