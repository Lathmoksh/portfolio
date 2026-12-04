export interface Project {
  id: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tags: string[];
  githubUrl: string;
}

export interface RunbookStep {
  step: number;
  phase: string;
  action: string;
  command?: string;
  acceptanceCriteria: string;
  evidence: string;
}

export interface RcaDomain {
  domain: string;
  symptoms: string[];
  triageChecks: string[];
  remediation: string;
  caseStudy: string;
}

export const personalInfo = {
  name: "Moksh Lath",
  title: "Software & AI/ML Engineer",
  subtitle: "Software Development & AI/ML Engineer · Python · Testing & Automation",
  tagline: "Final-year B.Tech CSE (AI & ML) student experienced in developing and deploying AI-driven software systems, automated testing, test environment configuration, and database validation.",
  location: "Delhi NCR / Noida, India",
  email: "lath.kesavlath.kesav@gmail.com",
  linkedin: "https://www.linkedin.com/in/moksh-lath-7008b4228/",
  github: "https://github.com/Lathmoksh",
  resumePath: "/Moksh_Lath_Resume.pdf",
  education: {
    degree: "B.Tech, Computer Science and Engineering (AI & ML)",
    college: "JSS Academy of Technical Education, Noida",
    cgpa: "8.45 / 10",
    period: "Expected 2027"
  },
  certifications: [
    "Data Warehousing – GeeksforGeeks",
    "Data Structures & Algorithms – CodeHelp",
    "Job Ready Data Science – CodeWithHarry"
  ]
};

export const coreMetrics = [
  { value: "94.2%", label: "Model Accuracy", subtext: "EfficientNet-B0 + OpenCV on industrial spools" },
  { value: "35%", label: "Latency Reduction", subtext: "Architecture tuning, caching & batching" },
  { value: "< 200ms", label: "Retrieval Latency", subtext: "Schema-grounded RAG & vector search" },
  { value: "26 / 26", label: "Automated Tests", subtext: "Unit & E2E pytest suites passing" }
];

