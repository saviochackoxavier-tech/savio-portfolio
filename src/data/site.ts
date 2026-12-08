// Everything about you lives here. The pages read from this file.
// Projects are listed in build order, oldest first, mirroring the public
// repositories on github.com/saviochackoxavier-tech.

export const site = {
  name: 'Savio Chacko Xavier',
  role: 'AI engineer and security-minded builder',
  location: 'Kochi, India',
  coords: '9.9312° N, 76.2673° E',
  timezone: 'Asia/Kolkata',
  email: 'saviochackoxavier@gmail.com',
  phone: '+91 62353 78348',
  available: true,
  availability: 'Open to entry-level roles from January 2027',
  intro:
    'I build AI systems that hold up outside a demo: retrieval agents, threat tooling, and the security work that keeps them honest. Twenty-seven public builds, two SSRN papers, and an MCA in cybersecurity in progress.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/saviochackoxavier-tech' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/savio-chacko-xavier-0a1364375/' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0004-6363-2619' },
    { label: 'Email', href: 'mailto:saviochackoxavier@gmail.com' },
  ],
  marquee: ['Retrieval agents', 'Threat modelling', 'Quantum ML', 'Django', 'Deepfake defence', 'Data analytics'],
}

export interface Project {
  slug: string
  title: string
  tagline: string
  category: string
  date: string
  stack: string[]
  href: string
  live?: string
  featured?: boolean
  poster?: string
  summary?: string
  role?: string[]
  body?: string[]
}

