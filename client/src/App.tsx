import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   TYPES
═══════════════════════════════════════════════════════════════════════════ */

type RouteKey =
  | "/"
  | "/projects"
  | "/project1"
  | "/project2"
  | "/project3";

type TechItem    = { name: string; icon: string; desc: string };
type ArchStep    = { label: string; icon: string };
type Challenge   = { title: string; problem: string; solution: string };
type Result      = { value: string; label: string };
type GalleryItem = { label: string; desc: string; img?: string };
type SolutionStep = { step: string; title: string; desc: string };

type ProjectDetail = {
  route: RouteKey;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  heroSubtitle: string;
  heroTags: string[];
  githubUrl: string;
  liveUrl: string;

  /* card data */
  cardEyebrow: string;
  cardSummary: string;
  cardTags: string[];

  /* sections */
  idea: string;
  myRole: string;
  overview: string;
  problemHeading: string;
  problemBody: string;
  problemPills: string[];
  solutionHeading: string;
  solutionSteps: SolutionStep[];
  techStack: TechItem[];
  archSteps: ArchStep[];
  features: string[];
  challenges: Challenge[];
  results: Result[];
  gallery: GalleryItem[];
  technicalHighlights: string[];
  learned: string[];
  lessonsLearned: string;
  nextSteps: string[];
};

/* ═══════════════════════════════════════════════════════════════════════════
   PROJECT DATA
═══════════════════════════════════════════════════════════════════════════ */