export const projects: Project[] = [
  {
    id: "inventory-api",
    title: "AI-Powered ERP Intelligence Layer",
    category: "AI & Backend Systems",
    subtitle: "LLM-powered RAG assistant, demand forecasting & automated pytest suite",
    description: "An AI proof-of-concept and FastAPI microservice enabling natural-language queries for inventory, orders, and 7-day demand forecasts over multi-table ERP databases, backed by deterministic fallbacks and 26 automated tests.",
    problem: "Enterprise teams face delays querying relational ERP schemas, while ungrounded LLM prompts risk inaccurate answers, authentication gaps, and failures when external APIs are unavailable.",
    solution: "Built an LLM-powered ERP assistant using ChromaDB RAG retrieval, statistical exponential smoothing fallbacks, rule-based intent routing, and anomaly detection inside a containerized test setup.",
    highlights: [
      "Developed an AI proof-of-concept: an LLM-powered ERP assistant using RAG for natural-language inventory, order, and 7-day forecast queries",
      "Validated the application with 26 automated unit and end-to-end tests (pytest) covering authentication, schema validation, retrieval latency (<200 ms), and forecast bounds",
      "Implemented deterministic offline fallbacks using exponential smoothing and rule-based intents, alongside anomaly detection",
      "Configured containerized environments with Docker, input sanitization, and pre-flight health probes (/api/v1/health)"
    ],
    metrics: [
      { label: "Retrieval Latency", value: "< 200ms" },
      { label: "Forecast Horizon", value: "7 Days" },
      { label: "Confidence Interval", value: "95%" },
      { label: "Automated Tests", value: "26 / 26" }
    ],
    tags: ["Python", "FastAPI", "RAG", "ChromaDB", "Prophet", "Docker", "pytest"],
    githubUrl: "https://github.com/Lathmoksh/inventory-api"
  },
  {
    id: "talencia-documentary",
    title: "Talentra Enterprise Platform Architecture",
    category: "Data Platforms & Engineering",
    subtitle: "30 technical dossiers, automated SQL data-quality suites & PostgreSQL 16 modeling",
    description: "Structured 30-dossier engineering specification and automated SQL testing harness covering requirements, entity state machines, data dictionaries, row-level security (RLS), and privacy controls.",
    problem: "Multi-tenant workforce platforms risk schema drift, referential integrity errors, and privacy leaks when scaled without formal data dictionaries and automated validation before staging.",
    solution: "Engineered PostgreSQL 16 physical modeling with row-level security and constraints, paired with automated SQL data-quality suites and synthetic seed validation scripts.",
    highlights: [
      "Developed automated SQL data-quality suites validating schema constraints, referential integrity, and synthetic seed data before staging deployments",
      "Authored 30 technical dossiers covering requirements, entity state machines, data dictionaries, and privacy controls",
      "Engineered the PostgreSQL layer of a multi-tenant platform with row-level security (RLS), GiST exclusion constraints, and transactional integrity",
      "Investigated staging and integration failures systematically across application, database, API, and deployment layers"
    ],
    metrics: [
      { label: "Technical Docs", value: "30 Dossiers" },
      { label: "Database Engine", value: "PostgreSQL 16" },
      { label: "Data Quality", value: "Automated Suites" },
      { label: "Access Control", value: "Row-Level Security" }
    ],
    tags: ["PostgreSQL 16", "SQL Validation", "Row-Level Security", "SDLC/STLC", "Data Dictionaries", "PL/pgSQL"],
    githubUrl: "https://github.com/Lathmoksh/Talencia_documentary"
  },
  {
    id: "omni-terminal",
    title: "OMNI-Terminal – Market Analytics Platform",
    category: "Financial Analytics & APIs",
    subtitle: "Live market data APIs, FinBERT sentiment & decoupled Next.js / Django REST architecture",
    description: "Financial analytics platform integrating live market data APIs, time-series indicators, data visualization, and NLP sentiment scoring across a decoupled Next.js frontend and Django REST backend.",
    problem: "Quantitative and financial workflows require unified visualizations over live market feeds and news sentiment without blocking API routes with heavy ML inference.",
    solution: "Built a decoupled architecture pairing Next.js with Django REST Framework and background workers backed by Redis caching to keep dashboard rendering sub-second.",
    highlights: [
      "Built a financial analytics platform integrating live market data APIs with a decoupled Next.js frontend and Django REST backend",
      "Shifted compute-intensive transformations and ML inference to background workers with Redis caching, maintaining sub-second dashboard rendering",
      "Combined FinBERT NLP sentiment scoring with time-series analysis and interactive data visualizations",
      "Enforced structured REST API contracts, HTTP error handling, and modular object-oriented backend services"
    ],
    metrics: [
      { label: "Market Feeds", value: "Multi-Asset" },
      { label: "Dashboard Render", value: "< 1 second" },
      { label: "NLP Engine", value: "FinBERT" },
      { label: "Stack", value: "Django + Next.js" }
    ],
    tags: ["Python", "Django REST Framework", "Next.js", "Redis", "TypeScript", "FinBERT", "Data Visualization"],
    githubUrl: "https://github.com/Lathmoksh/OMNI-Terminal"
  },
  {
    id: "prototype-pipeline",
    title: "Hybrid Defect Detection Pipeline",
    category: "Computer Vision & Edge",
    subtitle: "EfficientNet-B0, OpenCV adaptive thresholding & diagnostic verification overlays",
    description: "Industrial computer vision runtime pipeline classifying manufacturing defects ('skipping' and 'gooping') on multi-spool winding data using PyTorch EfficientNet-B0 paired with OpenCV adaptive thresholding.",
    problem: "Industrial inspection lines experience lighting and contrast variations that can trigger false positives in unguarded neural network classifiers.",
    solution: "Engineered a hybrid evaluation pipeline pairing EfficientNet-B0 inference with OpenCV adaptive Otsu thresholding, architecture tuning, and real-time visual verification overlays.",
    highlights: [
      "Achieved 94.2% defect classification accuracy on real industrial spool data using an EfficientNet-B0 and OpenCV adaptive thresholding pipeline",
      "Configured and deployed Docker-based environments for defect inspection pipelines, implementing health checks and deployment runbooks",
      "Reduced inference latency by 35% through architecture tuning, layer caching, and batching for edge deployments",
      "Built diagnostic overlays with bounding boxes and defect labels to enable real-time classification verification by quality operators"
    ],
    metrics: [
      { label: "Classification", value: "94.2% Accuracy" },
      { label: "Latency Cut", value: "35% Lower" },
      { label: "Segmentation", value: "10-Lane Auto" },
      { label: "Stack", value: "PyTorch + OpenCV" }
    ],
    tags: ["PyTorch", "OpenCV", "NumPy", "Docker", "Computer Vision", "Python"],
    githubUrl: "https://github.com/Lathmoksh/prototype_pipeline"
  }
];