export const projects: Project[] = [
  {
    slug: 'subterra-pulse',
    title: 'SubTerra Pulse',
    tagline: 'A high-density subsurface scanning dashboard that fuses several data APIs into one terrain view.',
    category: 'Data visualisation',
    date: 'May 2026',
    stack: ['Three.js', 'Tailwind CSS', 'Multi-API'],
    href: 'https://github.com/saviochackoxavier-tech/SubTerra-Pulse-Dashboard',
  },
  {
    slug: 'personal-ai-policy',
    title: 'Personal AI Policy',
    tagline: 'My own rules for working with AI, written for the Anthropic AI Fluency programme.',
    category: 'AI policy',
    date: 'June 2026',
    stack: ['Responsible AI', 'Writing'],
    href: 'https://github.com/saviochackoxavier-tech/personal-ai-policy',
  },
  {
    slug: 'candidate-discovery',
    title: 'Intelligent Candidate Discovery',
    tagline: 'Two-stage retrieval for matching people to roles: recall broadly with a bi-encoder, rank precisely with a cross-encoder.',
    category: 'Retrieval',
    date: 'June 2026',
    stack: ['Sentence-Transformers', 'Bi-Encoder', 'Cross-Encoder', 'Python'],
    href: 'https://github.com/saviochackoxavier-tech/intelligent-candidate-discovery',
  },
  {
    slug: 'wardeye',
    title: 'WardEye-AI',
    tagline: 'A public-safety ledger and ward matrix in Django, where every entry is recorded and every ward is set beside its neighbours.',
    category: 'Django application',
    date: 'July 2026',
    stack: ['Django', 'SQLite', 'HTML'],
    href: 'https://github.com/saviochackoxavier-tech/WardEye-AI',
  },
  {
    slug: 'kavach',
    title: 'Project Kavach-Agent',
    tagline: 'Autonomous cyber reasoning: layered static triage, AFL++ fuzzing, and regression-checked LLM patching.',
    category: 'Security tooling',
    date: 'August 2026',
    stack: ['AFL++', 'Static analysis', 'LLM patching'],
    href: 'https://github.com/saviochackoxavier-tech/project-kavach-agent',
  },
  {
    slug: 'seasonal-agriculture',
    title: 'Seasonal Agriculture Analysis',
    tagline: 'An end-to-end study of crop yields, environmental factors and economics across seasons, in Python.',
    category: 'Data analytics',
    date: 'September 2026',
    stack: ['Python', 'pandas', 'Jupyter'],
    href: 'https://github.com/saviochackoxavier-tech/seasonal-agriculture-performance-analysis',
  },
  {
    slug: 'smartrecipe',
    title: 'SmartRecipe AI',
    tagline: 'A retrieval-augmented recipe agent that answers from source material instead of memory, built on IBM Granite.',
    category: 'RAG agent',
    date: 'September 2026',
    stack: ['Langflow', 'IBM Granite', 'RAG', 'AICTE 2026'],
    href: 'https://github.com/saviochackoxavier-tech/SmartRecipe-AI',
  },
  {
    slug: 'quantum-kernel-svm',
    title: 'Quantum Kernel SVM',
    tagline: 'A scalable quantum-kernel SVM benchmark across advanced manifolds, built on Qiskit.',
    category: 'Quantum ML',
    date: 'September 2026',
    stack: ['Qiskit', 'Kernel methods', 'SVM'],
    href: 'https://github.com/saviochackoxavier-tech/quantum-kernel-svm-benchmark',
  },
  {
    slug: 'q-validate',
    title: 'Q-Validate',
    tagline: 'Identity-disjoint benchmarking and geometric diagnostics for ZZ-entangled quantum-kernel SVMs.',
    category: 'Quantum ML',
    date: 'September 2026',
    stack: ['Qiskit', 'Benchmarking', 'Manifold geometry'],
    href: 'https://github.com/saviochackoxavier-tech/Q-Validate-Quantum-Kernel-Benchmarker',
  },
  {
    slug: 'vqc-research',
    title: 'VQC on Nonlinear Manifolds',
    tagline: 'Variational quantum classification for threat detection on boundaries a straight line cannot separate.',
    category: 'Research',
    date: 'September 2026',
    stack: ['Qiskit', 'VQC', 'Reproducible research'],
    href: 'https://github.com/saviochackoxavier-tech/vqc-nonlinear-cyber-research',
  },
  {
    slug: 'ecotransit',
    title: 'EcoTransit',
    tagline: 'A Django transit platform that routes trips by carbon cost with OpenRouteService, and tracks the savings.',
    category: 'Sustainability app',
    date: 'September 2026',
    stack: ['Django', 'OpenRouteService', 'Carbon tracking'],
    href: 'https://github.com/saviochackoxavier-tech/ecotransit-sustainability-app',
  },
  {
    slug: 'supermarket-analysis',
    title: 'Supermarket Sales Analysis',
    tagline: 'Five hundred transactions pulled apart to explain customer behaviour and branch profitability.',
    category: 'Data analytics',
    date: 'September 2026',
    stack: ['pandas', 'EDA', 'Matplotlib'],
    href: 'https://github.com/saviochackoxavier-tech/supermarket-sales-analysis',
  },
  {
    slug: 'fact-quest',
    title: 'Fact Quest',
    tagline: 'Misinformation turned into a gamified RPG fight, with live claims pulled through SerpApi.',
    category: 'Game',
    date: 'October 2026',
    stack: ['Django', 'SerpApi', 'Gamification'],
    href: 'https://github.com/saviochackoxavier-tech/fact_quest',
  },
  {
    slug: 'civicroute',
    title: 'CivicRoute-AI',
    tagline: 'Citizens photograph a broken street or drain; Gemini reads it, EXIF pins it, and the report levels up.',
    category: 'Civic tech',
    date: 'October 2026',
    stack: ['Django', 'Gemini 2.5 Flash', 'EXIF', 'Gamification'],
    href: 'https://github.com/saviochackoxavier-tech/CivicRoute-AI',
  },
  {
    slug: 'trustledger',
    title: 'TrustLedger-AI',
    tagline: 'A trust and evidence ledger experiment, kept public as a working repository rather than a polished demo.',
    category: 'Experiment',
    date: 'October 2026',
    stack: ['Python'],
    href: 'https://github.com/saviochackoxavier-tech/TrustLedger-AI',
  },
  {
    slug: 'aerosentry',
    title: 'AeroSentry',
    tagline: 'An urban micro-climate and airspace anomaly grid, running on Cloudflare D1 with Web Crypto for evidence.',
    category: 'Edge application',
    date: 'November 2026',
    stack: ['Hono', 'Cloudflare D1', 'Web Crypto', 'TypeScript'],
    href: 'https://github.com/saviochackoxavier-tech/AeroSentry',
    featured: true,
    poster: '/images/aerosentry.jpg',
    summary:
      'Air quality and drone-corridor data usually live in two different systems, on two different refresh cycles, and nobody sees the moment they disagree. AeroSentry puts both on one grid and signs what it records.',
    role: ['Product', 'Edge backend', 'Interface'],
    body: [
      'The premise is an anomaly grid: the city is divided into cells, each cell carries its own air-quality baseline, and the dashboard shows where a reading has left its own history rather than where it is simply high. A sensor that always reads badly stops being a false alarm.',
      'It runs on Hono over Cloudflare D1, so the data and the app live at the edge instead of behind a server someone has to keep awake. Web Crypto signs each reading on the way in, which means an entry can be checked later without trusting the client that sent it.',
      'It is the build where the security habit and the product idea finally became the same decision: the reason to sign a reading is the same reason to show it.',
    ],
  },
  {
    slug: 'carbon-edge-scheduler',
    title: 'Carbon-Aware Edge Scheduler',
    tagline: 'Work is scheduled to the hour and the edge node where the grid is cleanest, with an ESG ledger and credit-risk scoring alongside.',
    category: 'Green AI',
    date: 'November 2026',
    stack: ['Django', 'Flask', 'Streamlit', 'Parametric models'],
    href: 'https://github.com/saviochackoxavier-tech/carbon-aware-edge-scheduler-',
  },
  {
    slug: 'autoclaw',
    title: 'AutoClaw Legal Shield',
    tagline: 'A local-first workbench that ingests documents, sorts clauses into families and flags the ones that carry risk.',
    category: 'Legal tech',
    date: 'November 2026',
    stack: ['Clause parsing', 'Local files', 'HTML'],
    href: 'https://github.com/saviochackoxavier-tech/AutoClaw-Legal-Shield',
  },
  {
    slug: 'trustshield',
    title: 'TrustShield',
    tagline: 'A quantum-classical hybrid deepfake detector with a verifiable evidence vault and chain-of-custody tracking.',
    category: 'Media forensics',
    date: 'November 2026',
    stack: ['Quantum/classical hybrid', 'Evidence vault', 'Chain of custody'],
    href: 'https://github.com/saviochackoxavier-tech/TrustShield',
  },
  {
    slug: 'brewtrace',
    title: 'BrewTrace',
    tagline: 'A direct-trade coffee platform with a 3D card checkout, carbon-offset tracking and a VAAPT pass over the surface.',
    category: 'Commerce',
    date: 'November 2026',
    stack: ['Vue 3', 'Vite', 'Tailwind CSS', 'Python'],
    href: 'https://github.com/saviochackoxavier-tech/brewtrace-platform',
  },
  {
    slug: 'lexi-labyrinth',
    title: 'Lexi Labyrinth',
    tagline: 'A thousand-level contract-clause escape room where the only way out is reading the fine print.',
    category: 'Game',
    date: 'November 2026',
    stack: ['Django', 'Tailwind CSS', 'Gamification'],
    href: 'https://github.com/saviochackoxavier-tech/lexi-labyrinth',
    featured: true,
    poster: '/images/lexi.jpg',
    summary:
      'A legal compliance puzzle game with a thousand generated levels. Each room hides a clause; each door asks whether you actually read it. Built in Django and Tailwind, with the level graph generated rather than hand-authored.',
    role: ['Game design', 'Django backend', 'Interface'],
    body: [
      'Compliance training fails because the material is a wall of text and the test is a memory exercise. Lexi Labyrinth makes the clause the obstacle: you cannot pass a door until you have found the condition that opens it, and the condition is buried where a real contract buries it.',
      'Levels are generated from a grammar of clause families — indemnity, termination, liability, jurisdiction — so the game can keep producing rooms without a writer, and the difficulty curve is a property of the generator rather than a spreadsheet.',
      'It is the most fun I have had building a database schema, and the clearest example of the thing I keep coming back to: the interesting work is in the structure underneath, not the surface.',
    ],
  },
  {
    slug: 'auraquant',
    title: 'AuraQuant QCore',
    tagline: 'A cyber-quantum quantitative risk engine with a 3D WebGL dashboard for wave and neural surfaces.',
    category: 'Quant finance',
    date: 'November 2026',
    stack: ['FastAPI', 'NumPy', 'pandas', 'PostgreSQL', 'Three.js'],
    href: 'https://github.com/saviochackoxavier-tech/auraquant-qcore',
    featured: true,
    poster: '/images/auraquant.jpg',
    summary:
      'A risk engine that treats a portfolio as a field rather than a table: parametric wave surfaces, neural estimates and a 3D view of where the two disagree.',
    role: ['Quant modelling', 'API', '3D interface'],
    body: [
      'Most dashboard risk is a number that moves. AuraQuant renders the whole surface — the shape of exposure across a grid of scenarios — so a position that looks fine in aggregate is visible as a spike where it is not.',
      'The backend is FastAPI with NumPy and pandas doing the numerics and PostgreSQL holding the runs, so any view on screen can be traced back to a stored computation. The front end renders those surfaces in Three.js instead of flattening them into a heatmap.',
      'Building it taught me how much of quantitative work is data discipline: the model is rarely the part that breaks, the joins are.',
    ],
  },
  {
    slug: 'deadline-dost',
    title: 'Deadline Dost',
    tagline: 'A local-first deadline command centre for students, with reminders that survive a dead connection.',
    category: 'Productivity',
    date: 'November 2026',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Local-first'],
    href: 'https://github.com/saviochackoxavier-tech/deadline-dost',
    live: 'https://deadline-dost.vercel.app',
  },
  {
    slug: 'khatasnap',
    title: 'KhataSnap',
    tagline: 'A zero-persistence ledger for micro-businesses: receipt OCR in the browser, SHA-256 duplicate protection, 30-day cash radar.',
    category: 'Fintech',
    date: 'November 2026',
    stack: ['TypeScript', 'OCR', 'SHA-256', 'Client-side'],
    href: 'https://github.com/saviochackoxavier-tech/khatasnap',
  },
  {
    slug: 'kathapulse',
    title: 'KathaPulse',
    tagline: 'Medicine safety and interaction checks in English, Malayalam and Hindi, processed in RAM and never stored.',
    category: 'Health AI',
    date: 'November 2026',
    stack: ['FastAPI', 'PWA', 'Multilingual NLP', 'Privacy by design'],
    href: 'https://github.com/saviochackoxavier-tech/kathapulse-ai',
    featured: true,
    poster: '/images/kathapulse.jpg',
    summary:
      'A multilingual medicine-safety assistant for the way people actually take pills: a photo of a strip, a question in Malayalam, and an answer that names the interaction instead of the brand.',
    role: ['NLP', 'FastAPI backend', 'PWA'],
    body: [
      'The hard part is not the model, it is the trust boundary. KathaPulse runs RAM-only: a query is processed and discarded, never written to a database, because the most sensitive thing a person can hand an app is the list of medicines they take.',
      'It checks interactions across English, Malayalam and Hindi, reads batch numbers for recall lookups, and works offline as an installable PWA once the reference data is cached. FastAPI keeps the surface small enough to audit.',
      'I built it after watching a relative decode a dosage leaflet with a phone camera. The technology was the easy part; deciding what the app is not allowed to remember was the design.',
    ],
  },
  {
    slug: 'veriflow',
    title: 'VeriFlow AI',
    tagline: 'A seven-stage defence against deepfakes and synthetic identity, built for India’s digital public infrastructure.',
    category: 'Media forensics',
    date: 'November 2026',
    stack: ['Python', 'Multimodal analysis', 'DPI'],
    href: 'https://github.com/saviochackoxavier-tech/VeriFlow-AI',
    featured: true,
    poster: '/images/veriflow.jpg',
    summary:
      'Seven checks, one verdict: VeriFlow runs a submitted clip or voice note through layered detection stages and reports what each stage saw, not just a confidence score.',
    role: ['Detection pipeline', 'Evidence design', 'Backend'],
    body: [
      'A single deepfake classifier gives you a number, and a number is not something a bank, a court or a voter can act on. VeriFlow chains seven stages — from compression artefacts to identity consistency — and preserves each stage’s output so the conclusion can be argued with.',
      'The design target is synthetic identity in digital public infrastructure: a face that opens an account, a voice that authorises a payment. That context sets the rule: every stage must be explainable to someone who is not a machine-learning engineer.',
      'It pairs with the second SSRN paper, on deepfakes and democratic trust, which is where the thinking started.',
    ],
  },
  {
    slug: 'nyayamitra',
    title: 'NyayaMitra AI',
    tagline: 'A voice-first grievance and legal-redressal PWA for India, with DPDP consent and SHA-256 sealed evidence.',
    category: 'Legal tech',
    date: 'November 2026',
    stack: ['TypeScript', 'PWA', 'SHA-256 evidence', 'Docker'],
    href: 'https://github.com/saviochackoxavier-tech/nyayamitra-ai',
    live: 'https://nyayamitra-ai-nine.vercel.app',
    featured: true,
    poster: '/images/nyayamitra.jpg',
    summary:
      'Most people who have a consumer complaint never file it. NyayaMitra takes the complaint by voice, drafts it against the Consumer Protection Act 2019, and seals the evidence so it cannot be quietly edited later.',
    role: ['Product', 'Frontend', 'Evidence model'],
    body: [
      'The Consumer Protection Act 2019 gives an Indian consumer a real path to redressal, but the path assumes you can write a formal complaint in English, find the right forum and keep a paper trail. NyayaMitra removes each of those assumptions: speak the complaint in your own language, and the app drafts, files and tracks it.',
      'Consent is a first-class screen, not a checkbox at the bottom. Under the DPDP Act the user decides what is kept and for how long, and every piece of evidence is hashed with SHA-256 at upload so the version submitted is provably the version recorded.',
      'It is my most complete build: a real legal domain, a real privacy constraint, a working deployment, and a Docker setup that runs without API keys so anyone can read the code and start it.',
    ],
  },
]

