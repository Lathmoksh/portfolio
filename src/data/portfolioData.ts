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
  subtitle: "Software Engineer | AI/ML | Python | Testing & Automation",
  tagline: "B.Tech CSE (AI & ML, CGPA 8.45) student with internship experience in backend/database engineering and machine learning. Skilled in Python, SQL/PostgreSQL, REST APIs (Django, FastAPI), computer vision, RAG applications and automated testing (Pytest).",
  location: "Delhi NCR / Noida, India",
  phone: "+91 6392115469",
  email: "lath.kesavlath.kesav@gmail.com",
  linkedin: "https://www.linkedin.com/in/moksh-lath-7008b4228/",
  github: "https://github.com/Lathmoksh",
  kaggle: "https://www.kaggle.com/mokshlath",
  leetcode: "https://leetcode.com/u/Lathmoksh/",
  resumePath: "/Moksh_Lath_Resume.pdf",
  education: {
    degree: "B.Tech, Computer Science and Engineering (AI & ML)",
    college: "JSS Academy of Technical Education, Noida",
    cgpa: "8.45",
    period: "Expected 2027"
  },
  certifications: [
    "The Ultimate Job Ready Data Science Course – CodeWithHarry",
    "Data Structures & Algorithms – CodeHelp",
    "Data Warehousing – GeeksforGeeks"
  ]
};

export const coreMetrics = [
  { value: "94.2%", label: "CNN Classification Accuracy", subtext: "EfficientNet-B0 + OpenCV on industrial data" },
  { value: "35%", label: "Inference Latency Cut", subtext: "Tuning, caching & batching optimization" },
  { value: "< 200ms", label: "RAG Retrieval Latency", subtext: "ChromaDB retrieval with conversation memory" },
  { value: "26 / 26", label: "Automated Tests", subtext: "Unit & E2E Pytest suites passing" }
];