export const runbookSteps: RunbookStep[] = [
  {
    step: 1,
    phase: "Test Environment & Prerequisite Verification",
    action: "Verify OS runtime, network port availability (TCP/IP), and container/dependency services before installation.",
    command: "docker --version && redis-cli ping || curl -fsSL http://localhost:6379/ping",
    acceptanceCriteria: "Runtime active, Redis responds PONG, target host ports (8000/6379) unoccupied.",
    evidence: "Terminal verification logs confirming healthy host dependencies and zero port conflicts."
  },
  {
    step: 2,
    phase: "Configuration, Secrets & Access Setup",
    action: "Validate environment variables, database connection paths, and secret configuration across Windows/Linux.",
    command: "test -f .env && grep -E '^(JWT_SECRET|ENVIRONMENT)=' .env",
    acceptanceCriteria: "Mandatory config keys initialized with non-default secrets and valid access controls.",
    evidence: "Clean startup configuration parse with zero missing environment warnings."
  },
  {
    step: 3,
    phase: "Containerized Service & Environment Provisioning",
    action: "Provision Docker-based test environments, background workers, and storage layers in isolated networks.",
    command: "docker-compose up -d --build",
    acceptanceCriteria: "All isolated services reach healthy status within 45 seconds.",
    evidence: "'docker-compose ps' confirms 'Up (healthy)' across all configured containers."
  },
  {
    step: 4,
    phase: "Schema Indexing & Responsible AI Grounding",
    action: "Initialize vector collections and ground schema context with authenticated REST endpoints.",
    command: "curl -X POST http://localhost:8000/api/v1/ingest/schema -H 'Authorization: Bearer <TOKEN>'",
    acceptanceCriteria: "Authenticated HTTP 200 response with verified schema document index count.",
    evidence: "Persistent ChromaDB collection confirms active embeddings aligned to schema tables."
  },
  {
    step: 5,
    phase: "Unit & End-to-End Automated Test Suite",
    action: "Execute pytest automation verifying authentication, schema validation, retrieval latency, and forecast bounds.",
    command: "pytest tests/test_integration.py -v",
    acceptanceCriteria: "26/26 assertions pass verifying JWT auth, RAG latency (<200 ms), and bounded forecasts.",
    evidence: "Pytest execution summary showing 26 passed tests with zero regressions."
  }
];

export const rcaDomains: RcaDomain[] = [
  {
    domain: "Deployment & OS Environment",
    symptoms: ["Container startup loops", "Port conflicts (8000/6379)", "Missing Windows/Linux compiler toolchains"],
    triageChecks: [
      "Inspect host socket allocations using 'netstat -ano'",
      "Verify container memory and CPU allocations ('docker stats')",
      "Check native compiler backend availability (e.g., Stan/C++ on Windows)"
    ],
    remediation: "Reallocate conflicting ports in config; implement cross-platform paths and deterministic statistical fallbacks when native compilers are unavailable.",
    caseStudy: "Prophet Stan backend failed in Windows runtime -> Added pre-check routing smoothly to statistical exponential smoothing fallback."
  },
  {
    domain: "Authentication & Access Control",
    symptoms: ["HTTP 401 Unauthorized", "Expired JWT tokens", "Row-Level Security policy blocks"],
    triageChecks: [
      "Validate JWT signature and expiration claims against UTC clock",
      "Verify 'Authorization: Bearer <token>' header and access scopes",
      "Check PostgreSQL Row-Level Security session context variables"
    ],
    remediation: "Enforce authentication test coverage, standardized clock leeway in JWT checks, and tenant-scoped security rules.",
    caseStudy: "Token validation failed under host-client clock drift -> Added 60-second leeway and automated auth pytest coverage."
  },
  {
    domain: "Database & Schema Validation",
    symptoms: ["Empty query payloads", "Schema validation errors", "Null values in time-series data"],
    triageChecks: [
      "Validate API payloads against Pydantic schema contracts",
      "Verify ISO-8601 date formatting ('ds') and foreign key constraints",
      "Run automated SQL data-quality suites against synthetic seed records"
    ],
    remediation: "Enforce referential integrity at the PostgreSQL layer and impute missing time-series intervals before forecasting.",
    caseStudy: "Discontinuous dates in historical sales -> Pipeline automatically filled zero-demand intervals before forecasting."
  },
  {
    domain: "Networking & Configuration",
    symptoms: ["Redis connection timeouts", "Unset .env variables", "Relative static path crashes"],
    triageChecks: [
      "Diff active .env against .env.example configuration templates",
      "Verify TCP/IP, DNS bridge resolution, and HTTP/HTTPS endpoint reachability",
      "Inspect filesystem path resolution independent of working directory"
    ],
    remediation: "Resolve paths relative to module root and enforce fail-fast startup validation with clear diagnostic messages.",
    caseStudy: "App crashed when launched outside project root -> Switched to Path(__file__).resolve().parent and verified cross-OS startup."
  },
  {
    domain: "Application & AI Logic",
    symptoms: ["Intent routing misclassification", "Ungrounded LLM outputs", "Inference latency spikes"],
    triageChecks: [
      "Run pytest assertions against ambiguous natural-language queries",
      "Profile per-stage latency and fallback triggers across edge cases",
      "Verify forecast outputs stay bounded within 95% confidence intervals"
    ],
    remediation: "Pair rule-based intent heuristics with prompt grounding to verified records; apply layer caching and batching.",
    caseStudy: "Query 'top 5 selling SKUs' misclassified -> Added regex pattern r'\\btop\\s+(\\d+\\s+)?selling\\b', restoring accurate intent routing."
  }
];