export const featured = projects.filter((p) => p.featured)

export type Track = 'all' | 'ai' | 'security' | 'research' | 'product' | 'game'

export const tracks: { id: Track; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & agents' },
  { id: 'security', label: 'Security' },
  { id: 'research', label: 'Research' },
  { id: 'product', label: 'Product' },
  { id: 'game', label: 'Games' },
]

// Which reel a build belongs to, used by the chronicle filter.
const trackBySlug: Record<string, Exclude<Track, 'all'>> = {
  'subterra-pulse': 'research',
  'personal-ai-policy': 'research',
  'candidate-discovery': 'ai',
  wardeye: 'product',
  kavach: 'security',
  'seasonal-agriculture': 'research',
  smartrecipe: 'ai',
  'quantum-kernel-svm': 'research',
  'q-validate': 'research',
  'vqc-research': 'research',
  ecotransit: 'product',
  'supermarket-analysis': 'research',
  'fact-quest': 'game',
  civicroute: 'ai',
  trustledger: 'research',
  aerosentry: 'security',
  'carbon-edge-scheduler': 'ai',
  autoclaw: 'ai',
  trustshield: 'security',
  brewtrace: 'product',
  'lexi-labyrinth': 'game',
  auraquant: 'research',
  'deadline-dost': 'product',
  khatasnap: 'product',
  kathapulse: 'ai',
  veriflow: 'security',
  nyayamitra: 'ai',
}

