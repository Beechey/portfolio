/** Every word on the site that isn't a label. */

export const person = {
  name: "Matthew Beechey",
  location: "Loughborough, UK",
  email: "mattbeechey@gmail.com",
  site: "mattbeechey.com",
  github: "https://github.com/Beechey",
  linkedin: "https://www.linkedin.com/in/matthew-beechey-09091994",
  roleLine: "Lead AI engineer at Carnelian Technologies",
  headline: "I build AI that can show its working",
  intro:
    "I’m Matt, lead AI engineer at Carnelian Technologies. My PhD was on classifiers that can say when they don’t know. I also design circuit boards, and the software to design them with.",
}

export const nav = [
  { label: "Work", hash: "#work" },
  { label: "Research", hash: "#research" },
  { label: "Career", hash: "#career" },
  { label: "Contact", hash: "#contact" },
]

/** The middle stops of the opening story. The last one is currentWork. */
export const story = {
  hardware: {
    title: "I’ve built the hardware",
    body: "At Vectare I took a sensor suite from an idea to working buses: the schematic, the circuit board, the firmware, and the forecasting on top.",
  },
  heat: {
    title: "I’m building the tools",
    body: "Kestrel, my circuit board editor, works out where a board gets hot before anyone has made one. This is its simulation.",
  },
}

export const currentWork = {
  title: "Now I lead AI at Carnelian",
  body: "We build Signet. It connects an organisation’s data, investigates the questions people ask of it, and lets agents do the work that follows. Every finding links to its evidence.",
  href: "https://carneliantech.ai",
}

export type Project = {
  title: string
  year: string
  blurb: string
  detail: string
  builtWith: string
  link: { href: string; label: string }
}

export const projects = {
  kestrel: {
    title: "Kestrel",
    year: "2026",
    blurb: "A circuit board editor that simulates while you draw",
    detail:
      "It opens your KiCad project, shows heat and voltage drop in the copper, and saves back to the same files. Or describe a board and the assistant draws, places and routes it, then waits for you to accept. Here it builds one from a paragraph: 37 parts, 3 minutes 41 seconds, with the waiting cut out.",
    builtWith: "Rust, GPUI and wgpu. Open source, in alpha.",
    link: { href: "https://github.com/aveterosystems/kestrel", label: "Kestrel on GitHub" },
  },
  seam: {
    title: "Seam",
    year: "2026",
    blurb: "Your Android phone and your computer, stitched together",
    detail:
      "Texts, notifications and clipboard from your phone, on a Mac or Linux desktop. Encrypted end to end with Signal’s own library. Devices talk directly on the same Wi-Fi and through Tor everywhere else, so no server in the middle carries your messages.",
    builtWith: "Rust, libsignal, Swift and Kotlin. Open source.",
    link: { href: "https://github.com/aveterosystems/seam", label: "Seam on GitHub" },
  },
  aptiq: {
    title: "Aptiq",
    year: "2025 to 2026",
    blurb: "Ask a question, get an answer you can check",
    detail:
      "Built at TransHumanity for transport authorities and construction programmes. Agents resolve a question against a model of the customer’s world and write a query over dated data. Any figure in the answer opens to show where it came from.",
    builtWith: "Python, LangGraph, FastAPI, Iceberg, DuckDB and React.",
    link: { href: "https://transhumanity.ai", label: "TransHumanity" },
  },
  traffic: {
    title: "Traffic Insight",
    year: "2025",
    blurb: "Drone footage in, junction usage out",
    detail:
      "It finds and follows vehicles from above to measure how a junction is really used. From the air they’re small, close together and pointing every way, which is what off-the-shelf models handle worst, so I fine-tuned one on aerial imagery.",
    builtWith: "PyTorch, YOLO11 and OpenCV.",
    link: { href: "https://github.com/Beechey/traffic_insight", label: "Traffic Insight on GitHub" },
  },
  bus: {
    title: "BusMONITOR",
    year: "2022 to 2024",
    blurb: "A bus that knows how comfortable it is",
    detail:
      "A sensor suite built at Vectare from nothing: circuit board, C firmware, seat sensors, data over cellular, and forecasting on top. It rode on public transport vehicles to measure and predict passenger comfort.",
    builtWith: "STM32, C, MQTT, Django and PyTorch.",
    link: {
      href: "https://www.linkedin.com/pulse/data-driven-comfort-busmonitors-role-redefining-public-transportation-znpue",
      label: "Read the write-up",
    },
  },
  relay: {
    title: "Relay",
    year: "2026",
    blurb: "A TV player made for the remote",
    detail:
      "An IPTV player for Android TV and phones. It comes with no channels: sign in to your own provider and it turns a huge catalogue into live TV, a full guide, films and series, without running the TV out of memory. Everything on these screens is invented for the demo.",
    builtWith: "Kotlin, Jetpack Compose and Media3. Open source.",
    link: { href: "https://github.com/Beechey/relay", label: "Relay on GitHub" },
  },
} satisfies Record<string, Project>