const PROJECT_DATA = ([
  /* ── PROJECT 3: Medical Knowledge RAG Chatbot ─────────────────────────── */
  {
    route: "/project3",
    eyebrow: "Case Study · Medical Knowledge RAG Chatbot",
    titleLine1: "Medical Knowledge",
    titleLine2: "RAG Chatbot",
    heroSubtitle:
      "A full-stack medical reference chatbot that uses Sentence Transformers embeddings and Pinecone semantic search to ground generated answers in retrieved knowledge.",
    heroTags: ["React", "Node.js", "Express", "Sentence Transformers", "Pinecone", "RAG", "Google OAuth 2.0"],
    githubUrl: "https://github.com/imsachin001/MedicalAssistant",
    liveUrl: "https://doctalkai.vercel.app/",

    cardEyebrow: "Medical Knowledge RAG Chatbot",
    cardSummary:
      "A full-stack medical reference chatbot that chunks Gale Encyclopedia content, retrieves relevant passages through Sentence Transformers embeddings and Pinecone, and supplies that context to an LLM for grounded answers.",
    cardTags: ["React", "Sentence Transformers", "Pinecone", "RAG", "Google OAuth"],

    idea:
      "I built a conversational way to explore medical reference material, combining natural-language questions with retrieval from the Gale Encyclopedia of Medicine rather than relying on a language model alone.",

    myRole:
      "I implemented the React frontend, Node.js and Express backend, medical-document processing and chunking, Sentence Transformers embeddings, Pinecone indexing and retrieval, RAG answer generation, Google OAuth 2.0, and separate Vercel and Render deployments.",

    overview:
      "The application processes medical reference documents into searchable chunks, creates semantic embeddings, and indexes them in Pinecone. For each question, the RAG pipeline retrieves relevant passages and passes them to a language model as context for answer generation.",

    problemHeading: "Answer questions using relevant medical reference context.",
    problemBody:
      "Medical reference documents are lengthy and are not directly suited to conversational lookup. The chatbot needs to prepare that content for semantic retrieval, find relevant passages for each question, and provide those passages as context during generation.",
    problemPills: ["Long reference documents", "Semantic retrieval", "Context-grounded generation"],

    solutionHeading: "A document-to-answer pipeline built around semantic search.",
    solutionSteps: [
      { step: "01", title: "Process Documents", desc: "Medical reference material from the Gale Encyclopedia of Medicine is processed and split into text chunks." },
      { step: "02", title: "Embed & Index", desc: "Sentence Transformers generate semantic embeddings, which are stored and indexed in Pinecone." },
      { step: "03", title: "Retrieve Context", desc: "A user's natural-language question is used to retrieve semantically relevant document chunks." },
      { step: "04", title: "Generate Answer", desc: "The retrieved passages are supplied as context to the language model for response generation." },
    ],

    techStack: [
      { name: "React", icon: "⚛", desc: "Frontend UI" },
      { name: "Node.js", icon: "⬡", desc: "Runtime" },
      { name: "Express", icon: "⚡", desc: "API Server" },
      { name: "Sentence Transformers", icon: "✦", desc: "Semantic Embeddings" },
      { name: "Pinecone", icon: "◈", desc: "Vector Database" },
      { name: "RAG", icon: "↻", desc: "Retrieval & Generation" },
      { name: "Google OAuth 2.0", icon: "G", desc: "Authentication" },
      { name: "Vercel + Render", icon: "▲", desc: "Frontend & Backend Hosting" },
    ],

    archSteps: [
      { label: "Gale Encyclopedia of Medicine", icon: "▤" },
      { label: "Document Processing & Chunking", icon: "↻" },
      { label: "Sentence Transformers", icon: "✦" },
      { label: "Pinecone Vector Index", icon: "◈" },
      { label: "User Question", icon: "?" },
      { label: "Semantic Retrieval", icon: "⌕" },
      { label: "Retrieved Context + LLM", icon: "✧" },
      { label: "Generated Answer", icon: "✓" },
    ],

    features: [
      "Medical Reference Knowledge Base",
      "Document Processing and Text Chunking",
      "Sentence Transformers Semantic Embeddings",
      "Pinecone Vector Similarity Search",
      "Context-Grounded RAG Answer Generation",
      "Google OAuth 2.0 Authentication",
      "Separate Frontend and Backend Deployments",
    ],

    challenges: [
      {
        title: "Preparing Reference Content",
        problem:
          "Medical reference material needs to be organized into useful units before it can support similarity-based retrieval.",
        solution:
          "The document-processing pipeline chunks Gale Encyclopedia content and generates Sentence Transformers embeddings for vector indexing.",
      },
      {
        title: "Retrieving Relevant Context",
        problem:
          "A natural-language question needs to locate semantically relevant passages in the prepared knowledge source.",
        solution:
          "The chatbot uses Pinecone similarity search to retrieve relevant chunks and supplies them as context to the language model.",
      },
    ],

    results: [
      { value: "RAG", label: "Context-grounded answer generation" },
      { value: "Semantic", label: "Embedding-based retrieval" },
      { value: "Pinecone", label: "Indexed vector search" },
      { value: "OAuth 2.0", label: "Google authentication" },
    ],

    gallery: [
      { label: "Medical Knowledge Base", desc: "Reference content is processed and chunked before embedding and indexing." },
      { label: "Semantic Retrieval", desc: "Natural-language questions retrieve relevant passages through Pinecone similarity search." },
      { label: "Context-Grounded Answer", desc: "Retrieved document chunks are passed to the language model as generation context." },
    ],

    technicalHighlights: [
      "Processes Gale Encyclopedia of Medicine material into text chunks prepared for retrieval",
      "Uses Hugging Face Sentence Transformers to generate semantic embeddings",
      "Stores and indexes embeddings in Pinecone for similarity-based search",
      "Retrieves relevant passages and supplies them as context in the RAG generation pipeline",
      "Integrates Google OAuth 2.0 and deploys the frontend and backend separately on Vercel and Render",
    ],

    learned: [
      "Retrieval-Augmented Generation architecture",
      "Document processing and text chunking",
      "Semantic embeddings with Sentence Transformers",
      "Vector indexing and similarity search with Pinecone",
      "Google OAuth 2.0 integration",
      "Separate frontend and backend deployment",
    ],

    lessonsLearned:
      "This project brought together document preparation, semantic search, and language-model generation into one pipeline. It demonstrates how retrieved reference material can provide context for natural-language answers, with a vector database connecting user questions to relevant source content.",

    nextSteps: [
      "Evaluate retrieval relevance across a representative set of medical questions",
      "Explore displaying the retrieved reference passages alongside generated answers",
      "Add monitoring for retrieval quality and response behavior",
    ],
  },

  /* ── PROJECT 1: AI Resume Analyzer ───────────────────────────────────── */
  {
    route: "/project1",
    eyebrow: "Case Study · AI-Integrated Resume Analyzer",
    titleLine1: "AI-Integrated Resume",
    titleLine2: "Analyzer",
    heroSubtitle:
      "An AI-powered resume analysis platform built around asynchronous processing, intelligent caching, and automated ATS evaluation.",
    heroTags: ["React", "Node.js", "Express", "MongoDB", "Redis", "BullMQ", "Gemini"],
    githubUrl: "https://github.com/imsachin001/ResumeAnalyser",
    liveUrl: "https://cvlyze-app.vercel.app/",

    cardEyebrow: "AI-Integrated Resume Analyzer",
    cardSummary:
      "An AI-powered resume analysis platform redesigned around asynchronous job processing, Redis caching, and background workers — reducing perceived API latency from up to 80s to approximately 1.2s.",
    cardTags: ["React", "Node.js", "MongoDB", "Redis", "BullMQ"],

    idea:
      "The idea came after spending hours tweaking my own resume with no clear direction. I realized the problem wasn't just about writing well — it was about understanding what Applicant Tracking Systems actually look for. I wanted to build the tool I wished existed: one that gives honest, role-specific, AI-powered feedback in seconds rather than generic tips behind a paywall.",

    myRole:
      "I designed and developed the application end-to-end, including the React UI, Express API, BullMQ queue, Redis workers and cache, Gemini pipeline, MongoDB persistence, and job-state tracking.",

    overview:
      "Resume Analyzer is a full-stack AI application that analyzes resumes against job requirements and provides ATS scores, skill gaps, and actionable improvement suggestions. The system evolved from synchronous AI processing into an asynchronous job pipeline using BullMQ, Redis, and background workers, allowing the API to respond immediately while analysis continues in the background.",

    problemHeading: "Long-running AI analysis should not block an HTTP request.",
    problemBody:
      "Document parsing and multiple LLM requests can take tens of seconds. Keeping the client waiting ties up server resources and makes the application feel unresponsive, so expensive AI processing needed to run independently from the original request.",
    problemPills: ["50–80s synchronous requests", "Expensive LLM calls", "Worker failure recovery"],

    solutionHeading: "An asynchronous pipeline from upload to durable analysis results.",
    solutionSteps: [
      { step: "01", title: "Upload Resume", desc: "PDF parsing extracts structured text from any resume template." },
      { step: "02", title: "Add Job Description", desc: "Optional JD input enables targeted, role-specific ATS scoring." },
      { step: "03", title: "Create Job", desc: "The API returns 202 Accepted with a job identifier immediately." },
      { step: "04", title: "Process & Retrieve", desc: "BullMQ workers run Gemini analysis, persist the result, and expose job status to the client." },
    ],

    techStack: [
      { name: "React",      icon: "⚛",  desc: "Frontend UI" },
      { name: "Node.js",    icon: "⬡",  desc: "Runtime" },
      { name: "Express",    icon: "⚡",  desc: "API Server" },
      { name: "MongoDB",    icon: "🍃", desc: "Database" },
      { name: "Redis",      icon: "◈",   desc: "Queue & Cache" },
      { name: "BullMQ",     icon: "↻",   desc: "Job Queue" },
      { name: "Gemini API", icon: "✦",   desc: "AI Engine" },
      { name: "Vercel",     icon: "▲",   desc: "Frontend Host" },
    ],

    archSteps: [
      { label: "User",               icon: "👤" },
      { label: "React Frontend",     icon: "⚛" },
      { label: "Express API",        icon: "⚡" },
      { label: "Create Job",         icon: "#" },
      { label: "BullMQ + Redis",     icon: "↻" },
      { label: "Background Worker",  icon: "⚙" },
      { label: "Gemini AI",          icon: "✦" },
      { label: "MongoDB",            icon: "🍃" },
      { label: "Job Result",         icon: "✓" },
    ],

    features: [
      "Resume Upload & PDF Parsing",
      "Asynchronous Gemini Analysis",
      "Redis-backed BullMQ Workers",
      "Retry, Fallback & Job Recovery",
      "SHA-256 Redis Response Caching",
      "ATS Compatibility Scoring",
      "Skill Gaps and Ranked Rewrites",
    ],

    challenges: [
      {
        title: "Accurate ATS Score",
        problem:
          "Initially the ATS score barely changed for different job descriptions because my matching algorithm was too generic.",
        solution:
          "I redesigned the scoring logic by separating Resume Quality, JD Match, Missing Keywords, and Action Verbs into distinct weighted modules — producing far more realistic, role-specific scores.",
      },
      {
        title: "PDF Parsing",
        problem:
          "Different resume templates produced wildly inconsistent extracted text, breaking Gemini's analysis.",
        solution:
          "I added structured pre-processing and validation layers before sending data to Gemini, normalizing whitespace, layout artifacts, and encoding issues.",
      },
      {
        title: "Deployment",
        problem:
          "Faced CORS issues and environment variable problems while deploying frontend on Vercel and backend on Render.",
        solution:
          "Resolved using strict CORS configuration with origin whitelisting and secure environment variable management on both platforms.",
      },
    ],

    results: [
      { value: "50–80s → 1.2s", label: "Perceived API Latency" },
      { value: "77s → 25s",     label: "Parallel AI Processing" },
      { value: "≈ 2ms",         label: "Redis Cache Hit" },
      { value: "202",           label: "Immediate Job Response" },
    ],

    gallery: [
      { label: "Upload Resume",       desc: "Drag-and-drop resume upload with optional job description field for targeted analysis.",       img: "/screenshots/resume-analyzer/screen1.png" },
      { label: "Analysis Dashboard",  desc: "A rich dashboard displaying Resume Quality, Job Match, and ATS Compatibility scores.",          img: "/screenshots/resume-analyzer/screen2.png" },
      { label: "ATS Score Breakdown", desc: "Detailed ATS Compatibility Score showing the weighted formula and overall score calculation.",  img: "/screenshots/resume-analyzer/screen3.png" },
      { label: "Skills Analysis",     desc: "Matched vs missing skills categorised by domain, plus tailored AI recommendations.",           img: "/screenshots/resume-analyzer/screen4.png" },
    ],

    technicalHighlights: [
      "BullMQ and Redis-backed workers move expensive Gemini processing outside the request-response cycle",
      "Concurrent Gemini modules reduce AI processing time from approximately 77 seconds to 25 seconds",
      "SHA-256 input keys allow identical analyses to return from Redis in approximately 2ms",
      "A lightweight fallback model improves resilience during AI failures",
      "Retry and job-state tracking support worker recovery and restarts",
      "ATS pipeline combines parsing, keyword analysis, and ranked score, skill-gap, and rewrite modules",
    ],

    learned: [
      "Building scalable full-stack APIs",
      "AI integration with Gemini",
      "JWT-based authentication flows",
      "PDF parsing and text normalization",
      "Frontend state management with React",
      "Cross-platform deployment (Vercel + Render)",
      "Debugging production CORS and env issues",
      "System design and architecture thinking",
    ],

    lessonsLearned:
      "The biggest lesson from this project was that making an AI feature work is only the first step. Moving expensive processing into background workers forced me to think about job durability, retries, caching, failure recovery, and API responsiveness. I also learned that performance improvements often come from changing the architecture rather than simply optimizing individual functions.",

    nextSteps: [
      "Add streaming AI responses for progressive results",
      "Support multiple resume versions with side-by-side comparison",
      "Improve ATS scoring with industry-specific keyword databases",
      "Add cover-letter generation using the existing AI pipeline",
      "Add richer monitoring for queue depth, failures, and worker performance",
    ],
  },

  /* ── PROJECT 2: ChronoSync ────────────────────────────────────────────── */
  {
    route: "/project2",
    eyebrow: "Case Study · AI Task Scheduler",
    titleLine1: "ChronoSync",
    titleLine2: "AI Task Scheduler",
    heroSubtitle:
      "An AI-assisted task scheduling system combining deterministic priority algorithms, contextual LLM enhancement, asynchronous processing, and optimized MongoDB queries.",
    heroTags: ["React", "Node.js", "MongoDB", "Redis", "BullMQ", "Gemini"],
    githubUrl: "https://github.com/imsachin001/ChronoSync",
    liveUrl: "https://deployed-chronosync.vercel.app/",

    cardEyebrow: "AI-Assisted Task Scheduling",
    cardSummary:
      "An AI-assisted task scheduler combining deterministic priority algorithms, background workers, and optimized MongoDB queries — cutting query latency by 56.1%.",
    cardTags: ["React", "Node.js", "MongoDB", "Redis", "BullMQ"],

    idea:
      "During a particularly overwhelming semester, I noticed I was spending more time deciding what to work on than actually working. Traditional to-do apps just stored tasks — they never told me what to tackle first. I wanted to build a planner that actively helps organize the day using AI priority scoring, not just passive list management.",

    myRole:
      "I designed and developed ChronoSync end-to-end, covering the React frontend, Express API, deterministic scheduling engine, Gemini enhancement layer, BullMQ workers, Redis state, MongoDB indexes, and analytics dashboard.",

    overview:
      "ChronoSync is a productivity platform that determines which tasks should be completed first. It combines deterministic priority scoring with Gemini-based contextual reasoning, while remaining functional when the LLM is slow or unavailable.",

    problemHeading: "Reliable prioritization needs more than an LLM.",
    problemBody:
      "Basic task managers leave prioritization to the user, while AI-only scheduling can be unpredictable, slow, or unavailable. The challenge was to combine a dependable algorithmic baseline with contextual intelligence and scalable processing.",
    problemPills: ["Decision fatigue", "Unpredictable LLM output", "Slow AI requests"],

    solutionHeading: "A hybrid scheduler with a deterministic baseline and AI enhancement.",
    solutionSteps: [
      { step: "01", title: "Add Tasks",        desc: "Users input tasks with deadlines, priority levels, and tags." },
      { step: "02", title: "Priority Engine",  desc: "Deadline, urgency, importance, and effort produce a reliable deterministic ordering." },
      { step: "03", title: "AI Enhancement",   desc: "Gemini adds contextual reasoning through a BullMQ and Redis-backed worker." },
      { step: "04", title: "Fallback & Track", desc: "The deterministic schedule remains valid if the AI job fails, while analytics queries stay indexed." },
    ],

    techStack: [
      { name: "React",    icon: "⚛",  desc: "Frontend UI" },
      { name: "Node.js",  icon: "⬡",  desc: "Runtime" },
      { name: "Express",  icon: "⚡",  desc: "API Server" },
      { name: "MongoDB",  icon: "🍃", desc: "Database" },
      { name: "Redis",    icon: "◈",  desc: "Queue & State" },
      { name: "BullMQ",   icon: "↻",  desc: "Job Queue" },
      { name: "Gemini",   icon: "✦",  desc: "AI Enhancement" },
      { name: "Chart.js", icon: "📈", desc: "Analytics" },
    ],

    archSteps: [
      { label: "User",             icon: "👤" },
      { label: "React Frontend",   icon: "⚛" },
      { label: "Express API",      icon: "⚡" },
      { label: "BullMQ Queue",     icon: "↻" },
      { label: "Redis Worker",     icon: "◈" },
      { label: "Priority Engine",  icon: "#" },
      { label: "Gemini AI",        icon: "✦" },
      { label: "MongoDB",          icon: "🍃" },
    ],

    features: [
      "Deterministic Priority Scoring",
      "Contextual Gemini Enhancement",
      "BullMQ Worker Processing",
      "LLM Failure Fallback",
      "Five Strategic MongoDB Indexes",
      "Weekly Analytics Dashboard",
      "Completed / Pending / Overdue Tracking",
      "Persistent Data via MongoDB",
    ],

    challenges: [
      {
        title: "Smart Scheduling Logic",
        problem:
          "Scheduling wasn't as simple as sorting by deadline. Different tasks needed different weight for urgency, importance, and time sensitivity — a naive sort produced unhelpful schedules.",
        solution:
          "I implemented a deterministic priority engine using deadline proximity, urgency, user-defined importance, and task effort, then added Gemini as a contextual enhancement rather than the source of truth.",
      },
      {
        title: "AI Response Consistency",
        problem:
          "Gemini's scheduling output was sometimes inconsistent in format, making it hard to parse reliably into structured task orders.",
        solution:
          "I separated the deterministic schedule from the AI enhancement so the system can keep producing a valid task order when Gemini output is slow or unavailable.",
      },
      {
        title: "Analytics Accuracy",
        problem:
          "Repeated task and analytics queries became increasingly expensive as the dataset grew.",
        solution:
          "I analyzed production query patterns and introduced five strategic MongoDB indexes across 17+ task and analytics queries, reducing both latency and documents examined.",
      },
    ],

    results: [
      { value: "107ms → 47ms", label: "Query Latency" },
      { value: "56.1%",        label: "Latency Reduction" },
      { value: "100k → 20k",   label: "Documents Examined" },
      { value: "80%",          label: "Scan Reduction" },
    ],

    gallery: [
      { label: "Landing Page",     desc: "Dark-mode landing page introducing ChronoSync — think, plan, and track all in one place.",                                    img: "/screenshots/chronosync/screen1.png" },
      { label: "My Tasks",         desc: "Task management dashboard with search, filters by day/week/priority, and an integrated AI Scheduling Assistant.",            img: "/screenshots/chronosync/screen2.png" },
      { label: "AI Scheduler",     desc: "Gemini-powered AI chat that reschedules tasks intelligently around high-priority deadlines.",                               img: "/screenshots/chronosync/screen3.png" },
      { label: "Notes Manager",    desc: "Clean notes section with categories — Notes, Reminders, Archive, and Trash — in a distraction-free layout.",               img: "/screenshots/chronosync/screen4.png" },
      { label: "Analytics",        desc: "Productivity analytics showing task stats, productivity score chart, badges, and daily streak tracking.",                   img: "/screenshots/chronosync/screen5.png" },
      { label: "Profile & Heatmap",desc: "User profile with activity heatmap, achieved badges, stage progress, and streak data all in one view.",                   img: "/screenshots/chronosync/screen6.png" },
    ],

    technicalHighlights: [
      "Hybrid scheduling engine combines deadline, urgency, importance, and effort with contextual Gemini reasoning",
      "BullMQ and Redis-backed workers decouple long-running AI scheduling from the API and retry failed jobs",
      "Deterministic ordering remains available as a valid fallback when Gemini is unavailable",
      "Five strategic MongoDB indexes improve 17+ task and analytics query patterns",
      "Query benchmarks reduced latency from 107ms to 47ms and documents examined from 100,000 to 20,000",
    ],

    learned: [
      "Building scalable APIs with Express",
      "AI integration and prompt engineering",
      "Authentication with JWT",
      "Frontend state management",
      "Data visualization with Chart.js",
      "Deployment and environment management",
      "Debugging AI response inconsistencies",
      "System design thinking",
    ],

    lessonsLearned:
      "I'd spend more time on the AI prompt design upfront — getting consistent, parseable output from Gemini required significant trial and error that a well-defined prompt template could have avoided. I'd also build the analytics engine earlier; it ended up being more complex than anticipated and shaped the data schema in ways I hadn't planned for initially.",

    nextSteps: [
      "Add calendar integration (Google Calendar / iCal sync)",
      "Support recurring tasks with smart rescheduling",
      "Introduce collaborative workspaces for team planning",
      "Build a mobile app with push notifications for daily schedule reminders",
      "Improve AI scheduler with user feedback loop — learning personal work patterns over time",
    ],
  }, 
] as ProjectDetail[]);