export const trackOf = (p: Project): Exclude<Track, 'all'> => trackBySlug[p.slug] ?? 'product'

export const trackLabel = (id: Track) => tracks.find((t) => t.id === id)?.label ?? 'All'

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug)

export const disciplines = [
  {
    title: 'AI engineering',
    body: 'Retrieval-augmented systems, agents and NLP pipelines with LangChain, LangGraph, Hugging Face and IBM Granite. Grounded answers, citations that hold, and an evaluation loop so a change can be measured instead of argued about.',
  },
  {
    title: 'Backend and web',
    body: 'Django and FastAPI are where most of my backend work happens: models, permissions, REST APIs, and schemas in PostgreSQL, MySQL or SQLite that survive contact with real data. React, Vue and Tailwind on the front when the project needs a face.',
  },
  {
    title: 'Security and DevSecOps',
    body: 'Threat modelling, VAPT methodology, IAM review and control mapping against NIST CSF 2.0, ISO/IEC 27001 and ITGC. Kali, Wireshark, Nmap, Ghidra and JADX when the question needs evidence rather than a checklist.',
  },
  {
    title: 'Data and analytics',
    body: 'Python and pandas pipelines, SQL, and dashboards in Power BI: the unglamorous cleaning and joining that decides whether the numbers in the summary are true.',
  },
]