export const experience = [
  {
    role: "SDE Intern",
    company: "Talencia Global",
    period: "October 2026 – Present",
    focus: "Backend & Database Engineering",
    achievements: [
      "Developed automated SQL data-quality suites validating schema constraints, referential integrity, and synthetic seed data before staging deployments.",
      "Investigated staging and integration failures through systematic troubleshooting across application, database, API, and deployment layers.",
      "Engineered the PostgreSQL layer of a multi-tenant platform with row-level security, constraints, and transactional integrity.",
      "Authored 30 technical dossiers covering requirements, entity state machines, data dictionaries, and privacy controls."
    ]
  },
  {
    role: "Machine Learning Intern",
    company: "ORUS Studio",
    period: "May 2026 – July 2026",
    focus: "Edge Optimization & Field Deployment",
    achievements: [
      "Achieved 94.2% defect classification accuracy on real industrial spool data using an EfficientNet-B0 and OpenCV adaptive thresholding pipeline.",
      "Configured and deployed Docker-based environments for defect inspection pipelines, implementing health checks and deployment runbooks.",
      "Reduced inference latency by 35% through architecture tuning, layer caching, and batching for edge deployments.",
      "Built diagnostic overlays with bounding boxes and defect labels to enable real-time classification verification by quality operators."
    ]
  }
];

export const skillCategories = [
  {
    name: "Programming",
    skills: ["Python", "C++", "JavaScript", "SQL (PostgreSQL)", "Bash", "PowerShell", "Batch Scripting"]
  },
  {
    name: "AI & Machine Learning",
    skills: ["NumPy", "pandas", "scikit-learn", "PyTorch", "OpenCV", "Model Training & Evaluation", "Computer Vision", "NLP", "RAG (ChromaDB)", "Prompt Engineering", "Prophet", "Time-Series Forecasting", "Anomaly Detection", "Data Visualization", "Statistics & Probability"]
  },
  {
    name: "Testing & QA",
    skills: ["Pytest", "Unit & End-to-End Testing", "Test Automation", "SDLC / STLC", "Test Environment Setup & Maintenance", "Data Validation", "Root Cause Analysis", "Acceptance Criteria"]
  },
  {
    name: "Systems & Tools",
    skills: ["Linux", "Windows OS", "Docker", "Docker Compose", "Git", "GitHub Actions", "AWS (basics)", "Environment Configuration", "Deployment Runbooks", "Health Probes", "Virtualization"]
  },
  {
    name: "Networking & Security",
    skills: ["TCP/IP", "DNS", "HTTP / HTTPS", "REST APIs", "Responsible AI", "Row-Level Security", "Access Control", "Privacy Controls", "Authentication Testing"]
  },
  {
    name: "Core CS",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Computer System Architecture", "Operating Systems", "Computer Networks"]
  }
];