export const projects: Project[] = [
  {
    id: "inventory-api",
    title: "AI-Powered ERP Intelligence Layer",
    category: "AI & Backend Systems",
    subtitle: "LLM-powered RAG assistant, Prophet forecasting & 26 automated Pytest suites",
    description: "An LLM-powered ERP assistant using Retrieval-Augmented Generation (RAG) with ChromaDB retrieval and conversation memory, answering natural-language queries on inventory, orders and 7-day demand forecasts with sub-200 ms retrieval latency and 26 automated unit/E2E tests.",
    problem: "Enterprise teams face delays querying relational ERP schemas, while ungrounded LLM prompts risk inaccurate answers, authentication gaps, and failures when external APIs are unavailable.",
    solution: "Built an LLM-powered ERP assistant using ChromaDB RAG retrieval and conversation memory for sub-200 ms latency, paired with 26 Pytest unit/E2E tests, Prophet demand forecasting (91.5% accuracy), deterministic offline fallbacks, and Dockerized services.",
    highlights: [
      "Built an LLM-powered ERP assistant using Retrieval-Augmented Generation (RAG) with ChromaDB retrieval and conversation memory, answering natural-language queries on inventory, orders and 7-day demand forecasts with sub-200 ms retrieval latency",
      "Validated the application with 26 automated unit and end-to-end tests (Pytest) covering authentication, schema validation, retrieval latency and forecast bounds",
      "Developed Prophet demand-forecasting pipelines (91.5% accuracy), real-time anomaly detection and deterministic offline fallbacks; containerized services with Docker"
    ],
    metrics: [
      { label: "Retrieval Latency", value: "< 200ms" },
      { label: "Automated Tests", value: "26 / 26 Pytest" },
      { label: "Prophet Accuracy", value: "91.5%" },
      { label: "Deployment", value: "Dockerized" }
    ],
    tags: ["Python", "Django", "FastAPI", "RAG", "ChromaDB", "Prophet", "Pytest", "Docker"],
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
    title: "OMNI-Terminal – AI Financial Analytics Platform",
    category: "Financial Analytics & APIs",
    subtitle: "XGBoost forecasting, NLP sentiment, 50+ Django REST streams, Redis & Next.js",
    description: "AI financial analytics platform combining XGBoost forecasting, NLP sentiment analysis and technical indicators into a multi-model stock analytics workflow, backed by Django REST APIs, Redis caching, background workers and a decoupled Next.js + Tailwind CSS frontend.",
    problem: "Financial and quantitative workflows need unified analytics across live market feeds, NLP sentiment, and technical indicators without sacrificing API responsiveness.",
    solution: "Combined XGBoost forecasting, NLP sentiment analysis and technical indicators into a multi-model workflow exposed via Django REST APIs serving 50+ real-time data streams with sub-second processing latency, Redis caching and background workers behind a decoupled Next.js frontend.",
    highlights: [
      "Combined XGBoost forecasting, NLP sentiment analysis and technical indicators into a multi-model stock analytics workflow",
      "Built Django REST APIs serving 50+ real-time data streams with sub-second processing latency, using Redis caching and background workers behind a decoupled Next.js frontend"
    ],
    metrics: [
      { label: "Real-Time Streams", value: "50+" },
      { label: "Processing Latency", value: "< 1 second" },
      { label: "Workflow", value: "XGBoost + NLP" },
      { label: "Stack", value: "DRF + Redis + Next.js" }
    ],
    tags: ["Python", "Django REST Framework", "XGBoost", "NLP", "Next.js", "Redis", "Tailwind CSS"],
    githubUrl: "https://github.com/Lathmoksh/OMNI-Terminal"
  },
  {
    id: "prototype-pipeline",
    title: "Industrial CNN Vision & Microservice Pipeline",
    category: "Computer Vision & Edge",
    subtitle: "EfficientNet-B0 + OpenCV (94.2% accuracy), 35% latency cut & Dockerized microservices",
    description: "End-to-end computer vision pipeline built with custom CNN models (EfficientNet-B0) and OpenCV preprocessing for real-world industrial data, covering preprocessing, augmentation, training, validation, inference, health checks and Dockerized deployment runbooks.",
    problem: "Real-world industrial vision inspection requires high classification accuracy under varied visual conditions while keeping inference latency low and reliable across production microservice deployments.",
    solution: "Designed custom CNN models (EfficientNet-B0) with OpenCV preprocessing (94.2% accuracy), cut inference latency by 35% via hyperparameter tuning, architecture optimization, layer caching and batching, and deployed Dockerized microservices with health checks and runbooks.",
    highlights: [
      "Designed and trained custom CNN models (EfficientNet-B0) with an OpenCV preprocessing pipeline, reaching 94.2% classification accuracy on real-world industrial data; built end-to-end pipelines for preprocessing, augmentation, training, validation and inference",
      "Cut inference latency by 35% and raised throughput through hyperparameter tuning, architecture optimization, layer caching and batching",
      "Deployed Dockerized microservices with health checks and deployment runbooks, working with software engineers through Git-based workflows and model versioning"
    ],
    metrics: [
      { label: "Classification", value: "94.2% Accuracy" },
      { label: "Latency Cut", value: "35% Lower" },
      { label: "Architecture", value: "EfficientNet-B0 + OpenCV" },
      { label: "Deployment", value: "Docker + Runbooks" }
    ],
    tags: ["PyTorch", "TensorFlow", "OpenCV", "EfficientNet-B0", "Docker", "Python"],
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
      "Engineered the PostgreSQL layer of a multi-tenant job-portal platform (job listings, application workflows) with row-level security, constraints and transactional integrity.",
      "Developed automated SQL data-quality suites validating schema constraints, referential integrity and seed data before staging deployments.",
      "Troubleshot staging and integration failures across application, database, API and deployment layers.",
      "Authored 30 technical dossiers covering requirements, entity state machines, data dictionaries and privacy controls."
    ]
  },
  {
    role: "Machine Learning Intern",
    company: "ORUS Studio",
    period: "May 2026 – July 2026",
    focus: "Computer Vision / Deep Learning",
    achievements: [
      "Designed and trained custom CNN models (EfficientNet-B0) with an OpenCV preprocessing pipeline, reaching 94.2% classification accuracy on real-world industrial data; built end-to-end pipelines for preprocessing, augmentation, training, validation and inference.",
      "Cut inference latency by 35% and raised throughput through hyperparameter tuning, architecture optimization, layer caching and batching.",
      "Deployed Dockerized microservices with health checks and deployment runbooks, working with software engineers through Git-based workflows and model versioning."
    ]
  }
];

export const skillCategories = [
  {
    name: "Programming & Core CS",
    skills: ["Python (primary)", "C++", "JavaScript", "SQL", "Bash", "Data Structures & Algorithms", "OOP", "Operating Systems", "Computer Networks"]
  },
  {
    name: "AI & ML",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "OpenCV", "CNNs", "Computer Vision", "NLP", "RAG", "ChromaDB", "Prophet", "Time-Series Forecasting", "Anomaly Detection", "Model Training & Evaluation"]
  },
  {
    name: "Backend & APIs",
    skills: ["Django", "Django REST Framework", "FastAPI", "Flask", "REST APIs", "Next.js", "Tailwind CSS"]
  },
  {
    name: "Databases & Security",
    skills: ["PostgreSQL", "SQL", "Redis", "ChromaDB", "Schema Design", "Row-Level Security", "DBMS"]
  },
  {
    name: "Testing & QA",
    skills: ["Pytest", "Selenium", "Playwright", "Unit & End-to-End Testing", "Test Automation", "API Testing", "Data Validation", "Root Cause Analysis", "SDLC/STLC"]
  },
  {
    name: "Tools & Cloud",
    skills: ["Git", "GitHub Actions", "CI/CD", "Docker", "Docker Compose", "AWS", "Linux"]
  }
];