export const publications = [
  {
    title: 'Variational Quantum Classification on Nonlinear Manifolds',
    subtitle: 'A reproducible proof-of-concept for cybersecurity-inspired threat classification',
    venue: 'SSRN',
    id: '7489058',
    href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7489058',
    year: 'Sept 2026',
  },
  {
    title: 'When Seeing Is No Longer Believing',
    subtitle: 'Deepfakes, identity, evidence and democratic trust in India',
    venue: 'SSRN',
    id: '7434863',
    href: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7434863',
    year: 'Sept 2026',
  },
]

export const experience = [
  { period: 'Aug to Sept 2026', title: 'Mego Forex Agent, RBP Finivis', detail: 'Cross-border payment operations and forex card workflows, cohort MEGO-2026-01' },
  { period: 'Aug to Sept 2026', title: 'Data Analytics Intern, VOIS and Edunet', detail: 'Data analytics pipelines in Python and Pandas with Vodafone Idea Foundation' },
  { period: 'Jul to Sept 2026', title: 'AI for Sustainability Intern, 1M1B / IBM SkillsBuild', detail: 'Built EcoTransit, an AI transport-optimisation app, as the internship submission' },
  { period: 'Jul to Aug 2026', title: 'Legal Drafting Intern, Nyaya Narratives', detail: 'Drafted 11-month rent agreements, partnership and gift deeds, and legal notices' },
  { period: 'Apr 2026', title: 'Cybersecurity and AI Intern, TATA', detail: 'Reviewed corporate IAM plans, tested asset protection, summarised GenAI strategy' },
  { period: 'Aug 2023 to Jan 2024', title: 'Front End Developer Intern, KMM College', detail: 'Responsive UI components, script debugging and technical setup guides' },
]