/* ═══════════════════════════════════════════════════════════════════════════
   PROJECTS LIST (for the project cards page)
═══════════════════════════════════════════════════════════════════════════ */

const SOCIALS = [
  { label: "in", path: "https://www.linkedin.com/in/sachinjangid1016/" },
  { label: "GH", path: "https://github.com/imsachin001" },
];

/* ═══════════════════════════════════════════════════════════════════════════
   ROUTING
═══════════════════════════════════════════════════════════════════════════ */

function getRoute(pathname: string): RouteKey {
  const valid: RouteKey[] = ["/projects", "/project1", "/project2", "/project3"];
  if (valid.includes(pathname as RouteKey)) return pathname as RouteKey;
  return "/";
}

function useRoute() {
  const [route, setRoute] = useState<RouteKey>(() => getRoute(window.location.pathname));

  useEffect(() => {
    const onPopState = () => setRoute(getRoute(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = (path: RouteKey) => {
    if (window.location.pathname === path) return;
    window.history.pushState({}, "", path);
    setRoute(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return { navigate, route };
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED ANIMATION HELPER
═══════════════════════════════════════════════════════════════════════════ */

function fadeUp(delay = 0) {
  return {
    initial:     { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport:    { once: true, amount: 0.1 },
    transition:  { duration: 0.72, ease: [0.2, 0.9, 0.15, 1], delay },
  };
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED CHROME
═══════════════════════════════════════════════════════════════════════════ */

function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Social links">
      {SOCIALS.map((s) => (
        <a key={s.label} className="social-link" href={s.path} target="_blank" rel="noreferrer">
          {s.label}
        </a>
      ))}
      <span className="rail-line" />
      <span className="rail-year">© {new Date().getFullYear()}</span>
    </aside>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PROJECTS LIST VIEW
═══════════════════════════════════════════════════════════════════════════ */

function ProjectsView({ onNavigate, embedded = false }: { onNavigate: (p: RouteKey) => void; embedded?: boolean }) {
  return (
    <motion.section
      className="section-layout section-layout--projects"
      id={embedded ? "projects" : undefined}
      initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 0.9, 0.15, 1] }}
    >
      <div className="section-copy">
        {!embedded && (
          <button type="button" className="back-link" onClick={() => onNavigate("/")}>
            BACK HOME
          </button>
        )}
        <span className="section-eyebrow">PROJECTS</span>
        <h2 className="projects-quote">
          Projects built around AI, backend engineering, and performance.
        </h2>
        <p className="projects-subtext">
          These projects represent how my interests have evolved from building functional full-stack applications
          to designing the systems behind them — asynchronous processing, background workers, caching, AI pipelines,
          and database optimization.
        </p>
      </div>

      <div className="project-card-row">
        {PROJECT_DATA.map((p, index) => (
          <motion.div
            key={p.route}
            role="button"
            tabIndex={0}
            className="project-card"
            onClick={() => onNavigate(p.route)}
            onKeyDown={(e) => e.key === "Enter" && onNavigate(p.route)}
            initial={{ opacity: 0, y: 38 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.68, ease: [0.2, 0.9, 0.15, 1], delay: index * 0.14 }}
          >
            <span className="project-card-eyebrow">{p.cardEyebrow}</span>
            <strong className="project-card-title">{p.titleLine1} {p.titleLine2}</strong>
            <span className="project-card-summary">{p.cardSummary}</span>
            <div className="project-card-tags">
              {p.cardTags.map((tag) => (
                <span key={tag} className="project-tag">{tag}</span>
              ))}
            </div>
            <span className="project-card-cta">&rarr; View Case Study</span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SIMPLE VIEWS (About / Contact)
═══════════════════════════════════════════════════════════════════════════ */

function SimpleView({ title, body, onNavigate }: { title: string; body: string; onNavigate: (p: RouteKey) => void }) {
  return (
    <motion.section
      className="section-layout"
      initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{ duration: 0.8, ease: [0.2, 0.9, 0.15, 1] }}
    >
      <div className="section-copy">
        <button type="button" className="back-link" onClick={() => onNavigate("/")}>
          BACK HOME
        </button>
        <span className="section-eyebrow">INFO</span>
        <h1>{title}</h1>
        <p>{body}</p>
      </div>
    </motion.section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ABOUT VIEW
═══════════════════════════════════════════════════════════════════════════ */

const STATS = [
  { value: "1300+",  label: "Problems Solved" },
  { value: "1992",   label: "LeetCode Rating" },
  { value: "ICPC",   label: "Regionalist 2025" },
  { value: "2",      label: "Featured Projects" },
];

const TECH_GROUPS = [
  { group: "Languages", items: ["C++", "Python", "JavaScript"] },
  { group: "Backend",   items: ["Node.js", "Express.js", "REST APIs"] },
  { group: "Frontend",  items: ["React.js", "HTML/CSS"] },
  { group: "Databases", items: ["MongoDB", "MySQL", "Redis"] },
  { group: "AI",        items: ["Gemini API", "LLM Integration"] },
  { group: "Distributed Systems", items: ["BullMQ", "Job Queues", "Background Workers", "Caching", "Asynchronous Processing"] },
  { group: "DevOps",    items: ["Docker", "Git", "GitHub", "Vercel", "Render"] },
];

const WHAT_I_BUILD = [
  "AI-powered backend systems",
  "RESTful APIs",
  "Asynchronous job pipelines",
  "Background worker systems",
  "Redis-backed applications",
  "Performance-optimized databases",
  "Full-stack web applications",
];

const PHILOSOPHY_POINTS = [
  "Understanding the problem deeply before writing a single line",
  "Designing the architecture before choosing the tools",
  "Writing maintainable, readable code over clever tricks",
  "Building features people actually need, not features that look impressive",
  "Continuously improving through shipping, breaking, and fixing",
];

function AboutView({ onNavigate, embedded = false }: { onNavigate: (p: RouteKey) => void; embedded?: boolean }) {
  return (
    <motion.div
      className="ab-shell"
      id={embedded ? "about" : undefined}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55 }}
    >
      {!embedded && (
        <div className="pd-topbar">
          <button className="pd-back" onClick={() => onNavigate("/")}>
            ← Back Home
          </button>
        </div>
      )}

      {/* HERO */}
      <section className="ab-hero">
        <motion.div className="ab-hero-inner" {...fadeUp(0.08)}>
          <span className="ab-eyebrow">About</span>
          <h1 className="ab-title">
            Building software that solves real problems,{" "}
            <span className="ab-title-muted">not just technical challenges.</span>
          </h1>
          <p className="ab-intro">
            I&apos;m <strong>Sachin Jangid</strong>, a Computer Science undergraduate at IIIT Trichy.
            I got into backend engineering after building my first full-stack application and realising
            the server-side logic — the API design, the data flow, the deployment — was the part I
            couldn&apos;t stop thinking about. Since then I&apos;ve been working at the intersection of
            backend development, AI integration, and scalable systems.
          </p>
        </motion.div>

        {/* PROFILE PHOTO */}
        <motion.div
          className="ab-hero-photo-wrap"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        >
          <div className="ab-hero-photo-frame">
            <img
              src="/images/profile.jpeg"
              alt="Sachin Jangid at ICPC"
              className="ab-hero-photo"
            />
            <div className="ab-hero-photo-overlay" aria-hidden="true" />
          </div>
          <p className="ab-hero-photo-caption">ICPC Regionals 2025 — Coimbatore</p>
        </motion.div>

        <div className="ab-hero-glow" aria-hidden="true" />
      </section>

      {/* STATS */}
      <section className="ab-section ab-section--alt">
        <motion.div className="ab-section-inner" {...fadeUp()}>
          <div className="ab-stats">
            {STATS.map((s, i) => (
              <motion.div className="ab-stat" key={s.label} {...fadeUp(i * 0.09)}>
                <span className="ab-stat-value">{s.value}</span>
                <div className="ab-stat-divider" />
                <span className="ab-stat-label">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* JOURNEY */}
      <section className="ab-section">
        <motion.div className="ab-section-inner ab-two-col" {...fadeUp()}>
          <div className="ab-two-col-label">
            <span className="ab-label">My Journey</span>
            <h2 className="ab-heading">From curiosity to systems thinking.</h2>
          </div>
          <div className="ab-two-col-body">
            <p className="ab-body">
              I started programming out of curiosity about how software works under the hood. What kept me
              going was competitive programming — it didn&apos;t just teach me algorithms, it trained me to
              think analytically before reaching for a keyboard. That habit of thinking before building
              became the foundation of how I approach every project.
            </p>
            <p className="ab-body ab-body--gap">
              Building my first full-stack application changed my direction entirely. The moment I wired up
              a React frontend to an Express API and watched data flow end-to-end, I realised backend
              engineering was where I wanted to be. Over time my focus shifted from individual algorithms to
              complete systems — APIs, databases, auth, deployment, and increasingly, AI integration.
            </p>
            <p className="ab-body ab-body--gap">
              I&apos;m now focused on system design and backend architecture — understanding how queues, caching,
              databases, and distributed components come together to make software reliable at scale.
            </p>
          </div>
        </motion.div>
      </section>

      {/* WHAT I BUILD */}
      <section className="ab-section ab-section--alt">
        <motion.div className="ab-section-inner" {...fadeUp()}>
          <span className="ab-label">What I Build</span>
          <h2 className="ab-heading">Building backend systems with AI at the core.</h2>
          <p className="ab-body ab-body--subhead">
            I enjoy building full-stack applications where AI solves a practical problem, while the underlying system remains reliable, responsive, and maintainable.
          </p>
          <div className="ab-build-grid">
            {WHAT_I_BUILD.map((item, i) => (
              <motion.div className="ab-build-item" key={item} {...fadeUp(i * 0.06)}>
                <span className="ab-build-mark">✦</span>
                <span className="ab-build-text">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* PROJECTS */}
      <ProjectsView onNavigate={onNavigate} embedded />

      {/* PHILOSOPHY */}
      <section className="ab-section">
        <motion.div className="ab-section-inner" {...fadeUp()}>
          <span className="ab-label">Philosophy</span>
          <h2 className="ab-heading">Good software is defined by how effectively it solves a problem.</h2>
          <p className="ab-body ab-body--subhead">
            Not by the number of technologies used or the complexity of the architecture. When I build something, I focus on five things:
          </p>
          <div className="ab-philosophy">
            {PHILOSOPHY_POINTS.map((pt, i) => (
              <motion.div className="ab-philosophy-item" key={i} {...fadeUp(i * 0.07)}>
                <span className="ab-philosophy-num">0{i + 1}</span>
                <span className="ab-philosophy-text">{pt}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TECH GROUPS */}
      <section className="ab-section ab-section--alt">
        <motion.div className="ab-section-inner" {...fadeUp()}>
          <span className="ab-label">Technologies I Enjoy</span>
          <h2 className="ab-heading">Tools that fit the problem, not the other way around.</h2>
          <div className="ab-tech-groups">
            {TECH_GROUPS.map((g, i) => (
              <motion.div className="ab-tech-group" key={g.group} {...fadeUp(i * 0.07)}>
                <span className="ab-tech-group-label">{g.group}</span>
                <div className="ab-tech-chips">
                  {g.items.map((item) => (
                    <span key={item} className="ab-tech-chip">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* OUTSIDE CODING */}
      <section className="ab-section">
        <motion.div className="ab-section-inner ab-two-col" {...fadeUp()}>
          <div className="ab-two-col-label">
            <span className="ab-label">Outside Coding</span>
            <h2 className="ab-heading">The rest of the picture.</h2>
          </div>
          <div className="ab-two-col-body">
            <p className="ab-body">
              Outside of development, I spend a lot of time on competitive programming — not because I have
              to, but because there&apos;s something genuinely satisfying about arriving at an elegant solution
              to a problem that initially looked impossible. It keeps my analytical thinking sharp in a way
              that building UIs simply doesn&apos;t.
            </p>
            <p className="ab-body ab-body--gap">
              I also enjoy reading about distributed systems and backend architecture — the kind of content
              that explains not just what engineers do, but why they made the tradeoffs they made. Every
              project feels like a small opportunity to apply something I&apos;ve read about in a real system.
            </p>
          </div>
        </motion.div>
      </section>

      {/* LOOKING AHEAD */}
      <section className="ab-section ab-section--alt">
        <motion.div className="ab-section-inner" {...fadeUp()}>
          <span className="ab-label">Looking Ahead</span>
          <div className="ab-looking-card">
            <p className="ab-body">
              I&apos;m currently focused on deepening my understanding of system design, distributed systems, and
              scalable backend engineering. I want to build software that doesn&apos;t just work — it works well
              when the load increases, the team grows, and the requirements change. My goal is to contribute
              to engineering teams where I can solve genuinely hard problems and keep growing as a software engineer.
            </p>
            <div className="ab-looking-tags">
              <span className="ab-looking-tag">System Design</span>
              <span className="ab-looking-tag">Distributed Systems</span>
              <span className="ab-looking-tag">Scalable Backend</span>
              <span className="ab-looking-tag">AI Integration</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* QUOTE */}
      <section className="ab-section ab-section--quote">
        <motion.div className="ab-section-inner" {...fadeUp()}>
          <blockquote className="ab-quote">
            <span className="ab-quote-open">&ldquo;</span>
            The best software isn&apos;t the one with the most features — it&apos;s the one that solves the right problem well.
            <span className="ab-quote-close">&rdquo;</span>
          </blockquote>
        </motion.div>
        <div className="ab-quote-glow" aria-hidden="true" />
      </section>

      {!embedded && (
        <div className="pd-footer-nav">
          <button className="pd-back pd-back--footer" onClick={() => onNavigate("/projects")}>
            → View My Projects
          </button>
        </div>
      )}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   CONTACT VIEW
═══════════════════════════════════════════════════════════════════════════ */

function ContactView({ onNavigate, embedded = false }: { onNavigate: (p: RouteKey) => void; embedded?: boolean }) {
  return (
    <motion.div
      className="ct-shell"
      id={embedded ? "contact" : undefined}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Left rail — HOME link */}
      {!embedded && (
        <aside className="ct-rail" aria-label="Navigation">
          <button className="ct-rail-home" onClick={() => onNavigate("/")}>
            HOME
          </button>
          <span className="ct-rail-line" />
          <span className="ct-rail-year">© {new Date().getFullYear()}</span>
        </aside>
      )}

      {/* Main content */}
      <main className="ct-content">
        <motion.h1
          className="ct-hello"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        >
          Hello.
        </motion.h1>

        <motion.div
          className="ct-body"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.9, 0.15, 1], delay: 0.45 }}
        >
          <p className="ct-tagline">
            Looking to collaborate on something meaningful,<br />
            or just want to talk tech? Get in touch.
          </p>

          <div className="ct-links">
            <p className="ct-link-row">
              <span className="ct-link-label">On the Internet:</span>{" "}
              <a className="ct-link" href="https://www.linkedin.com/in/sachinjangid1016/" target="_blank" rel="noreferrer">LinkedIn</a>
              <span className="ct-slash"> / </span>
              <a className="ct-link" href="https://github.com/imsachin001" target="_blank" rel="noreferrer">GitHub</a>
            </p>
          </div>
        </motion.div>
      </main>
    </motion.div>
  );
}

function PortfolioView({ onNavigate }: { onNavigate: (p: RouteKey) => void }) {
  return (
    <div className="portfolio-page">
      <AboutView onNavigate={onNavigate} embedded />
      <ContactView onNavigate={onNavigate} embedded />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   SHARED PROJECT DETAIL VIEW  (used by all three projects)
═══════════════════════════════════════════════════════════════════════════ */

function ArchDiagram({ steps }: { steps: ArchStep[] }) {
  return (
    <div className="pd-arch">
      {steps.map((step, i) => (
        <div key={step.label} className="pd-arch-row">
          <motion.div
            className="pd-arch-node"
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.09 }}
          >
            <span className="pd-arch-icon">{step.icon}</span>
            <span className="pd-arch-label">{step.label}</span>
          </motion.div>
          {i < steps.length - 1 && (
            <motion.div
              className="pd-arch-arrow"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.09 + 0.25 }}
            >
              ↓
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

function ProjectDetailView({ data, onNavigate }: { data: ProjectDetail; onNavigate: (p: RouteKey) => void }) {
  return (
    <motion.div
      className="pd-shell"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55 }}
    >
      {/* ── Topbar ── */}
      <div className="pd-topbar">
        <button className="pd-back" onClick={() => onNavigate("/projects")}>
          ← Back to Projects
        </button>
      </div>

      {/* ══ HERO ══ */}
      <section className="pd-hero">
        <motion.div className="pd-hero-inner" {...fadeUp(0.1)}>
          <span className="pd-hero-eyebrow">{data.eyebrow}</span>
          <h1 className="pd-hero-title">
            {data.titleLine1}<br />{data.titleLine2}
          </h1>
          <p className="pd-hero-subtitle">{data.heroSubtitle}</p>
          <div className="pd-hero-tags">
            {data.heroTags.map((t) => (
              <span key={t} className="pd-hero-tag">{t}</span>
            ))}
          </div>
        </motion.div>
        <div className="pd-hero-glow" aria-hidden="true" />
      </section>

      {/* ══ THE IDEA ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">The Idea</span>
          <p className="pd-body">{data.idea}</p>
        </motion.div>
      </section>

      {/* ══ OVERVIEW ══ */}
      <section className="pd-section pd-section--alt">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Overview</span>
          <p className="pd-body">{data.overview}</p>
        </motion.div>
      </section>

      {/* ══ MY ROLE ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">My Role</span>
          <div className="pd-role-card">
            <span className="pd-role-badge">Solo · End-to-End</span>
            <p className="pd-body">{data.myRole}</p>
          </div>
        </motion.div>
      </section>

      {/* ══ PROBLEM ══ */}
      <section className="pd-section pd-section--alt">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">The Problem</span>
          <h2 className="pd-heading">{data.problemHeading}</h2>
          <p className="pd-body pd-body--muted">{data.problemBody}</p>
          <div className="pd-problem-pills">
            {data.problemPills.map((pill) => (
              <div key={pill} className="pd-pill pd-pill--bad">{pill}</div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ SOLUTION ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">My Solution</span>
          <h2 className="pd-heading">{data.solutionHeading}</h2>
          <div className="pd-solution-grid">
            {data.solutionSteps.map((s) => (
              <motion.div className="pd-solution-card" key={s.step} {...fadeUp(0.08)}>
                <span className="pd-solution-step">{s.step}</span>
                <strong className="pd-solution-title">{s.title}</strong>
                <p className="pd-solution-desc">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ TECH STACK ══ */}
      <section className="pd-section pd-section--alt">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Tech Stack</span>
          <div className="pd-tech-grid">
            {data.techStack.map((t, i) => (
              <motion.div className="pd-tech-card" key={t.name} {...fadeUp(i * 0.055)}>
                <span className="pd-tech-icon">{t.icon}</span>
                <strong className="pd-tech-name">{t.name}</strong>
                <span className="pd-tech-desc">{t.desc}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ ARCHITECTURE ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Architecture</span>
          <h2 className="pd-heading">End-to-end data flow</h2>
          <ArchDiagram steps={data.archSteps} />
        </motion.div>
      </section>

      {/* ══ FEATURES ══ */}
      <section className="pd-section pd-section--alt">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Key Features</span>
          <div className="pd-features-grid">
            {data.features.map((f, i) => (
              <motion.div className="pd-feature-item" key={f} {...fadeUp(i * 0.05)}>
                <span className="pd-feature-check">✔</span>
                <span className="pd-feature-text">{f}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ CHALLENGES ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Challenges</span>
          <h2 className="pd-heading">Real problems, honest solutions.</h2>
          <div className="pd-challenges">
            {data.challenges.map((c, i) => (
              <motion.div className="pd-challenge-card" key={c.title} {...fadeUp(i * 0.1)}>
                <div className="pd-challenge-header">
                  <span className="pd-challenge-num">0{i + 1}</span>
                  <strong className="pd-challenge-title">{c.title}</strong>
                </div>
                <div className="pd-challenge-body">
                  <div className="pd-challenge-col">
                    <span className="pd-challenge-badge pd-challenge-badge--problem">Problem</span>
                    <p className="pd-body pd-body--muted">{c.problem}</p>
                  </div>
                  <div className="pd-challenge-divider" />
                  <div className="pd-challenge-col">
                    <span className="pd-challenge-badge pd-challenge-badge--solution">Solution</span>
                    <p className="pd-body pd-body--muted">{c.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ RESULTS ══ */}
      <section className="pd-section pd-section--alt">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Results</span>
          <div className="pd-results-grid">
            {data.results.map((r, i) => (
              <motion.div className="pd-result-card" key={r.label} {...fadeUp(i * 0.09)}>
                <span className="pd-result-value">{r.value}</span>
                <span className="pd-result-label">{r.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ TECHNICAL HIGHLIGHTS ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Technical Highlights</span>
          <h2 className="pd-heading">Standout implementation details.</h2>
          <div className="pd-highlights">
            {data.technicalHighlights.map((h, i) => (
              <motion.div className="pd-highlight-item" key={i} {...fadeUp(i * 0.06)}>
                <span className="pd-highlight-num">0{i + 1}</span>
                <p className="pd-body pd-body--muted">{h}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ GALLERY ══ */}
      <section className="pd-section pd-section--alt">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Gallery</span>
          <h2 className="pd-heading">Screenshots &amp; Screens</h2>
          <div className="pd-gallery">
            {data.gallery.map((g, i) => (
              <motion.div className="pd-gallery-card" key={g.label} {...fadeUp(i * 0.07)}>
                <div className="pd-gallery-thumb">
                  {g.img ? (
                    <img
                      src={g.img}
                      alt={g.label}
                      className="pd-gallery-real-img"
                    />
                  ) : (
                    <div className="pd-gallery-mockup">
                      <div className="pd-gallery-mockup-bar">
                        <span /><span /><span />
                      </div>
                      <div className="pd-gallery-mockup-screen">
                        <span className="pd-gallery-screen-label">{g.label}</span>
                      </div>
                    </div>
                  )}
                </div>
                <div className="pd-gallery-info">
                  <strong className="pd-gallery-title">{g.label}</strong>
                  <p className="pd-gallery-desc">{g.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
      

      {/* ══ WHAT I LEARNED ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">What I Learned</span>
          <h2 className="pd-heading">Skills built through building.</h2>
          <div className="pd-learned-grid">
            {data.learned.map((item, i) => (
              <motion.div className="pd-learned-item" key={item} {...fadeUp(i * 0.05)}>
                <span className="pd-learned-dot" />
                <span className="pd-learned-text">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ LESSONS LEARNED ══ */}
      <section className="pd-section pd-section--alt">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Lessons Learned</span>
          <h2 className="pd-heading">What I&apos;d do differently.</h2>
          <p className="pd-body">{data.lessonsLearned}</p>
        </motion.div>
      </section>

      {/* ══ NEXT STEPS ══ */}
      <section className="pd-section">
        <motion.div className="pd-section-inner" {...fadeUp()}>
          <span className="pd-label">Next Steps</span>
          <h2 className="pd-heading">Planned enhancements.</h2>
          <div className="pd-next-steps">
            {data.nextSteps.map((step, i) => (
              <motion.div className="pd-next-item" key={i} {...fadeUp(i * 0.07)}>
                <span className="pd-next-arrow">→</span>
                <p className="pd-body pd-body--muted">{step}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ══ CTA ══ */}
      <section className="pd-section pd-section--cta">
        <motion.div className="pd-section-inner pd-cta-inner" {...fadeUp()}>
          <span className="pd-label">Explore the Project</span>
          <h2 className="pd-heading pd-heading--light">See it live or read the code.</h2>
          <div className="pd-cta-buttons">
            <a className="pd-btn pd-btn--primary" href={data.liveUrl} target="_blank" rel="noreferrer">
              ↗ Live Demo
            </a>
            <a className="pd-btn pd-btn--outline" href={data.githubUrl} target="_blank" rel="noreferrer">
              ⌥ GitHub
            </a>
          </div>
        </motion.div>
        <div className="pd-cta-glow" aria-hidden="true" />
      </section>

      {/* ── Footer nav ── */}
      <div className="pd-footer-nav">
        <button className="pd-back pd-back--footer" onClick={() => onNavigate("/projects")}>
          ← All Projects
        </button>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════════════════════════ */

export default function App() {
  const { navigate, route } = useRoute();

  const projectData = useMemo(
    () => PROJECT_DATA.find((p) => p.route === route) ?? null,
    [route]
  );

  const isProjectRoute = route === "/project1" || route === "/project2" || route === "/project3";

  return (
    <main className="app-shell">
      <div className="page-bg page-bg--gold" aria-hidden="true" />
      <div className="page-bg page-bg--ink"  aria-hidden="true" />
      <SocialRail />

      <AnimatePresence mode="wait">
        {route === "/" ? (
          <motion.div key="home" className="page-frame" exit={{ opacity: 0, filter: "blur(8px)" }}>
            <PortfolioView onNavigate={navigate} />
          </motion.div>
        ) : route === "/projects" ? (
          <motion.div key="projects" className="page-frame" exit={{ opacity: 0, filter: "blur(8px)" }}>
            <ProjectsView onNavigate={navigate} />
          </motion.div>
        ) : isProjectRoute && projectData ? (
          <motion.div key={route} className="page-frame" exit={{ opacity: 0, filter: "blur(8px)" }}>
            <ProjectDetailView data={projectData} onNavigate={navigate} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}