export const thesis = {
  title: "Evidence Theory Based Machine Learning Approaches for Network Security",
  school: "Loughborough University",
  year: "2023",
  href: "https://doi.org/10.26174/thesis.lboro.22890080.v1",
}

export const papers = [
  {
    title: "Evidential classification for defending against adversarial attacks on network traffic",
    authors: "M. Beechey, S. Lambotharan, K. G. Kyriakopoulos",
    venue: "Information Fusion, vol. 92, 2023",
    href: "https://doi.org/10.1016/j.inffus.2022.11.024",
    abstract:
      "The first work in network security to harden a neural network against adversarial attacks by letting it call an input uncertain. It needs no training on attacked data and no warning of the attack. Misclassification of the two attacked classes fell from 70.53% to 13.09%, and from 99.67% to 1.33%.",
  },
  {
    title: "Evidential classification and feature selection for cyber-threat hunting",
    authors: "M. Beechey, K. G. Kyriakopoulos, S. Lambotharan",
    venue: "Knowledge-Based Systems, vol. 226, 2021",
    href: "https://doi.org/10.1016/j.knosys.2021.107120",
    abstract:
      "Measures how much uncertainty each feature adds to a decision, so an analyst can rank features without being an expert in the threat. The chosen features matched or beat the state of the art across seven classifiers: an F1 score of 0.99, in 29.25% of the average classification time of other techniques.",
  },
]

export const career = [
  {
    role: "Lead AI Engineer",
    org: "Carnelian Technologies",
    from: "Nov 2026",
    to: "now",
    lines: ["Lead AI engineering on Signet, the company’s platform for connecting data, investigating questions and automating tasks."],
  },
  {
    role: "Senior AI Software Engineer",
    org: "TransHumanity",
    from: "Mar 2025",
    to: "Nov 2026",
    lines: [
      "Built Aptiq, a multi-agent platform that answers questions about operational data for transport authorities and construction programmes.",
      "Worked on the agent architecture, the query engine the agents reason over, and the trail that makes every figure auditable.",
      "Worked on the ontology that turns a customer’s datasets into linked entities the agents can reason over, and on workflows that run those agents and pause for a named person to approve.",
    ],
  },
  {
    role: "Machine Learning Researcher",
    org: "Loughborough University",
    from: "Jun 2024",
    to: "Mar 2025",
    lines: [
      "Led the technical side of a research project on graph neural networks for beyond-5G networks.",
      "Built one model that predicts latency well enough to route traffic by, and another that assigns users to access points to put off buying more hardware.",
    ],
  },
  {
    role: "Technical Product Owner",
    org: "Vectare",
    from: "Apr 2022",
    to: "Apr 2024",
    lines: [
      "Owned sensor suites for public transport vehicles from idea to deployment: circuit boards, firmware, communications, database and forecasting.",
      "Designed a model that prices private-hire vehicles without a person in the loop.",
      "Worked directly with industry and government stakeholders.",
    ],
  },
  {
    role: "Doctoral Researcher",
    org: "Loughborough University",
    from: "Jan 2019",
    to: "Dec 2022",
    lines: ["Developed classifiers for network security that measure their own uncertainty, and used it to resist attacks and choose better features."],
  },
  {
    role: "Research Assistant",
    org: "Loughborough University",
    from: "Jan 2018",
    to: "Dec 2018",
    lines: ["Tested whether clusters of small embedded computers could replace high-power servers for web hosting and caching in rural areas."],
  },
]

export const education = [
  { award: "PhD, Evidence Theory Based Machine Learning Approaches for Network Security", school: "Loughborough University", years: "2019 to 2022" },
  { award: "MSc, Internet Computing and Network Security", school: "Loughborough University, Distinction", years: "2017 to 2018" },
  { award: "BSc, Computer Science", school: "De Montfort University, First Class Honours", years: "2013 to 2016" },
]

export const toolkit = [
  { group: "Languages", items: "Python, TypeScript, C, SQL, Java, PHP" },
  { group: "Machine learning", items: "PyTorch, Torch Geometric, scikit-learn, Pandas, NumPy, SciPy" },
  { group: "Backend and web", items: "Django, FastAPI, React, Next.js, PostgreSQL, Redis" },
  { group: "Infrastructure", items: "Docker, AWS S3, EC2 and SageMaker, Grafana, Git" },
  { group: "Embedded", items: "STM32 ARM Cortex-M, UART, I2C, SPI, ADC, MQTT, GNSS, cellular" },
  { group: "Hardware and product", items: "KiCad, Altium Designer, Fusion 360, stakeholder engagement, horizon scanning" },
]
