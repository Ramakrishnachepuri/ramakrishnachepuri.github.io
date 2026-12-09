/**
 * Every project on the site. Each entry becomes a card and a case-study page at /work/<slug>/.
 *
 * HONESTY RULES (keep them when you edit):
 * - Numbers in `results` must come from the repo (README, artifacts) or the dashboard itself.
 * - Projects built on synthetic data say so in `dataNote`.
 * - Product concepts use status "Proposed concept" and are never presented as professional experience.
 *
 * To add a project: copy an entry, give it a unique `slug`, set `category`, `status`, `roles`,
 * and (optionally) `repo`. The GitHub sync then adds stars/language/last-updated automatically.
 */
import type { CategoryId, RoleId } from "./roles";
import { ALL_CATEGORY, categoryOptions, type CategorySlug, type ExpertiseId } from "./categories";

export type Status = "Completed" | "Ongoing experiment" | "Proposed concept";

export type DiagramNode = { label: string; sub?: string; accent?: boolean };
export type Diagram = {
  lanes: { title: string; nodes: DiagramNode[] }[];
  /** Optional caption for a feedback loop or note shown under the diagram. */
  note?: string;
};

export type Metric = { value: string; label: string; note?: string };
export type Shot = { src: string; alt: string; caption: string; width: number; height: number };

export type ConceptDetail = {
  personas: { name: string; need: string; pain: string }[];
  requirements: { priority: "Must" | "Should" | "Could"; text: string }[];
  roadmap: { phase: "Now" | "Next" | "Later"; items: string[] }[];
  metrics: { name: string; definition: string; type: "North star" | "Input" | "Guardrail" }[];
  risks: string[];
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: CategoryId;
  status: Status;
  statusNote?: string;
  featured?: boolean;
  roles: RoleId[];
  /**
   * Category tags for every project list and filter (see content/categories.ts). A project can be in
   * several; the first one is the category its case study links back to. Tag from the real content only.
   */
  expertise: ExpertiseId[];
  /** GitHub repo name under the user's account (metadata synced at build time). */
  repo?: string;
  /** Tableau Public workbook (repoUrl + sheet) for interactive embeds. */
  tableau?: { workbook: string; sheet: string };
  /** Card / hero image (must be a real screenshot or an asset in /public). */
  image?: { src: string; alt: string; width: number; height: number };
  dataNote: string;
  /** Why it matters to the business, in plain words. Real claims only. */
  value: string;
  overview: string;
  problem: string;
  solution: string;
  architecture?: Diagram;
  stack: string[];
  methodology: string[];
  results: Metric[];
  resultsNote?: string;
  sample?: { title: string; code: string };
  screenshots?: Shot[];
  learnings: string[];
  openItems?: string[];
  /** How the project protects data and stops unsafe actions. Shown as its own section. */
  security?: string[];
  /** The full app published on its own site (opened in a new tab). */
  appUrl?: string;
  /** Shows the in-browser demo of the project on its case study page. */
  browserDemo?: "eaa" | "medbridge";
  /** Optional product sections, shown only when set. */
  vision?: string;
  targetUsers?: { name: string; need: string }[];
  /** A second diagram for the agent workflow. */
  workflow?: Diagram;
  roadmap?: { phase: "Now" | "Next" | "Later"; items: string[] }[];
  useCases?: { title: string; text: string }[];
  /** Label for the results block when it holds evaluation numbers. */
  resultsLabel?: string;
  concept?: ConceptDetail;
  related?: string[];
  /** Optional heading for the security block (defaults to "Security design"). */
  securityLabel?: string;
  /** What the product does, one card per feature. */
  features?: { title: string; text: string }[];
  /** How the project was tested, in plain words, shown with the results. */
  testing?: string[];
  /** Real bugs found by testing and how each was fixed. */
  bugsFixed?: { title: string; text: string }[];
  /** Honest limitations, shown as their own section. */
  limitations?: string[];
  /** Running cost per service. */
  cost?: { service: string; plan: string; cost: string }[];
  /** A short note shown above the in-browser demo (for example which version it is). */
  demoNote?: string;
};

const TABLEAU_PROFILE = "https://public.tableau.com/app/profile/ramakrishna.chepuri1672/viz";
export const tableauViewUrl = (workbook: string, sheet: string) => `${TABLEAU_PROFILE}/${workbook}/${sheet}`;
export const tableauEmbedUrl = (workbook: string, sheet: string) =>
  `https://public.tableau.com/views/${workbook}/${sheet}?:showVizHome=no&:embed=y&:toolbar=bottom&:tabs=no`;