export const education = [
  { period: '2026 to now', title: 'MCA, Cybersecurity', detail: 'Indira Gandhi National Open University, Regional Centre Kochi · lab modules MCSL-216 and MCSL-217' },
  { period: '2023 to 2026', title: 'BCA, Computer Science', detail: 'Mahatma Gandhi University, School of Technology and Applied Sciences, Edappally · final semester 74.33%' },
  { period: '2021 to 2023', title: 'Higher Secondary, Science and IT', detail: 'Campion School, Kochi · solo academic topper in Computer Applications, 2021' },
]

export const skills = [
  { label: 'Languages', items: 'Python, Java, C, C++, JavaScript, TypeScript, SQL, HTML5, CSS3' },
  { label: 'Frameworks and data', items: 'Django, FastAPI, React, Vue 3, Tailwind CSS, REST APIs, PostgreSQL, MySQL, SQLite, Cloudflare D1' },
  { label: 'AI and ML', items: 'LangChain, LangGraph, Hugging Face, PyTorch, Sentence-Transformers, PennyLane, Qiskit, Gemini API, IBM Granite, RAG' },
  { label: 'Security', items: 'IAM, Kali Linux, Wireshark, Nmap, Ghidra, JADX, ISO/IEC 27001, ITGC, NIST CSF 2.0, VAPT' },
  { label: 'Tools', items: 'Git, GitHub, Docker, Zoho Creator (Deluge), Make.com, n8n, Streamlit, Google Colab, Kaggle' },
]

export const stats = [
  { value: '27', label: 'public builds on GitHub', short: 'builds' },
  { value: '2', label: 'SSRN papers published', short: 'papers' },
  { value: '27', label: 'certifications and trainings', short: 'certs' },
]

export const honours = [
  'Two SSRN papers on quantum classification and deepfake trust (2026)',
  'AI Super 20 Fellowship, AIMLverse Lab (2026)',
  'AICTE 2026 submission: IBM Granite RAG agent',
  '27 certifications across AI, data and security',
  'MCA Cybersecurity, IGNOU, in progress',
]
