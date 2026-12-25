/* ---------------------------------------------------------------
   EDIT THIS FILE. Everything on the page comes from here.
   --------------------------------------------------------------- */
export const CONFIG = {
  resumeUrl: "",        // paste a public link to your resume PDF to show the Resume button
  cert2025Url: "https://drive.google.com/file/d/1N89hRGtpxpYH_yBoawdBFQx3uY3VjBb_/view",      // paste your 2025 Amazon internship certificate link to show its button
  photoUrl: "",         // optional: put a photo in /public (e.g. "/riya.jpg") and set it here to show it in the hero
  cert2026Url: "https://drive.google.com/file/d/1BDztx-1dHwc8pQub3YicMMEAcYkMq1vG/view?usp=drivesdk",
};

export const LINKS = {
  email: "riyarana0125@gmail.com",
  linkedin: "https://www.linkedin.com/in/riya-rana-55229821a",
  github: "https://github.com/riyarana25",
  codeforces: "https://codeforces.com/profile/Banana_123?locale=en",
};

export const INFO = [
  { i: "cap", k: "Education", v: "B.Tech CSE, NIT Jamshedpur, CGPA 8.74" },
  { i: "check", k: "Graduating", v: "2027" },
  { i: "pin", k: "Location", v: "India" },
  { i: "target", k: "Looking for", v: "SDE-1 roles" },
];

export type Job = {
  id: string; role: string; org: string; place: string; when: string; label: string;
  bullets: string[]; cert?: "2026" | "2025"; live?: boolean;
};
export const JOBS: Job[] = [
  {
    id: "pg", role: "IT Intern", org: "Procter & Gamble India", place: "Mumbai",
    when: "Jan 2027 to Jun 2027", label: "P&G", live: true,
    bullets: [
      "Working as an IT Intern at P&G India, based in Mumbai.",
      // Add your P&G project outcomes here, one line each.
    ],
  },
  {
    id: "amz26", role: "Software Development Engineer Intern", org: "Amazon", place: "Bangalore", when: "May 2026 to Jul 2026", label: "Amazon '26", cert: "2026",
    bullets: [
      "CTI Auto-Classifier: owned it end to end, from problem definition and design to production rollout. It is an LLM-based service that reads a support ticket and predicts its Category, Type and Item, grounded in the team's own SOPs. It was tested on 209K tickets and reached 90% accuracy, which reduces misrouted tickets.",
      "Built the data pipeline: an automated ticket export to S3, a rate-limited fetcher that can resume after a failure, and a job that mined ticket correspondence to repair wrongly labelled training data.",
      "Tried 5 different ways of retrieving context on real production data. Keyword search found the right document 99.6% of the time, but the model still mixed up near-identical labels, so I moved to semantic search.",
      "Used Amazon Bedrock and OpenSearch Serverless for retrieval and Claude Sonnet for the answer. Deployed with AWS CDK through CI/CD after testing on an isolated stack first.",
      "Added live monitoring: predictions are compared with resolved tickets, a daily dashboard shows accuracy and speed, and Slack and email alerts fire if accuracy drops below 80%.",
      "Wrote skills for automated agentic workflows for my mentor, alongside the main project.",
    ],
  },
  {
    id: "amz25", role: "Software Development Engineer Intern", org: "Amazon", place: "Bangalore", when: "May 2025 to Jul 2025", label: "Amazon '25", cert: "2025",
    bullets: [
      "Dashboard migration: moved the team's operational dashboard from Grafana to an internal visualization platform, owning the full stack and the production cutover, with parity validated against the Grafana baseline.",
      "Designed REST APIs in Smithy with Java service handlers backed by DynamoDB. Diagnosed cross-service failures (CORS, authentication) and restored connectivity through a VPC endpoint.",
      "Built the React management UI and deployed it with AWS CDK, validating on a standalone stack before CI/CD promotion. Covered with JUnit unit tests and Cypress integration tests.",
    ],
  },
];