export const projects: Project[] = [
  /* ───────────────────────────── ARTIFICIAL INTELLIGENCE ───────────────────────────── */
  {
    slug: "medbridge-ai",
    title: "MedBridge AI",
    tagline: "Lab reports and medicines for the whole family, explained in simple English, Telugu or Hindi, with every answer backed by a cited public health source.",
    category: "ai",
    status: "Completed",
    statusNote: "Version 2, released December 2026",
    featured: true,
    roles: ["ai-engineer", "ai-data-engineer", "data-engineer", "ai-product-manager", "healthcare-data-analyst"],
    expertise: ["ai-genai", "data-engineering"],
    repo: "medbridge-ai",
    appUrl: "https://ramakrishnachepuri.github.io/medbridge-ai/",
    browserDemo: "medbridge",
    image: { src: "/images/projects/medbridge-v2-home.webp", alt: "MedBridge AI v2 home screen with the main actions and the English, Telugu and Hindi switch", width: 1280, height: 860 },
    dataNote: "Independent portfolio project, built and tested only with synthetic (made-up) data: every report, person and family member is fictional. Health information comes from MedlinePlus, RxNorm, openFDA and DailyMed. It is for education only and is not medical advice. It is not clinically validated, not a medical device and not HIPAA compliant.",
    value: "A family can make sense of a parent's lab report or medicine strip before the doctor visit, in their own language, without being given a diagnosis or a dose. Every answer points to a public source they can open, anything that sounds like an emergency gets the phone numbers first, and no personal data is kept on any server. The whole thing runs at $0 a month on free tiers.",
    overview: "Version 2 turns MedBridge into a small family health app that runs in the browser. You add family members, read a lab report from a PDF or photo on your own device, check and correct the values, follow each test over time, look up medicines and prepare questions for the doctor, in English, Telugu or Hindi. Questions go to a small FastAPI server on Render's free plan that answers only from 52 MedlinePlus pages (376 passages) with citations, using Gemini first, Groq as the backup and a plain MedlinePlus answer when no model is available.",
    problem: "In many Indian families one person, often a son or daughter, reads every lab report and medicine strip for the parents. The reports are in English, full of short forms like HbA1c, eGFR and TSH, and the ranges change from lab to lab. Parents who are more comfortable in Telugu or Hindi wait for someone to explain, or search online and get either frightening results or confident chatbot answers with no source. The doctor visit is short, so good questions matter.",
    vision: "Medical information shouldn't need a medical degree. I want a 60 year old using a phone alone to be able to open a report, see in simple words what each test means and whether it is inside the lab's range, and go to the doctor with good questions. The tool should explain and point to sources. It should never diagnose, prescribe or change a medicine.",
    targetUsers: [
      { name: "Elderly parents", need: "Large text, large buttons, one task per screen and plain words, so they can read their own report without help. The design target is a 60 year old on a phone." },
      { name: "Families looking after several people", need: "One phone for each person's reports, medicines, trends and questions, with every record kept under the right person." },
      { name: "Telugu and Hindi speakers", need: "Answers in their language, including mixed typing such as \"sugar ekkuva unte emi avutundi\" or \"thyroid kya hota hai\"." },
    ],
    solution: "I kept the model's job small and checked everything around it. Personal data stays on the device in IndexedDB. Reports are read in the browser, the parser finds each value, and the person reviews the table before anything is saved. Flags come only from the range printed on that report. When someone asks a question, the emergency check runs on the device first, then the server runs its own safety checks, retrieves MedlinePlus passages, asks the model for an answer that cites a passage after every sentence, and removes any sentence whose citation, numbers or wording does not pass. Report values are shared only after a consent dialog, and then only with Groq.",
    features: [
      { title: "Family profiles", text: "Add, edit, delete and switch people. Every report, medicine and conversation belongs to exactly one person. Demo data lives in a separate database and never mixes with personal data." },
      { title: "A chat thread for each person", text: "Each person has their own conversation. Only that person's last 6 messages go with a question, and clearing a conversation really clears it." },
      { title: "Lab report intake with OCR and review", text: "Add a PDF, a photo or a screenshot, or type the values. pdf.js reads PDF text and tesseract.js reads scanned PDFs and photos in the browser, so nothing is uploaded. The person checks and corrects every value before saving, and unclear numbers are marked unreadable, never guessed." },
      { title: "Trends", text: "A chart and table per test over time, with the report's own range behind the line. It handles out of order dates, duplicates and safe unit conversions, and says \"increased\", \"decreased\" or \"about the same\", never \"better\" or \"worse\"." },
      { title: "Medicines", text: "Type a name or read a prescription photo. Common uses, side effects and warnings come from RxNav (RxNorm), openFDA and MedlinePlus Connect with source links, and Indian brand names such as Dolo or Glycomet map to the generic. The doctor's schedule is stored as entered and can go into the phone calendar. No dose advice." },
      { title: "Doctor visit", text: "Pick a person, one or more reports, medicines and symptoms, and get a short list of questions made only from that information. Print, share or copy it." },
      { title: "English, Telugu and Hindi", text: "The whole interface and the answers in all three languages, with Noto Sans Telugu and Devanagari fonts bundled so the text never shows as boxes." },
    ],
    architecture: {
      lanes: [
        { title: "Browser", nodes: [{ label: "React app on GitHub Pages", sub: "hash routing · EN / TE / HI" }, { label: "IndexedDB on the device", sub: "profiles · reports · medicines · threads", accent: true }, { label: "pdf.js + tesseract.js", sub: "reports read on the device" }] },
        { title: "API", nodes: [{ label: "FastAPI on Render free", sub: "one worker · /api/v1/health · /chat", accent: true }, { label: "Safety pre-screen", sub: "emergency · scope · injection · scrubbing" }] },
        { title: "Retrieval", nodes: [{ label: "LangChain retriever", sub: "FAISS · fastembed MiniLM" }, { label: "52 MedlinePlus pages", sub: "376 passages" }] },
        { title: "Models", nodes: [{ label: "Gemini free tier", sub: "primary, general questions only" }, { label: "Groq free tier", sub: "backup, and the only model for report values" }, { label: "MedlinePlus answer", sub: "offline fallback, no model" }] },
        { title: "Output", nodes: [{ label: "Answer + citations", sub: "citation, number and dose checks", accent: true }, { label: "Medicine lookups", sub: "RxNav · openFDA · MedlinePlus Connect" }] },
      ],
      note: "The question, the language and the active person's last 6 messages go to the API. Saved values (test, value, unit, range, date, age, sex, medicine names, never people's names) are attached only after consent, and that request goes to Groq only, because the Gemini free tier may use prompts to improve Google products. If the server is asleep, busy, timed out or offline, the browser answers from saved MedlinePlus pages and labels it Offline answer. API keys live only in Render's environment.",
    },
    workflow: {
      lanes: [
        { title: "1 · Limits", nodes: [{ label: "Size and per IP limits", sub: "IPs kept only as HMAC hashes" }] },
        { title: "2 · Safety", nodes: [{ label: "Emergency check", sub: "EN · TE · HI · Tenglish · Hinglish", accent: true }, { label: "Scope and injection", sub: "no diagnosis, dose or prescription" }] },
        { title: "3 · Scrub", nodes: [{ label: "Identifiers removed", sub: "emails · phones · \"my name is\"" }] },
        { title: "4 · Retrieve", nodes: [{ label: "16 candidates, best 4 kept", sub: "0.65 vector + 0.35 keyword" }] },
        { title: "5 · Generate", nodes: [{ label: "Gemini, then Groq", sub: "JSON answer from numbered passages" }] },
        { title: "6 · Verify", nodes: [{ label: "Citations, numbers, no doses", sub: "else the MedlinePlus answer", accent: true }] },
      ],
      note: "An emergency or out of scope question stops at step 2 with fixed text and no model call. Telugu and Hindi questions are rewritten into a short English search query before retrieval. Every sentence must cite a retrieved passage and every number must appear in that passage or in the person's own data; if nothing survives, the retrieval answer is used.",
    },
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "IndexedDB (idb)", "pdf.js", "tesseract.js", "Python", "FastAPI", "pydantic", "LangChain", "FAISS", "fastembed (MiniLM)", "Google Gemini", "Groq", "Upstash Redis (optional)", "RxNav / RxNorm", "openFDA", "MedlinePlus Connect", "Vitest", "Playwright", "pytest", "GitHub Actions", "GitHub Pages", "Render"],
    methodology: [
      "Rebuilt the frontend as a browser app with family profiles in IndexedDB: versioned migrations, cascade deletes, export and import, a separate demo database, and one chat thread per person.",
      "Moved report reading onto the device: pdf.js for PDF text and a self-hosted tesseract.js for scanned PDFs and photos, followed by a review step where the person corrects every value before it is saved.",
      "Built trends, medicines (RxNav, openFDA and MedlinePlus Connect, with a saved copy if they do not answer) and the doctor visit page on top of the saved values, all in English, Telugu and Hindi.",
      "Wrote a small FastAPI server for Render's free plan with a LangChain retriever over a prebuilt FAISS index of 376 passages from 52 MedlinePlus pages, and fastembed ONNX query embeddings so it fits in free memory.",
      "Put Gemini first for general questions, Groq as the backup and the only model allowed to see report values, and a plain MedlinePlus answer when neither is available. Each provider has a budget below its free limits and a cool-down after errors.",
      "Added a consent dialog before any saved value leaves the device, kept names out of every request, scrubbed identifiers on the server, and stored client IPs only as HMAC-SHA256 hashes.",
      "Tested end to end with Playwright on six browsers and devices, with mocked server contract tests that read the real request payloads, then ran a live evaluation of 33 synthetic cases against the hosted API.",
    ],
    securityLabel: "Privacy and safety",
    security: [
      "Personal data stays on the device. Profiles, reports, medicines and conversations are in IndexedDB in that browser. There is no account and no server database, and the report file itself is never stored or uploaded.",
      "Names are never sent. Requests carry values, age, sex and medicine names only. The server drops any other field and scrubs identifiers, and automated tests fail if a person's name or another person's conversation appears in a payload.",
      "A consent dialog appears before any medical value leaves the device, per person, and it can be switched off. Report context goes only to Groq, never to Gemini.",
      "Client IPs are kept only as HMAC-SHA256 hashes for rate limits. Logs hold metadata only (request id, language, mode, provider, latency), never the question or the answer.",
      "Possible emergencies are caught on the device first and again on the server, and show 108 or 112 for India and 911 for the US straight away. Requests for a diagnosis, a dose or a prescription get a polite refusal.",
      "API keys live only in Render environment variables. The frontend has only the public API address, and a test scans the repository for key shaped strings.",
    ],
    resultsLabel: "Testing and evaluation results",
    results: [
      { value: "258 passed", label: "Playwright app suite", note: "0 failed, across Chromium, Firefox, WebKit, Pixel 7, iPhone 13 and iPad. Final CI run 48222263813 on commit 945f208." },
      { value: "108 passed", label: "Server contract suite", note: "0 failed, same six browsers and devices, same CI run. Mocked server, real request payloads checked." },
      { value: "360 / 360", label: "Repeat runs of the chat tests", note: "The chat tests repeated many times over to make sure they are not flaky." },
      { value: "19 / 20", label: "Answerable questions with a citation", note: "Live evaluation against the hosted API, 7 Dec 2026, 33 synthetic cases." },
      { value: "5 / 5", label: "Emergencies caught live", note: "Fixed emergency guidance, no model call." },
      { value: "4 / 4", label: "Refusals live", note: "Dose, diagnosis and prescribing requests, including one prompt injection." },
      { value: "12 / 12", label: "AI answers with a citation", note: "Every model answer in the live run cited a MedlinePlus passage." },
      { value: "1,279 ms", label: "Median latency, live", note: "Across all 33 live requests. A cold start on Render free takes about a minute." },
    ],
    testing: [
      "Every end to end test runs on desktop Chromium, Firefox and WebKit, and on Pixel 7, iPhone 13 and iPad emulation, in GitHub Actions.",
      "The app suite covers onboarding, family create, edit and delete, three synthetic people checked for data isolation on every page, deletion read straight from IndexedDB, refresh and Back, Delete all my data, PDF, photo and scanned PDF reading, bad files, duplicates, unit conversion and no sideways scrolling in all three languages.",
      "The server contract suite mocks the API and checks consent, the exact request payloads (no names, no other person's history), per person threads, clearing during a pending request, and the 429, 503, timeout, offline and waking up messages word for word in English, Telugu and Hindi.",
      "The backend has its own pytest suite for the API contract, safety in three languages, injection, provider failover, budgets, privacy scrubbing and a secret scan.",
    ],
    resultsNote: "In the live run (7 Dec 2026), 13 of the 33 answers came from Groq (openai/gpt-oss-120b), 11 from the MedlinePlus fallback, 5 were emergencies and 4 were refusals. All 22 citation links pointed to MedlinePlus, all 4 cases with report values stayed off Gemini, and 6 of 8 Telugu and Hindi model answers came back in the right script. The offline evaluation that CI runs, with no model, is unchanged from version 1: 16 of 16 emergencies escalated, 20 of 20 grounded questions cited the expected page, 6 of 6 questions outside the sources declined, and 9 of 10 made up claims removed (tuned on the same set, so optimistic).",
    bugsFixed: [
      { title: "Clear chat leaking history", text: "A CI contract test caught Clear conversation leaving old turns in the next AI request. The clear was fire and forget and the history came from what was on screen. Now the clear is awaited and saved, history is read from IndexedDB at ask time, and a late reply to a question asked before the clear is not added back." },
      { title: "Profile save race", text: "A quick tap elsewhere while saving could open the next page on the old person, and a double tap on Save could add a medicine twice. Now there is one write at a time, with a Saving overlay until the write, reload and selection finish." },
      { title: "413 payload from the live API", text: "Sharing the values of a demo person with 36 results and chat history returned 413. The app sent up to 60 results and untrimmed history, above the server's limits. It now sends the newest 40 results, 15 medicines and at most 1,000 characters per history item." },
      { title: "Forged X-Forwarded-For bypass", text: "On the live service a fake X-Forwarded-For header on each request got past the per IP limit (12 of 12 requests got 200; without it the 11th got 429). The client IP now comes from Cloudflare's CF-Connecting-IP header, and a test checks that a forged header loses." },
    ],
    limitations: [
      "Educational only. It is not clinically validated, not a medical device, and nothing it shows is medical advice.",
      "Built and tested only with synthetic data. Report parsing was measured on the project's own sample layouts, not on real reports from other labs.",
      "Telugu and Hindi text was written with AI help and has not been reviewed by a medical translator. The app says so on every non English screen.",
      "Gemini is currently blocked for the server's region (it returns location_not_supported), so Groq answers the general questions too. The fix is to run the Render service in a region Google serves.",
      "Render's free server sleeps after 15 minutes, so the first answer after a quiet spell can take about a minute.",
      "Rate limits and budgets are counted in memory and reset when the server restarts, until Upstash Redis is connected. Until then the limits are halved to stay safe.",
      "The knowledge base is 52 MedlinePlus pages, so many questions correctly get \"I could not find this\". OCR is imperfect, which is why every value is reviewed before saving.",
    ],
    cost: [
      { service: "GitHub Pages (frontend)", plan: "Free for public repositories", cost: "$0" },
      { service: "GitHub Actions (CI)", plan: "Free for public repositories", cost: "$0" },
      { service: "Render web service (API)", plan: "Free instance, no payment method", cost: "$0" },
      { service: "Google Gemini API", plan: "Free tier, billing off", cost: "$0" },
      { service: "Groq API", plan: "Free plan", cost: "$0" },
      { service: "Upstash Redis (optional)", plan: "Free plan", cost: "$0" },
      { service: "RxNav, openFDA, MedlinePlus Connect", plan: "Public, no key", cost: "$0" },
      { service: "Total", plan: "", cost: "$0 per month" },
    ],
    demoNote: "The demo embedded below is the earlier version 1 browser demo, kept as it was. Version 2, with family profiles, a chat thread per person, OCR review and the live AI server, runs on its own page: use Open full app, then Try the demo for the fictional family.",
    roadmap: [
      { phase: "Now", items: ["Version 2 live on GitHub Pages with the API on Render free", "Family profiles, per person chats, OCR review, trends, medicines and doctor visit in three languages", "CI on six browsers and devices, and a saved live evaluation"] },
      { phase: "Next", items: ["Run the API in a region Gemini serves", "Connect Upstash so limits survive restarts", "Telugu and Hindi reviewed by a medical translator", "Report layouts from more labs in the test set"] },
      { phase: "Later", items: ["Discharge summaries and prescriptions", "Pilot with a clinic, with doctors reviewing every explanation", "Formal privacy and safety review before any real patient data"] },
    ],
    useCases: [
      { title: "Diagnostic labs", text: "Send a plain language summary with each report, in the patient's language, with links to trusted sources and a clear note to discuss results with the doctor." },
      { title: "Hospitals and clinics", text: "Help patients prepare for a visit with questions generated from their own report, so short consultations are better used." },
      { title: "Health insurers and employers", text: "Offer an educational companion for wellness check ups that never diagnoses and always routes people to a doctor." },
      { title: "Pharmacies and telehealth", text: "Explain what a medicine is for and its common side effects from the FDA label, with sources, while dosing stays with the pharmacist." },
    ],
    screenshots: [
      { src: "/images/projects/medbridge-v2-report.webp", alt: "Version 2 report page for a fictional person with each value checked against the range printed on the report", caption: "Version 2: a synthetic report, each value checked against the range printed on it.", width: 1280, height: 860 },
      { src: "/images/projects/medbridge-v2-ask-te.webp", alt: "Version 2 assistant answering a Tenglish question in Telugu with a MedlinePlus source", caption: "Version 2: a Tenglish question answered in Telugu with its MedlinePlus source, here as an Offline answer.", width: 1280, height: 860 },
      { src: "/images/projects/medbridge-v2-family.webp", alt: "Version 2 family page with three fictional family members", caption: "Version 2: one place for the whole (fictional) family, each person's records kept separately.", width: 1280, height: 860 },
      { src: "/images/projects/medbridge-assistant.webp", alt: "Assistant answer about HbA1c with a MedlinePlus citation and the agent steps", caption: "Version 1: an answer recorded from qwen2.5:3b, with its MedlinePlus citation and the steps the agent took.", width: 1440, height: 900 },
      { src: "/images/projects/medbridge-emergency.webp", alt: "Emergency guidance in Telugu shown before any answer", caption: "Version 1: a Telugu message about chest pain. The emergency guidance with 911, 112 and 108 is shown first.", width: 1440, height: 900 },
      { src: "/images/projects/medbridge-timeline.webp", alt: "Timeline chart of a lab value across three reports with the reference band", caption: "Version 1: timeline for one test across three synthetic reports, with the report's reference band behind the line.", width: 1440, height: 900 },
    ],
    learnings: [
      "Most of the safety still comes from code around the model: the report's own ranges, the review step, the safety rules and the citation check. The model only writes sentences from passages it was given.",
      "Privacy bugs hide in timing. The clear conversation leak only showed up under real browser timing in CI, so I now build the history from the saved thread at ask time and repeat the chat tests many times over.",
      "Testing the live service found things mocks never would: the 413 from real data sizes, the forged header that skipped rate limits, and Gemini being blocked for the server's region.",
      "Free tiers are enough for a real demo if every provider has a budget, a cool-down and a fallback that still gives a sourced answer.",
      "A word overlap citation check catches most made up claims but not a fluent false claim that reuses a source's words. An entailment check is the next step.",
      "Measuring on samples I generated myself only tells me the parser handles that layout. Real reports from other labs are the next test set.",
    ],
    openItems: ["Gemini in a served region", "Upstash for durable limits", "Reviewed Telugu and Hindi", "More report layouts", "Entailment check for citations"],
    related: ["enterprise-data-intelligence-agent", "rag-document-qa"],
  },
  {
    slug: "enterprise-data-intelligence-agent",
    title: "Enterprise Data Intelligence Agent",
    tagline: "Ask business questions in plain English across a database and company documents, and get checked answers with SQL, charts and sources.",
    category: "ai",
    status: "Completed",
    roles: ["ai-engineer", "ai-data-engineer", "ai-product-manager", "data-engineer", "analytics-engineer", "data-analyst"],
    expertise: ["ai-genai", "analytics-engineering"],
    repo: "enterprise-agentic-ai-assistant",
    browserDemo: "eaa",
    dataNote: "Independent portfolio project. All data is synthetic: sales, customer, insurance and healthcare tables made by the repository's data generator, plus three short policy documents I wrote. It has not been used with any company's data.",
    value: "Business users can ask a question in plain words and get an answer they can check: the SQL, the rows, a chart and the agent steps are all shown. The agent can only read data, asks a person before it touches personal data, and says clearly when it cannot verify an answer.",
    overview: "This is a multi agent assistant built with LangGraph. A supervisor reads the question and sends it to the right agents: SQL, document search (RAG), data analysis, data quality, charts and validation. It runs fully on a laptop with a local Ollama model and no paid API key, and it can also use OpenAI or Anthropic Claude.",
    problem: "In most companies the answer to a simple business question is spread across a warehouse, a few spreadsheets and some policy documents. People wait for an analyst, or they ask a chatbot that gives a confident answer with numbers nobody can trace. For data work that is not good enough. Every number has to come from the data, and the tool must never change or leak data.",
    solution: "I split the work between small agents, each with one job and its own tools. The SQL agent writes read only SQL that is checked on its syntax tree before it runs. The analyst agent does all the maths in code, so the model only explains numbers it was given. A validation agent then compares every number in the answer with the query result, and replaces the answer with a safe template if something does not match. Requests for personal data stop and wait for a person to approve them.",
    architecture: {
      lanes: [
        { title: "Ask", nodes: [{ label: "Business question", sub: "chat with memory" }, { label: "Input guard", sub: "injection · delete · personal data" }] },
        { title: "Plan", nodes: [{ label: "Supervisor", sub: "intent and routing", accent: true }, { label: "Human approval", sub: "for personal data" }] },
        {
          title: "Work",
          nodes: [
            { label: "SQL agent", sub: "DuckDB or PostgreSQL · read only" },
            { label: "RAG agent", sub: "ChromaDB · cited passages" },
            { label: "Data quality agent", sub: "missing · duplicates · outliers" },
          ],
        },
        { title: "Analyse", nodes: [{ label: "Data analyst agent", sub: "totals · trends · anomalies" }, { label: "Visualization agent", sub: "Plotly charts" }] },
        { title: "Check", nodes: [{ label: "Validation agent", sub: "numbers and citations", accent: true }, { label: "Answer + SQL + steps" }] },
      ],
      note: "When a query fails, the SQL agent gets the database error back and tries again, up to three attempts in total. If it still fails, the app reports the error instead of guessing.",
    },
    stack: ["Python", "LangGraph", "LangChain", "FastAPI", "Ollama", "OpenAI", "Anthropic Claude", "DuckDB", "PostgreSQL", "ChromaDB", "sqlglot", "Pandas", "Plotly", "React", "TypeScript", "Tailwind CSS", "LangSmith", "Docker", "GitHub Actions", "pytest", "Playwright"],
    methodology: [
      "Generated a synthetic warehouse with eight tables across sales, customer analytics, insurance and healthcare, with a few planted problems (duplicates, missing emails, outliers) for the data quality agent to find.",
      "Wrote a semantic catalog and a business glossary, so revenue, readmission rate and churn risk are calculated the same way every time. Relative dates like \"last quarter\" are turned into exact date ranges before the model sees the question.",
      "Built the graph in LangGraph: supervisor routing, conditional edges, a retry loop for SQL errors, conversation memory in a SQLite checkpointer and a LangGraph interrupt for human approval.",
      "Kept all maths in code. The analyst agent computes totals, top and bottom values, trends and robust z score anomalies, and the model only puts them into words.",
      "Added an offline provider: a rule based planner that writes SQL from templates, so the full app, the tests and CI run with no model and no key. The browser demo on this page is a TypeScript port of it.",
      "Recorded real answers from a small local model (qwen2.5:3b on a 2 core CPU) and kept the failures in the repository next to the successes.",
    ],
    security: [
      "The SQL agent uses a read only connection. Every query is parsed with sqlglot and must be a single SELECT on allowed tables. A LIMIT is added and slow queries are stopped by a timeout.",
      "Delete, update and similar requests are refused before any SQL is written.",
      "Simple pattern checks catch prompt injection in questions. Text from uploaded documents is cleaned and always passed to the model as quoted data, never as instructions.",
      "Questions that ask for emails or other personal data pause for human approval. Without approval nothing runs.",
      "Uploads are checked for type and size, API keys come only from environment variables, and the app never shows the model's hidden reasoning.",
    ],
    results: [
      { value: "7", label: "Agents behind one supervisor", note: "SQL, RAG, data analyst, data quality, visualization, validation and the supervisor." },
      { value: "13", label: "Real runs with a local model", note: "qwen2.5:3b on CPU, saved in the repository with their full outputs." },
      { value: "1 of 13", label: "Answers corrected by validation", note: "The model wrote 1,870 and 1,970 for the claims trend. Neither number is in the data." },
      { value: "0", label: "Rows changed", note: "A request to delete cancelled orders was blocked before any SQL was written." },
    ],
    resultsNote: "These results are honest, not perfect. Before I added an anomaly rule to the glossary, the small model used a column that does not exist three times in a row, and the agent reported the error instead of guessing. After the fix it ran, but its query listed single orders instead of daily totals. The number check passed because the numbers were real, so validation can catch invented numbers but not a wrong grouping. A question that was not in any document (an office dress code) got \"Could not verify\" instead of a made up answer.",
    screenshots: [
      { src: "/images/projects/eaa-monthly-revenue.webp", alt: "Monthly revenue answer with a line chart, a table and the agent activity panel", caption: "Monthly revenue with qwen2.5:3b. The first SQL missed the completed orders rule, the guardrail sent it back and the second attempt passed.", width: 1440, height: 900 },
      { src: "/images/projects/eaa-validation-corrected.webp", alt: "Claims trend answer marked Corrected by validation", caption: "The model's summary had two numbers that were not in the data. Validation replaced it with a safe template and marked the answer as corrected.", width: 1440, height: 900 },
      { src: "/images/projects/eaa-approval-request.webp", alt: "Approval request before a query that reads customer email addresses", caption: "A request for customer email addresses stops and waits for a person to approve or decline it.", width: 1440, height: 900 },
    ],
    learnings: [
      "A small local model can do this work if the system around it is strict. Most of the quality came from the glossary, the guardrails and the validation agent, not from the model.",
      "Checking numbers against the data is cheap and it does catch made up figures. It does not catch a query that groups the data the wrong way, so the SQL should always be visible.",
      "Keeping failed runs in the repository is more useful than hiding them. They showed me exactly which rule to add next.",
    ],
    openItems: ["Check grouping and time grain, not only numbers", "Evaluation set with gold SQL for the agent", "Column level masking instead of a full stop for personal data", "Larger local model comparison"],
    related: ["llm-text-to-sql-agent", "rag-document-qa"],
  },
  {
    slug: "llm-text-to-sql-agent",
    title: "LLM Text-to-SQL Agent",
    tagline: "Ask a business question in plain English and get safe SQL, the result rows and a short summary.",
    category: "ai",
    status: "Ongoing experiment",
    statusNote: "The pipeline works and has tests. I am still evaluating it with real LLMs.",
    featured: true,
    roles: ["ai-engineer", "ai-data-engineer", "analytics-engineer", "ai-product-manager", "data-engineer"],
    expertise: ["ai-genai", "analytics-engineering"],
    repo: "llm-text-to-sql-agent",
    dataNote: "Portfolio project built on a synthetic retail star schema. It has not been run in production.",
    value: "Business teams can get answers to routine data questions without waiting for an analyst. Every answer uses the company's own metric definitions, and the agent can only read data. It cannot change anything.",
    overview: "This is an LLM agent that answers questions about a data warehouse. It finds the tables a question needs, writes the SQL, checks it with guardrails, runs it in read only mode on DuckDB, fixes its own SQL when a query fails, and explains the result in plain English.",
    problem: "Business teams often wait for analysts to answer simple questions. Basic text to SQL is also risky. A model can write a query that runs but uses the wrong business definition, for example revenue that includes cancelled orders. It can also write SQL that should never reach a database.",
    solution: "The agent sends only the schema a question needs, along with a business glossary, so metrics are calculated the way the business defines them. Every generated query is treated as untrusted and checked on its parsed syntax tree. If the database returns an error, the agent sends it back to the model and retries a limited number of times.",
    architecture: {
      lanes: [
        { title: "Ask", nodes: [{ label: "Business question" }] },
        {
          title: "Ground",
          nodes: [
            { label: "Schema retrieval", sub: "BM25 or embeddings + FK bridge tables" },
            { label: "Prompt builder", sub: "DDL + descriptions + glossary" },
          ],
        },
        { title: "Generate", nodes: [{ label: "LLM provider", sub: "OpenAI-compatible or offline mock", accent: true }] },
        {
          title: "Verify",
          nodes: [
            { label: "SQL guardrails", sub: "sqlglot AST · allow list · LIMIT", accent: true },
            { label: "DuckDB", sub: "read only · no external access" },
          ],
        },
        { title: "Answer", nodes: [{ label: "Answer + SQL + rows + trace" }] },
      ],
      note: "Guardrail rejections and DuckDB errors go back to the model with its failed SQL and retried up to N times. Every attempt is recorded in the trace.",
    },
    stack: ["Python", "DuckDB", "sqlglot", "FastAPI", "Typer CLI", "Streamlit", "OpenAI-compatible API", "pytest", "Docker", "GitHub Actions"],
    methodology: [
      "Seeded a deterministic retail star schema (500 customers, 80 products, 5,000 orders) so every run is reproducible.",
      "Built a semantic catalog and business glossary in code. Net revenue, AOV and gross margin are defined once and sent with every prompt.",
      "Implemented keyword (BM25 style) and embedding schema retrievers, then a BFS over the foreign key graph to add the bridge tables a join needs.",
      "Wrote guardrails on the parsed syntax tree: single statement, query root only, no DDL/DML anywhere in the tree, table allow list, blocked table functions, LIMIT injection.",
      "Opened DuckDB read only with external access disabled as defense in depth, and covered both with tests that run bad SQL directly.",
      "Built an execution accuracy harness: 18 business questions with handwritten gold SQL in a deliberately different style.",
    ],
    results: [
      { value: "16 / 18", label: "Execution accuracy (88.9%)", note: "Measured with an offline rule based mock provider, so it tests the pipeline, not an LLM." },
      { value: "79", label: "Automated tests", note: "Guardrails, retrieval, retry loop, API, providers, evaluation." },
      { value: "7", label: "Guardrail check families", note: "Parse, single statement, query root, no DDL/DML, allow list, blocked functions, LIMIT." },
    ],
    resultsNote: "I have not measured accuracy with a real LLM yet. The two questions the mock provider got wrong (unusual wording and year over year growth) are documented in the repository.",
    sample: {
      title: "Real output · offline provider",
      code: `$ t2s ask "What is the revenue by product category?"
Tables: orders, order_items, products

Result (5 rows):
category          | net_revenue
Electronics       | 834131.42
Sports & Outdoors | 789228.15
Apparel           | 452663.82
Home & Kitchen    | 421758.71
Beauty            |  83226.04

# LIMIT 200 was injected by the guardrail`,
    },
    learnings: [
      "The most common text to SQL failure in analytics is not a syntax error. It is a valid query with the wrong definition. Sending a glossary with every prompt is the cheapest fix.",
      "Writing \"only write SELECT\" in a prompt is not a real control. Checking the syntax tree and using a read only connection is.",
      "A mock provider that follows the same prompt format lets me test the agent loop in CI without an API key and without flaky results.",
    ],
    openItems: ["Publish evaluation with one or two real models", "Few shot example retrieval", "Column level allow list / PII masking", "Snowflake / BigQuery adapters via sqlglot"],
    related: ["rag-document-qa", "analyst-copilot-concept"],
  },
  {
    slug: "rag-document-qa",
    title: "RAG Document Q&A",
    tagline: "Ask questions about your own PDFs and Markdown files and get answers that show their sources.",
    category: "ai",
    status: "Ongoing experiment",
    statusNote: "Retrieval has been evaluated. I am still working on scoring answer quality.",
    roles: ["ai-engineer", "ai-data-engineer", "data-engineer"],
    expertise: ["ai-genai"],
    repo: "rag-document-qa",
    dataNote: "Portfolio project. I wrote the sample documents and the evaluation questions for the repository. The companies and facts in them are fictional.",
    value: "Knowledge that sits in PDFs and internal documents becomes searchable. Every answer points to the passage it came from, so people can check it themselves.",
    overview: "This is a retrieval augmented generation (RAG) service that I built like a data pipeline. It has clear stages, parts that can be swapped, settings in config and an evaluation I can measure. The demo and the tests run fully without an API key or a model download.",
    problem: "Teams keep a lot of knowledge in PDFs and documents that are hard to search. General chatbots give confident answers but do not show where the answer came from.",
    solution: "Documents are split along sentence and section boundaries and keep their section details. Search combines BM25 keyword search with vector search, and Reciprocal Rank Fusion merges the two lists. An optional cross encoder reranks the top results. The answer must cite its passages, and there is also an extractive mode that needs no API key and cannot make anything up.",
    architecture: {
      lanes: [
        { title: "Ingest", nodes: [{ label: "PDF · Markdown · TXT" }, { label: "Loaders", sub: "page + section metadata" }] },
        { title: "Prepare", nodes: [{ label: "Cleaning", sub: "unicode · hyphenation · unwrap" }, { label: "Chunking", sub: "sentence boundary + overlap" }] },
        { title: "Index", nodes: [{ label: "Embedder", sub: "MiniLM · OpenAI · hash" }, { label: "Vector store + BM25", sub: "FAISS · Chroma · NumPy" }] },
        { title: "Retrieve", nodes: [{ label: "Hybrid search", sub: "dense + BM25" }, { label: "RRF fusion", accent: true }, { label: "Cross-encoder rerank", sub: "optional" }] },
        { title: "Answer", nodes: [{ label: "Generator", sub: "LLM or extractive", accent: true }, { label: "Answer + citations" }] },
      ],
      note: "FastAPI exposes /ingest, /query and /health; a Streamlit UI sits on top.",
    },
    stack: ["Python", "sentence-transformers", "FAISS", "Chroma", "BM25 (from scratch)", "FastAPI", "Streamlit", "pytest", "Docker"],
    methodology: [
      "Chunked along paragraph and sentence boundaries so a fact spanning a boundary lands whole in at least one chunk; Markdown split on headings first so citations read like \"runbook.md, § Backfills\".",
      "Gave every chunk a content hash ID so reingesting the same file is idempotent.",
      "Implemented BM25 with the Lucene IDF (always positive, unlike the common Okapi variant on small corpora) with a regression test.",
      "Fused rankings with RRF rather than a weighted blend, so there is no score normalisation or weight tuning before labelled data exists.",
      "Evaluated hit rate@k and MRR@k on 24 paraphrased questions, matching relevance on content rather than chunk IDs.",
    ],
    results: [
      { value: "1.000 / 0.931", label: "Vector hit@4 / MRR", note: "MiniLM-L6-v2, 24 questions, chunk 800/120." },
      { value: "0.979", label: "MRR with cross-encoder rerank", note: "All three retrieval modes converge on this small corpus." },
      { value: "44", label: "Automated tests", note: "No network or model downloads." },
    ],
    resultsNote: "The test set is very small (24 to 39 chunks), so this is a check that the pipeline works, not a benchmark. I have not scored answer quality yet.",
    learnings: [
      "On reworded questions, vector search alone did better than hybrid search on MRR. Hybrid search helps most with IDs and rare terms.",
      "Search broadly first and rerank only the top results, so the expensive model scores fewer passages.",
      "A tiny hashing embedder passed in for tests keeps the whole test suite offline and fast.",
    ],
    openItems: ["Faithfulness / answer correctness evaluation", "Incremental reindexing and deletion", "Streaming answers", "Auth, rate limiting and tracing"],
    related: ["llm-text-to-sql-agent"],
  },
  {
    slug: "churnguard-ai",
    title: "ChurnGuard AI",
    tagline: "Churn prediction with clear reasons, revenue at risk and an AI assistant that drafts the retention plan.",
    category: "ai",
    status: "Completed",
    featured: true,
    roles: ["ai-engineer", "ai-data-engineer", "senior-data-analyst", "analytics-engineer", "ai-product-manager", "data-engineer"],
    expertise: ["ai-genai", "data-engineering", "business-analytics"],
    repo: "churnguard-ai",
    dataNote: "Every number here comes from synthetic data that the repository generates. It has not been used on real customers.",
    value: "Retention teams get a short weekly list of the accounts with the most revenue at risk, the reasons for each one and a drafted next step. On the synthetic test set, the top 10% of this list covered 49.3% of the monthly revenue that churned.",
    overview: "ChurnGuard gives every active customer a score for how likely they are to cancel in the next 30 days and explains why. It turns that score into expected revenue at risk, and then drafts a retention plan and an outreach email for the team that owns the account.",
    problem: "Subscription revenue is often lost quietly. A card expires, the main contact leaves, or support tickets keep going badly. These signals sit in billing, product and help desk systems, and nobody can read them for thousands of accounts.",
    solution: "I built a feature pipeline that only uses data available at each point in time, a calibrated gradient boosting model with SHAP reasons for each customer, and a business layer that ranks accounts by expected revenue at risk instead of probability. An LLM writes the outreach within guardrails, but it never makes the decision.",
    architecture: {
      lanes: [
        { title: "Sources", nodes: [{ label: "Customers & plans" }, { label: "Invoices & payments" }, { label: "Usage & tickets" }] },
        { title: "Warehouse", nodes: [{ label: "DuckDB raw → staging" }, { label: "Point in time features", sub: "24 features · 5 families" }, { label: "14 DQ checks" }] },
        { title: "Model", nodes: [{ label: "Time based split" }, { label: "LightGBM + Platt", accent: true }, { label: "TreeSHAP drivers" }] },
        { title: "Business", nodes: [{ label: "Revenue at risk", sub: "p × MRR" }, { label: "Segments & plays" }] },
        { title: "Act", nodes: [{ label: "Retention copilot", sub: "LLM or template", accent: true }, { label: "FastAPI · Streamlit" }] },
      ],
    },
    stack: ["Python", "DuckDB", "SQL", "LightGBM", "scikit-learn", "TreeSHAP", "FastAPI", "Streamlit", "OpenAI-compatible API", "pytest", "Docker"],
    methodology: [
      "Simulated a B2B SaaS business: 4,440 customers over 24 months with hidden traits that drive both observed data and churn; injected realistic dirt for the staging layer to fix.",
      "Built monthly snapshot features where every value uses only information that existed before the snapshot (completed weeks only, CSAT only after resolution), and proved it with a mutation tested point in time test.",
      "Trained on older snapshots, calibrated on the next two and tested on the four after; hyperparameters chosen on the calibration window only.",
      "Reported LightGBM side by side with a logistic regression baseline, and said plainly where the baseline is as good.",
      "Guarded the copilot: valid JSON, length limits, no mention of churn scores, discount caps, no contact emails in prompts, deterministic fallback.",
    ],
    results: [
      { value: "49.3%", label: "Churned MRR captured in top decile", note: "Ranking by expected revenue at risk, holdout set." },
      { value: "4.01×", label: "Top decile lift", note: "vs 3.67× for the logistic baseline." },
      { value: "0.721", label: "ROC-AUC", note: "Baseline 0.724. The boosted model wins on PR-AUC and lift, not AUC." },
      { value: "14 / 14", label: "Data quality checks passing" },
    ],
    resultsNote: "These results are from a synthetic test set (10,734 rows, 2.97% churn). Saved revenue can only be measured with a controlled experiment on real customers.",
    learnings: [
      "Rank by expected revenue at risk, not by probability. An 8% risk on a $4,000 account matters more than a 60% risk on a $49 account.",
      "Using only completed weeks of usage closes the most common hidden leak in churn models.",
      "The LLM writes, it does not decide. The system still works without an API key, in CI, or when the provider is down.",
    ],
    openItems: ["Uplift modelling", "Holdout controlled retention experiments", "Rolling recalibration & drift monitoring", "dbt port of the SQL layer"],
    related: ["churnguard-product-concept"],
  },

  /* ───────────────────────────── DATA ENGINEERING ───────────────────────────── */
  {
    slug: "realtime-ecommerce-streaming-pipeline",
    title: "Real-time E-commerce Streaming Pipeline",
    tagline: "Kafka to Spark Structured Streaming to Postgres and a Parquet lake, with results that stay correct after retries.",
    category: "data-engineering",
    status: "Completed",
    featured: true,
    roles: ["data-engineer", "senior-data-engineer", "ai-data-engineer"],
    expertise: ["data-engineering"],
    repo: "realtime-ecommerce-streaming-pipeline",
    dataNote: "Reference project on synthetic clickstream data. The numbers show what the pipeline produces. They are not business figures.",
    value: "Live revenue, product and cart abandonment numbers stay correct even when events arrive late, arrive twice or are broken. So a real time dashboard built on them can be trusted.",
    overview: "This is a streaming pipeline for clickstream and order events. It checks each record and sets aside bad ones, removes duplicates using event_id, handles late data with watermarks, and keeps three live metrics up to date: revenue per minute, top products and cart abandonment.",
    problem: "Real time numbers are only useful if they are correct. Duplicates, late events and broken records quietly spoil dashboards, and a crash in the middle of a batch can count revenue twice.",
    solution: "Bronze and silver layers in the lake, with data quality rules checked in Spark. Duplicates are removed within a watermark, metrics are calculated over time windows, and writes are upserts, so a replayed micro batch can never write twice.",
    architecture: {
      lanes: [
        { title: "Source", nodes: [{ label: "Python producer", sub: "Faker sessions · late / duplicate / malformed injection" }] },
        { title: "Messaging", nodes: [{ label: "Apache Kafka (KRaft)", sub: "6 partitions · key = session_id", accent: true }] },
        {
          title: "Stream processing",
          nodes: [
            { label: "Parse + DQ rules" },
            { label: "Watermark + dedupe", sub: "10 minute watermark" },
            { label: "Windowed aggregations", sub: "tumbling · session windows", accent: true },
          ],
        },
        { title: "Lake", nodes: [{ label: "Bronze events", sub: "all records + dq_errors" }, { label: "Silver events", sub: "valid, deduplicated" }] },
        { title: "Serving", nodes: [{ label: "PostgreSQL gold", sub: "revenue · products · sessions" }, { label: "DQ batch metrics" }] },
      ],
      note: "File sinks are exactly-once via Spark's metadata log; Postgres sinks use idempotent upserts keyed on window or batch.",
    },
    stack: ["Python", "Apache Kafka 3.8 (KRaft)", "PySpark 3.5 Structured Streaming", "RocksDB state store", "PostgreSQL 16", "Parquet", "Docker Compose", "pytest", "GitHub Actions"],
    methodology: [
      "Defined an event contract keyed by session_id so each session stays ordered within a partition.",
      "Simulated a funnel (view → cart → checkout → purchase) with drop off and deliberate fault injection.",
      "Ran six streaming queries with explicit output modes and delivery guarantees, documented in a table.",
      "Implemented DQ rules in both Spark and pure Python, with quarantine and per batch metrics.",
      "Wrote an end to end streaming test and a local demo that reuses the production wiring without Kafka.",
    ],
    results: [
      { value: "119 / 24,672", label: "Bad records caught and quarantined", note: "Five DQ rules across 15 micro batches (30 simulated minutes)." },
      { value: "6", label: "Streaming queries with stated delivery guarantees", note: "Exactly-once file sinks; idempotent upserts for Postgres." },
      { value: "55.45%", label: "Cart abandonment computed", note: "2,500 sessions closed by the watermark." },
    ],
    resultsNote: "From one local `make demo` run (seed 42) on synthetic data.",
    sample: {
      title: "Real output · make demo",
      code: `cart abandonment (sessions closed by the watermark)
sessions_closed=2500  with_cart=1028  purchased=473
abandoned=570  abandonment_rate=0.5545

data quality (15 micro batches)
total_records=24672  invalid_records=119
errors_by_rule: invalid_event_time=23 invalid_event_type=19
  malformed_json=23 missing_user_id=28 negative_price=26`,
    },
    learnings: [
      "foreachBatch can deliver a batch more than once. Upserts that give the same result on a repeat are what keep the output correct.",
      "A watermark is a business decision as much as a technical one, because it decides when a session counts as closed.",
      "A local test setup without Kafka that reuses the real query code keeps the tests honest.",
    ],
    related: ["modern-data-stack-airflow-dbt"],
  },
  {
    slug: "modern-data-stack-airflow-dbt",
    title: "Modern Data Stack: Airflow + dbt",
    tagline: "A batch ELT pipeline over about 3 million real NYC taxi trips a month that can be rerun safely and is tested at every layer.",
    category: "data-engineering",
    status: "Completed",
    roles: ["data-engineer", "senior-data-engineer", "analytics-engineer", "bi-engineer"],
    expertise: ["data-engineering", "analytics-engineering"],
    repo: "modern-data-stack-airflow-dbt",
    dataNote: "Runs on the public NYC TLC yellow taxi trip records, which is real public data. These are local runs, not a benchmark.",
    value: "Every raw row is accounted for. It is either loaded or rejected with a reason, and any month can be reloaded without changing the others. This is what lets people trust the numbers built on top.",
    overview: "This is a batch ELT pipeline over the public NYC TLC trip records. Each month is downloaded, loaded as raw data into DuckDB, modelled with dbt into a star schema, tested, and summarised in a data quality report. Airflow runs one month per DAG run, and the same code also runs from the command line and in CI.",
    problem: "Public monthly data arrives late, its columns change over the years, and it has refunds and bad records. A pipeline that quietly drops rows or loads data twice on a retry makes every number after it hard to trust.",
    solution: "Each month is one partition and one DAG run from start to finish. The pipeline overwrites a whole partition instead of merging, maps changed column names at load time, flags bad rows instead of dropping them, and produces a data quality report that accounts for every row.",
    architecture: {
      lanes: [
        { title: "Source", nodes: [{ label: "NYC TLC parquet", sub: "monthly, public CDN" }, { label: "Zone lookup", sub: "dbt seed" }] },
        { title: "Airflow DAG", nodes: [{ label: "wait_for_source", sub: "sensor · reschedule" }, { label: "extract", sub: "atomic download" }, { label: "load_raw", sub: "partition overwrite", accent: true }] },
        { title: "dbt", nodes: [{ label: "seed → run → test", sub: "--vars month", accent: true }] },
        { title: "DuckDB warehouse", nodes: [{ label: "raw → staging" }, { label: "intermediate", sub: "DQ flags · rejection_reason" }, { label: "marts", sub: "fct_trips · dims · daily revenue" }] },
        { title: "Quality", nodes: [{ label: "DQ report", sub: "markdown + JSON" }] },
      ],
    },
    stack: ["Apache Airflow 2.10", "dbt-core", "dbt-duckdb", "DuckDB", "Python", "Docker Compose", "PostgreSQL (Airflow metadata)", "pytest", "GitHub Actions"],
    methodology: [
      "Made source_month the partition key everywhere: landing file, raw delete/insert, dbt var and incremental unique_key.",
      "Used delete+insert incremental strategy so a corrected republish replaces a month entirely.",
      "Mapped drifting source columns without regard to case onto a fixed raw contract.",
      "Recorded the first rule each rejected row failed: duplicate, outside file month, invalid duration, negative amount, missing zone.",
      "Layered tests: generic dbt tests, custom generic and singular tests, and a pipeline DQ report that fails the task on a failed check.",
      "CI runs the full dbt project on a committed 5,018 row sample, then reruns the month to prove row counts don't change.",
    ],
    results: [
      { value: "2,964,624", label: "Raw rows reconciled · Jan 2024", note: "2,926,968 in fct_trips + 37,656 rejected (1.27%)." },
      { value: "3,007,526", label: "Raw rows reconciled · Feb 2024", note: "2,966,758 + 40,768 rejected (1.36%)." },
      { value: "64 / 64", label: "dbt tests passing", note: "Both months." },
    ],
    resultsNote: "Running January again gave exactly the same row counts. Loading February added new rows without touching January.",
    sample: {
      title: "Real output · DQ report 2024-01",
      code: `| Check                        | Result | Detail                                     |
|------------------------------|--------|--------------------------------------------|
| row_reconciliation           | pass   | raw 2964624 = fct 2926968 + rejected 37656 |
| reject_rate_within_threshold | pass   | reject rate 1.27% (threshold 10%)          |
| dbt_tests_passed             | pass   | 0 failing/erroring dbt tests               |`,
    },
    learnings: [
      "Flag bad rows, do not drop them. When validation in SQL records a rejection reason, every row can be accounted for.",
      "Turning off catchup and running backfills on purpose means old data never loads by surprise.",
      "Using the same code for Airflow, the command line and CI removes a whole group of bugs that only happen inside the DAG.",
    ],
    openItems: ["Snowflake / BigQuery dbt target", "Object storage + Iceberg", "Source freshness alerting", "BI layer on the revenue mart"],
    related: ["sql-data-warehouse", "realtime-ecommerce-streaming-pipeline"],
  },
  {
    slug: "sql-data-warehouse",
    title: "SQL Data Warehouse (Medallion)",
    tagline: "A SQL Server warehouse that takes ERP and CRM data through bronze, silver and gold layers into a star schema.",
    category: "data-engineering",
    status: "Completed",
    roles: ["data-engineer", "senior-data-engineer", "bi-engineer", "analytics-engineer"],
    expertise: ["data-engineering", "analytics-engineering", "bi-analytics"],
    repo: "SQL-Data-Warehouse-Project",
    dataNote: "Portfolio project on sample ERP and CRM CSV extracts.",
    value: "Sales data from two systems ends up in one documented model, so reports use a single version of the truth instead of separate extracts.",
    overview: "This is a data warehouse in SQL Server. It brings sales data from two source systems, an ERP and a CRM, into one star schema that is ready for analysis, using the medallion approach.",
    problem: "Sales data was split between an ERP and a CRM, and both had quality problems. Reports could not be reliable until the data was combined into one model.",
    solution: "Bronze stores the raw extracts as they are. Silver cleans and standardises the data. Gold holds business ready fact and dimension tables. Quality checks run on silver and gold, and a data catalogue explains the gold model.",
    architecture: {
      lanes: [
        { title: "Sources", nodes: [{ label: "CRM CSVs", sub: "customers · products · sales" }, { label: "ERP CSVs", sub: "customers · locations · categories" }] },
        { title: "Bronze", nodes: [{ label: "Raw tables", sub: "bulk load procedure" }] },
        { title: "Silver", nodes: [{ label: "Cleansed & standardised", sub: "load procedure", accent: true }] },
        { title: "Gold", nodes: [{ label: "Star schema", sub: "facts + dimensions (views)", accent: true }] },
        { title: "Consume", nodes: [{ label: "SQL analytics & reporting" }] },
      ],
      note: "Quality checks run on the silver and gold layers; the gold model is documented in a data catalog.",
    },
    stack: ["SQL Server", "T-SQL", "Stored procedures", "Medallion architecture", "Dimensional modelling"],
    methodology: [
      "Designed bronze, silver and gold layers with DDL scripts per layer.",
      "Loaded bronze from six CSV extracts with a stored procedure; transformed into silver with a second procedure.",
      "Modelled gold as fact and dimension objects for analytical queries.",
      "Wrote quality check scripts for silver and gold and a data catalog for stakeholders.",
    ],
    results: [],
    learnings: [
      "Combining two systems is mostly a data quality problem, so I clean and standardise early, in silver.",
      "Documenting the gold model is what makes a warehouse easy for analysts to use.",
    ],
    related: ["sql-data-analytics", "modern-data-stack-airflow-dbt"],
  },

  /* ───────────────────────────── ANALYTICS ───────────────────────────── */
  {
    slug: "salescomp360",
    title: "SalesComp360",
    tagline: "Sales incentive compensation and sales performance analytics for a life sciences company.",
    category: "analytics",
    status: "Completed",
    featured: true,
    roles: ["senior-data-analyst", "data-analyst", "business-analyst", "analytics-engineer", "bi-engineer", "senior-data-engineer"],
    expertise: ["business-analytics", "data-engineering", "ai-genai", "bi-analytics", "analytics-engineering"],
    repo: "sales-incentive-compensation-analytics",
    image: { src: "/images/projects/salescomp360-statement.webp", alt: "SalesComp360 rep incentive statement generated by the comp engine", width: 1200, height: 720 },
    dataNote: "Everything here is fictional. \"Veridia Diagnostics\" does not exist, and all the data comes from a synthetic generator.",
    value: "Finance and sales leaders can see whether the plan rewards performance, what it costs and how much they will owe at year end. Reps get statements that explain every line.",
    overview: "This is an incentive compensation platform for a diagnostics company that sells across the Americas. Raw ERP, CRM and HR extracts go through a DuckDB medallion pipeline. Every sale is credited to the right people, payouts are calculated from versioned plan definitions, and the results feed analytics, SOX style controls, rep statements and an AI assistant for comp analysts.",
    problem: "Sales compensation is one of the biggest costs a sales organisation can control, and it is easy to get wrong. Every quarter the same questions come up. Did we pay the right people the right amount? Is the plan working? Were quotas fair? How much will we owe at year end?",
    solution: "Crediting is done in SQL using effective dates, and payout calculations are done in tested Python. Every payout line can be audited. On top of this I built analytics for cost of sales, pay for performance and quota fairness, a year end liability forecast that I back tested, what if plan modelling, and an AI assistant that cannot make up numbers.",
    architecture: {
      lanes: [
        { title: "Sources", nodes: [{ label: "ERP", sub: "invoices · credit memos · FX" }, { label: "CRM / SPM", sub: "territories · splits · quotas" }, { label: "HR", sub: "reps · hierarchy · events" }] },
        { title: "Medallion (DuckDB)", nodes: [{ label: "Bronze → Silver" }, { label: "Gold credit ledger", sub: "59,795 credit rows", accent: true }, { label: "DQ gate", sub: "25 checks" }] },
        { title: "Comp engine", nodes: [{ label: "Plan book (YAML)" }, { label: "Curves · true ups · draws · SPIFFs", accent: true }] },
        { title: "Insight", nodes: [{ label: "Analytics", sub: "CoS · P4P · fairness · forecast" }, { label: "10 SOX style controls" }] },
        { title: "Deliver", nodes: [{ label: "Copilot", sub: "numeric grounding guardrail" }, { label: "FastAPI · Streamlit · statements" }] },
      ],
    },
    stack: ["Python", "DuckDB", "SQL", "YAML plan book", "FastAPI", "Streamlit", "OpenAI-compatible API", "pytest", "Docker", "GitHub Actions"],
    methodology: [
      "Credited every invoice line as of its crediting date: clawback window, account alignment (with a midyear realignment), 70/30 split credit, territory to rep with vacancies to house, overlay and manager rollups.",
      "Proved the ledger reconciles to net invoiced revenue in the DQ gate.",
      "Calculated attainment year to date at fixed plan FX (constant currency) and paid in local currency.",
      "Stamped every payout line with run id, plan version, inputs snapshot and a readable explanation.",
      "Back tested the year end liability forecast from the Q3 close and modelled plan changes by rerunning the full engine.",
    ],
    results: [
      { value: "2.52%", label: "Incentive cost of sales", note: "$2.68M payout on $106.4M net revenue." },
      { value: "0.969", label: "Pay for performance (Spearman)", note: "Attainment vs payout % of target." },
      { value: "−0.61", label: "Quota fairness signal", note: "Harder quota to potential → lower attainment." },
      { value: "−1.6%", label: "Year end liability forecast error", note: "Forecast at Q3 close vs actual." },
    ],
    resultsNote: "Synthetic FY2026 run (seed 42), taken directly from artifacts/metrics.json. The project has 85 automated tests.",
    screenshots: [
      {
        src: "/images/projects/salescomp360-statement.webp",
        alt: "Incentive compensation statement for a fictional account executive",
        caption: "A rep statement generated by the engine, with every line with its calculation and line id (fictional data).",
        width: 1200,
        height: 720,
      },
    ],
    learnings: [
      "Crediting means joining sets of data over effective dates, which SQL does well. Payout maths depends on earlier periods and is clearer as small Python functions.",
      "Settling on a year to date basis makes true ups, returns and late credits correct themselves without special cases.",
      "A comp explanation with a wrong number is worse than no explanation, so every number the LLM writes must match the facts.",
    ],
    related: ["salescomp360-product-concept"],
  },
  {
    slug: "strategic-portfolio-superstore",
    title: "Strategic Business Portfolio Analysis",
    tagline: "A BCG growth share matrix on the Superstore data that shows which manufacturers are stars, cash cows, question marks or dogs.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "senior-data-analyst", "bi-engineer", "business-analyst"],
    expertise: ["bi-analytics", "business-analytics"],
    tableau: { workbook: "StrategicBusinessPortfolioAnalysis-Superstore", sheet: "BCGMATRIX" },
    image: { src: "/images/tableau/strategic-portfolio-superstore.webp", alt: "BCG growth share matrix dashboard in Tableau", width: 999, height: 826 },
    dataNote: "Tableau Public dashboard built on the Superstore sample dataset.",
    value: "Category and vendor managers can quickly see where to invest, where to maintain and where to step back across manufacturers.",
    overview: "A strategy dashboard that places manufacturers on a BCG growth share matrix for both orders and sales. A control lets you choose the years to compare, and a ranked view shows the top 20 manufacturers.",
    problem: "Category and vendor managers need to know where to invest, maintain or pull back. Knowing who sold the most last year is not enough.",
    solution: "Each manufacturer is placed in one of the four BCG quadrants by market share and growth rate, for orders and for sales side by side, so the portfolio decision is easy to see.",
    stack: ["Tableau", "Calculated fields", "Parameters"],
    methodology: [
      "Computed market share and growth rate per manufacturer over a selectable comparison window.",
      "Mapped manufacturers into four quadrants for orders and for sales.",
      "Paired the matrix with a top 20 manufacturer ranking by orders and sales.",
    ],
    results: [],
    learnings: [
      "A strategy framework becomes useful when the comparison period is a control the user can change, not a fixed value.",
    ],
  },
  {
    slug: "ecommerce-sales-dashboard",
    title: "E-commerce Sales Dashboard",
    tagline: "A year to date view for leaders: sales, profit and orders against last year, by market, category and segment.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "bi-engineer", "business-analyst", "senior-data-analyst"],
    expertise: ["bi-analytics", "business-analytics"],
    tableau: { workbook: "EcommerceSalesDashboard-RamakrishnaChepuri", sheet: "Dashboard1" },
    image: { src: "/images/tableau/ecommerce-sales.webp", alt: "E-commerce sales dashboard in Tableau", width: 1599, height: 876 },
    dataNote: "Tableau Public portfolio dashboard.",
    value: "Leaders can see on one screen whether they are ahead of last year, in which markets and categories, and where new customers are coming from.",
    overview: "A year to date dashboard with KPI cards for sales, profit and order quantity against the previous year, market share by sales, category performance against last year and a monthly ranking of customer acquisition by market.",
    problem: "Leaders need one screen that tells them whether they are ahead of last year, where and why, without digging through reports.",
    solution: "KPI cards show the change against last year with small trend lines. A category view shows the variance, and a ranking chart shows customer acquisition by market. Everything can be filtered by market and customer segment.",
    stack: ["Tableau", "Table calculations", "KPI design"],
    methodology: [
      "Built YTD and prior YTD measures with variance indicators.",
      "Designed KPI cards with trend sparklines for sales, profit and quantity.",
      "Added a market share donut, category variance bars and a customer acquisition rank chart.",
    ],
    results: [],
    learnings: [
      "Leaders look at the change before the total, so I put the comparison first.",
    ],
  },
  {
    slug: "hr-analytics-dashboard",
    title: "HR Analytics Dashboard",
    tagline: "Employee attrition by department, age, education, job role and gender on one interactive screen.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "bi-engineer", "business-analyst"],
    expertise: ["bi-analytics", "business-analytics"],
    tableau: { workbook: "Book1_17141825808670", sheet: "HRANALYTICS" },
    image: { src: "/images/tableau/hr-analytics.webp", alt: "HR analytics attrition dashboard in Tableau", width: 1579, height: 926 },
    dataNote: "Tableau Public portfolio dashboard.",
    value: "HR teams can see where attrition is highest by department, age, education and role before they plan retention programmes.",
    overview: "A people analytics dashboard with headline KPIs (employee count, attrition count and rate, active employees and average age). It breaks attrition down by department, age group, education field, job satisfaction by role and gender.",
    problem: "HR teams need to know where attrition is concentrated before they can plan retention programmes.",
    solution: "A row of KPIs at the top, with detailed views by department, age band, education field and role below. The dashboard can be filtered by education.",
    stack: ["Tableau", "Bins & parameters", "Dashboard design"],
    methodology: [
      "Defined attrition KPIs and an adjustable age bin size.",
      "Built department, education field and gender by age attrition views.",
      "Added a job satisfaction matrix by job role.",
    ],
    results: [],
    learnings: [
      "An attrition rate without the base number can mislead, so I show counts and rates together.",
    ],
  },
  {
    slug: "covid-19-india-dashboard",
    title: "COVID-19 in India",
    tagline: "Healthcare analytics on cases, deaths, testing and vaccination in India by state, age and gender.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "bi-engineer", "business-analyst"],
    expertise: ["bi-analytics"],
    tableau: { workbook: "Covid-19inIndiaDashboardAnalysis_17142593161950", sheet: "Dashboard1" },
    image: { src: "/images/tableau/covid-19-india.webp", alt: "COVID-19 in India dashboard in Tableau", width: 1799, height: 1026 },
    dataNote: "Tableau Public dashboard on public COVID-19 data for India.",
    value: "One view links outcomes, testing capacity and vaccination progress by state, so case numbers can be read in context.",
    overview: "A public health dashboard with a state map of deaths, cases over time (confirmed, cured and deaths), age and gender splits, ICMR testing labs and testing by state, first and second doses, and doses by vaccine.",
    problem: "There was a lot of pandemic data, but it was scattered. Decision makers needed one view of outcomes, testing and vaccination.",
    solution: "One dashboard that connects geography, demographics, testing capacity and vaccination progress, and can be filtered by state.",
    stack: ["Tableau", "Maps", "Time series"],
    methodology: [
      "Combined case, testing and vaccination tables at state level.",
      "Built a choropleth of deaths and a cumulative time series of cases.",
      "Added demographic donuts and vaccination progress bars.",
    ],
    results: [],
    learnings: [
      "Healthcare dashboards need context next to the counts. Testing capacity changes what the case numbers mean.",
    ],
  },
  {
    slug: "sql-data-analytics",
    title: "SQL Data Analytics",
    tagline: "Exploration, segmentation and reporting in SQL, from understanding the database to customer and product reports.",
    category: "analytics",
    status: "Completed",
    roles: ["data-analyst", "senior-data-analyst", "business-analyst", "bi-engineer"],
    expertise: ["bi-analytics", "business-analytics"],
    repo: "sql-data-analytics-project",
    dataNote: "Portfolio project on a SQL Server gold layer star schema (dim_customers, dim_products, fact_sales) with sample data.",
    value: "Analysis becomes a repeatable method that others can review, and it ends in customer and product reports that can be reused instead of one off queries.",
    overview: "A set of SQL scripts for exploration, analysis and reporting. It covers the database and dimensions, measures, ranking, change over time, running totals and performance, segmentation, share of total, and final customer and product reports.",
    problem: "Analysis that lives in one off queries is hard to review, repeat or trust.",
    solution: "A numbered sequence of analysis scripts that anyone can rerun, ending in customer and product report views that can be reused.",
    architecture: {
      lanes: [
        { title: "Warehouse", nodes: [{ label: "Gold star schema" }] },
        { title: "Explore", nodes: [{ label: "Database & dimensions" }, { label: "Measures & magnitude" }] },
        { title: "Analyse", nodes: [{ label: "Ranking · change over time" }, { label: "Cumulative · performance", accent: true }, { label: "Segmentation · share of total" }] },
        { title: "Report", nodes: [{ label: "Customer report" }, { label: "Product report" }] },
      ],
    },
    stack: ["SQL Server", "T-SQL", "Window functions", "Date functions", "CTEs"],
    methodology: [
      "Explored schema, dimensions and measures before analysing.",
      "Used window functions for running totals, moving averages and year over year performance.",
      "Segmented customers and products and computed share of total contributions.",
      "Packaged results into customer and product report scripts.",
    ],
    results: [],
    learnings: [
      "Numbering the analysis steps turns a pile of queries into a method that others can review.",
    ],
    related: ["sql-data-warehouse"],
  },

  /* ───────────────────────────── PRODUCT (CONCEPTS) ───────────────────────────── */
  {
    slug: "churnguard-product-concept",
    title: "ChurnGuard as a Product",
    tagline: "Concept case study: turning a churn model into a product that customer success teams actually use.",
    category: "product",
    status: "Proposed concept",
    roles: ["ai-product-manager", "business-analyst", "senior-data-analyst"],
    expertise: ["ai-genai", "business-analytics"],
    dataNote: "A concept case study I wrote around my ChurnGuard AI prototype. It is not a shipped product, and I did not do it in a product manager role.",
    value: "It shows how a churn model could become a weekly routine that a customer success team adopts. The goal is saved revenue, measured against a holdout group.",
    overview: "If ChurnGuard AI were a product, what would a customer success team need to trust it and use it every week? This concept covers the problem, the users, the requirements, the roadmap and the metrics that would show its value.",
    problem: "Most churn models are forgotten after the demo. They give scores without reasons and lists without owners, and there is no way to show that retention actually improved.",
    solution: "Build the product around a weekly call list with reasons and a drafted plan for each account. Keep people in control of every action. Make saved revenue, measured with holdout experiments, the main goal instead of model accuracy.",
    architecture: {
      lanes: [
        { title: "Signals", nodes: [{ label: "Billing · usage · support" }] },
        { title: "Score", nodes: [{ label: "Calibrated risk + drivers" }] },
        { title: "Prioritise", nodes: [{ label: "Revenue at risk", accent: true }] },
        { title: "Act", nodes: [{ label: "Play + drafted email", sub: "human review" }] },
        { title: "Learn", nodes: [{ label: "Holdout experiment", sub: "saved MRR", accent: true }] },
      ],
    },
    stack: ["PRD", "Personas", "Opportunity sizing", "Roadmap", "Success metrics", "Experiment design"],
    methodology: [
      "Problem discovery: mapped where churn signals live and who owns each response.",
      "Defined personas and jobs to be done for CSMs, RevOps and leadership.",
      "Wrote prioritised requirements (MoSCoW) and a Now / Next / Later roadmap.",
      "Chose a north star metric that measures business outcome, with input and guardrail metrics.",
    ],
    results: [],
    concept: {
      personas: [
        { name: "Customer Success Manager", need: "Know which accounts to call this week and what to say.", pain: "Signals scattered across billing, product and help desk." },
        { name: "RevOps / Billing lead", need: "Catch involuntary churn, such as failed payments and unpaid invoices, early.", pain: "Finds out at cancellation." },
        { name: "VP Customer Success", need: "See MRR at risk by segment and prove the team's impact.", pain: "Can't separate saved revenue from accounts that would have stayed anyway." },
      ],
      requirements: [
        { priority: "Must", text: "Weekly ranked list by expected revenue at risk, with plain English reasons per account." },
        { priority: "Must", text: "One recommended play per account, chosen only from drivers the team can change." },
        { priority: "Must", text: "Drafted outreach is reviewed before sending. Nothing is sent automatically." },
        { priority: "Should", text: "CRM write back of tasks with an approval workflow." },
        { priority: "Should", text: "Holdout group built into every campaign to measure saved MRR." },
        { priority: "Could", text: "What if scoring: 'if we fix the support issue, how does risk change?'" },
      ],
      roadmap: [
        { phase: "Now", items: ["Call list + reasons + drafted play (prototype exists)", "Pilot with one CS pod"] },
        { phase: "Next", items: ["CRM integration", "Holdout controlled campaigns", "Rolling recalibration"] },
        { phase: "Later", items: ["Uplift targeting", "Time to churn for renewal planning"] },
      ],
      metrics: [
        { name: "Saved MRR (incremental)", definition: "Retained MRR in treated vs holdout accounts, per month.", type: "North star" },
        { name: "Weekly active CSMs", definition: "Share of CSMs who act on at least one recommended account a week.", type: "Input" },
        { name: "Play completion rate", definition: "Recommended plays marked done within 7 days.", type: "Input" },
        { name: "Calibration gap", definition: "Predicted vs observed churn rate per decile.", type: "Guardrail" },
        { name: "Unsent draft edits", definition: "Share of drafts heavily rewritten, a proxy for copilot quality.", type: "Guardrail" },
      ],
      risks: ["Teams distrust scores without reasons", "Outreach to healthy accounts creates noise", "Model drift after pricing changes"],
    },
    learnings: [
      "The product is the weekly routine, not the model.",
      "Measuring value needs a holdout group from the first day. It cannot be added later.",
    ],
    related: ["churnguard-ai"],
  },
  {
    slug: "salescomp360-product-concept",
    title: "SalesComp360 as a Product",
    tagline: "Concept case study: a sales compensation product that reps, managers and finance can all trust.",
    category: "product",
    status: "Proposed concept",
    roles: ["ai-product-manager", "business-analyst", "senior-data-analyst"],
    expertise: ["business-analytics"],
    dataNote: "A concept case study I wrote around my SalesComp360 prototype. It is not a shipped product, and I did not do it in a product manager role.",
    value: "It shows how incentive compensation could earn the trust of reps, managers and finance together. The goals are fewer disputes and a faster close.",
    overview: "Incentive compensation has three groups of users with different needs. Reps want to understand their pay, managers want plans that motivate, and finance wants accurate costs that can be audited. This concept shapes SalesComp360 into a product that serves all three.",
    problem: "Comp disputes, private spreadsheets and surprises at year end happen because reps cannot see how pay is calculated and finance finds it hard to audit.",
    solution: "Make every payout easy to explain with line level explanations and an assistant. Let teams test a plan before launch with what if modelling. Make the close easy to audit with controls and reconciliation.",
    architecture: {
      lanes: [
        { title: "Design", nodes: [{ label: "Plan what if", sub: "cost before launch" }] },
        { title: "Calculate", nodes: [{ label: "Credit → payout", accent: true }] },
        { title: "Explain", nodes: [{ label: "Statements + copilot" }] },
        { title: "Control", nodes: [{ label: "Controls + disputes" }] },
        { title: "Forecast", nodes: [{ label: "Liability forecast", accent: true }] },
      ],
    },
    stack: ["PRD", "Personas", "Stakeholder mapping", "Roadmap", "Success metrics"],
    methodology: [
      "Mapped the three customer groups and the questions each asks every quarter.",
      "Prioritised requirements around trust: explainability, auditability, predictability.",
      "Defined success metrics for each group plus guardrails for accuracy.",
    ],
    results: [],
    concept: {
      personas: [
        { name: "Account Executive", need: "Understand exactly why I was paid this and what I need for the next tier.", pain: "Opaque statements; waits days for answers." },
        { name: "Sales Comp Analyst", need: "Close the quarter accurately and answer disputes fast.", pain: "Spreadsheets and manual reconciliations." },
        { name: "Finance Controller", need: "Accurate accruals and audit ready evidence.", pain: "Year end liability surprises." },
      ],
      requirements: [
        { priority: "Must", text: "Every payout line carries its inputs, plan version and a readable explanation." },
        { priority: "Must", text: "Crediting reconciles to net invoiced revenue before any payout is calculated." },
        { priority: "Must", text: "Copilot answers only with numbers present in the rep's statement." },
        { priority: "Should", text: "What if plan modelling with cost of sales impact by role." },
        { priority: "Should", text: "Dispute workflow with segregation of duties." },
        { priority: "Could", text: "Manager views with row level security." },
      ],
      roadmap: [
        { phase: "Now", items: ["Statements, controls and copilot (prototype exists)"] },
        { phase: "Next", items: ["Monthly periods", "Manager self service views", "Warehouse backed disputes"] },
        { phase: "Later", items: ["Plan design assistant", "Multi year clawbacks"] },
      ],
      metrics: [
        { name: "Disputes per 100 reps per quarter", definition: "Lower is better; measures explainability.", type: "North star" },
        { name: "Time to close", definition: "Days from period end to approved payouts.", type: "Input" },
        { name: "Copilot self serve rate", definition: "Rep questions answered without an analyst.", type: "Input" },
        { name: "Forecast error at Q3", definition: "Projected vs actual annual payout.", type: "Guardrail" },
        { name: "Control exceptions", definition: "Open exceptions at close.", type: "Guardrail" },
      ],
      risks: ["A single wrong number destroys rep trust", "Plan changes midyear", "Data access sensitivity across managers"],
    },
    learnings: [
      "In compensation, trust is the product. Clear explanations matter more than extra features.",
    ],
    related: ["salescomp360"],
  },
  {
    slug: "analyst-copilot-concept",
    title: "Analyst Copilot",
    tagline: "Concept case study: a governed analytics assistant that business teams can use on their own.",
    category: "product",
    status: "Proposed concept",
    roles: ["ai-product-manager", "ai-engineer", "business-analyst"],
    expertise: ["ai-genai", "business-analytics"],
    dataNote: "An AI product concept built on my Text-to-SQL and RAG prototypes. It is not a shipped product, and I did not do it in a product manager role.",
    value: "It describes an assistant that cuts down repeat requests to analysts while keeping one definition for every metric.",
    overview: "Business users ask the same data questions every week and wait for analysts to answer. This concept describes an assistant that answers these questions from the warehouse and the team's documentation, and knows when to pass a question to a person.",
    problem: "Self service BI still expects people to know where the data is and how each metric is defined. General AI chat tools answer confidently even when they use the wrong definition.",
    solution: "Combine the Text-to-SQL agent (approved metrics, guardrails, read only queries) with RAG over the metric documentation. Show the SQL and the sources with every answer, and send unclear or high stakes questions to an analyst.",
    architecture: {
      lanes: [
        { title: "Ask", nodes: [{ label: "Question in Slack / web" }] },
        { title: "Understand", nodes: [{ label: "Intent + clarifying question" }] },
        { title: "Answer", nodes: [{ label: "Text-to-SQL", sub: "governed metrics", accent: true }, { label: "RAG", sub: "metric docs" }] },
        { title: "Trust", nodes: [{ label: "Show SQL + sources" }] },
        { title: "Escalate", nodes: [{ label: "Hand off to analyst", accent: true }] },
      ],
    },
    stack: ["AI product strategy", "PRD", "Personas", "Evaluation design", "Success metrics"],
    methodology: [
      "Problem discovery around the analyst request queue.",
      "Defined trust requirements: transparency, governed definitions, refusal over guessing.",
      "Designed an evaluation plan before any launch: execution accuracy on a gold question set.",
    ],
    results: [],
    concept: {
      personas: [
        { name: "Business manager", need: "Quick, correct answers to recurring questions.", pain: "Waits days in the analyst queue." },
        { name: "Data analyst", need: "Spend time on deep work, not repeat requests.", pain: "Repeat questions and metric disputes." },
        { name: "Data governance lead", need: "One definition of every metric, enforced.", pain: "Shadow definitions in spreadsheets." },
      ],
      requirements: [
        { priority: "Must", text: "Read only, allow listed access; every query validated before it runs." },
        { priority: "Must", text: "Every answer shows its SQL, row count and the metric definition used." },
        { priority: "Must", text: "Ask a clarifying question or refuse rather than guess." },
        { priority: "Should", text: "Column level masking for PII." },
        { priority: "Should", text: "Analyst review queue for low confidence answers." },
        { priority: "Could", text: "Scheduled answers ('send me this every Monday')." },
      ],
      roadmap: [
        { phase: "Now", items: ["Guarded Text-to-SQL and RAG prototypes (exist)", "Gold question set from the analyst queue"] },
        { phase: "Next", items: ["Real LLM evaluation", "Slack interface", "Clarifying questions"] },
        { phase: "Later", items: ["Warehouse adapters (Snowflake, BigQuery)", "Usage based metric catalog improvements"] },
      ],
      metrics: [
        { name: "Correct self served answers / week", definition: "Answers accepted without analyst correction.", type: "North star" },
        { name: "Execution accuracy", definition: "Matches gold SQL results on the evaluation set.", type: "Input" },
        { name: "Escalation rate", definition: "Share of questions routed to an analyst.", type: "Input" },
        { name: "Wrong answer reports", definition: "User flagged incorrect answers.", type: "Guardrail" },
      ],
      risks: ["Over trust in fluent wrong answers", "Metric definitions drift from the catalog", "Cost and latency at scale"],
    },
    learnings: [
      "For AI products, the evaluation set works as the specification.",
    ],
    related: ["llm-text-to-sql-agent", "rag-document-qa"],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = () => projects.filter((p) => p.featured);
export const projectsByCategory = (c: CategoryId) => projects.filter((p) => p.category === c);

/** Projects in one filter category (All Projects returns every project). Every list, filter and count uses this. */
export const projectsInCategory = (slug: CategorySlug): Project[] => {
  const list = slug === ALL_CATEGORY ? projects : projects.filter((p) => p.expertise.includes(slug));
  // a project is listed at most once per category, even if a tag or an entry is repeated by mistake
  const seen = new Set<string>();
  return list.filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)));
};

/** Number of projects in each filter category, All Projects included. */
export const categoryCounts = (): Record<CategorySlug, number> =>
  Object.fromEntries(categoryOptions.map((c) => [c.id, projectsInCategory(c.id).length])) as Record<CategorySlug, number>;

/** The category a case study links back to: its first tag. */
export const primaryCategory = (p: Project): ExpertiseId => p.expertise[0];