export type Project = { n: string; title: string; kicker: string; blurb: string; points: string[]; tags: string[]; href?: string; art: "loop" | "crdt" | "graph" | "wave" };
export const PROJECTS: Project[] = [
  {
    n: "01", title: "CoreLoop", kicker: "Hackathon project, team of two", art: "loop", href: "https://github.com/riyarana25/coreloop",
    blurb: "Dealerships send used parts back for a credit, but only before a deadline. CoreLoop tracks those returns and warns when a credit is late or at risk.",
    points: ["On synthetic data (all of it is made up), continuous checking cut lost credit from about $26K with 90-day checks to about $4K", "Against a weekly audit it loses about the same money with far less staff time (30 hours, not 135)", "Catches 99.8% of problem returns on a separate test set; 67 automated tests and a demo app"],
    tags: ["Python", "Streamlit", "SQLite", "OR-Tools"],
  },
  {
    n: "02", title: "Duet", kicker: "Personal project", art: "crdt", href: "https://github.com/riyarana25/Duet",
    blurb: "A live shared text editor where many people type at once and everyone ends up with the same text. I wrote the merging logic from scratch, with no editing libraries.",
    points: ["Two people can edit the same spot at the same time and the text still merges correctly", "38 automated tests, including tests that try thousands of random edits", "Runs across many servers and saves progress, so nothing is lost after a crash"],
    tags: ["TypeScript", "WebSockets", "Redis", "CRDT"],
  },
  {
    n: "03", title: "Code Indexer", kicker: "Built with a friend", art: "graph", href: "https://github.com/riyarana25/code-indexer",
    blurb: "Reads a codebase and turns it into a map you can search: which function calls which, and what belongs to what.",
    points: ["Reads source code in many languages and understands how it is put together", "Reads many files in parallel, then links function calls once every file is read", "Safe to re-run without creating duplicates"],
    tags: ["Go", "Python", "Tree-sitter", "Neo4j", "Docker"],
  },
  {
    n: "04", title: "Infant cry classification", kicker: "B.Tech capstone", art: "wave",
    blurb: "A deep-learning model that tells infant cries apart, trained on the BabyChillanto dataset. My capstone since 5th semester.",
    points: ["I own the deep-learning part of the project", "My idea: keep the parts where the baby is crying and cut out the silence before classifying"],
    tags: ["Deep learning", "Audio", "Python"],
  },
];

export const ACHIEVEMENTS = [
  { big: "1856", t: "Codeforces Expert", d: "Peak rating 1856, and over 900 practice problems solved.", href: LINKS.codeforces },
  { big: "27th", t: "United Hacks V4", d: "Ranked 27th among 7,000+ participants." },
  { big: "Semi-final", t: "Flipkart GRiD", d: "Semi-finalist in the Flipkart GRiD hackathon." },
  { big: "Semi-final", t: "Tekion Tek-Qubit '26", d: "Semi-finalist in Tekion's Tek-Qubit hackathon, with my project CoreLoop." },
  { big: "Finalist", t: "Hackcellence, Go Embark", d: "Finalist among 44K students." },
  { big: "8 PRs", t: "GirlScript Summer of Code", d: "Open-source contributor with 8 merged pull requests." },
];

export const SKILLS: Record<string, string[]> = {
  "Languages I code in": ["Java", "Python", "Go", "TypeScript", "JavaScript", "C++", "SQL"],
  "Building backends": ["REST APIs", "Real-time apps with WebSockets", "Caching with Redis", "Spring Boot", "FastAPI", "Node.js", "System design"],
  "Cloud (AWS)": ["Lambda", "API Gateway", "S3", "CloudWatch", "Setting up infrastructure as code (CDK)", "Docker", "CI/CD pipelines"],
  "AI and search": ["Working with LLMs", "RAG (answers from your own documents)", "Amazon Bedrock", "OpenSearch", "PyTorch", "scikit-learn"],
  "Databases": ["DynamoDB", "Neo4j", "pandas and NumPy for data work"],
  "Frontend and testing": ["React", "Next.js", "JUnit", "Jest", "Cypress", "pytest"],
};
