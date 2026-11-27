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
  title: "Software & Machine Learning Engineer",
  tagline: "Software and Machine Learning Engineer building reliable backend architectures, enterprise RAG pipelines, and production data systems.",
  location: "Delhi NCR / Noida, India",
  email: "lath.kesavlath.kesav@gmail.com",
  linkedin: "https://www.linkedin.com/in/moksh-lath-7008b4228/",
  github: "https://github.com/Lathmoksh",
  resumePath: "/Moksh_Lath_Resume.pdf",
  education: {
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    college: "JSS Academy of Technical Education, Noida",
    cgpa: "8.45 / 10",
    period: "2023 – 2027"
  }
};

export const coreMetrics = [
  { value: "94.2%", label: "Model Accuracy", subtext: "Custom CNNs on real-world industrial data" },
  { value: "35%", label: "Latency Reduction", subtext: "Inference optimization & model versioning" },
  { value: "< 200ms", label: "Retrieval Latency", subtext: "Vector search & schema-grounded RAG" },
  { value: "30+", label: "Engineering Dossiers", subtext: "PostgreSQL 16 schemas, dictionaries & tests" }
];

export const projects: Project[] = [
  {
    id: "inventory-api",
    title: "AI-Powered ERP Intelligence Layer",
    category: "AI & Backend Systems",
    subtitle: "Natural language query engine & SKU-level demand forecasting service",
    description: "A production FastAPI microservice built on top of manufacturing ERP databases. Combines schema-grounded retrieval-augmented generation (RAG) with automated 7-day SKU demand forecasting.",
    problem: "Enterprise supply chain teams face delays querying complex multi-table ERP schemas (sales, inventory, tasks, commissions) to monitor stock levels and forecast demand.",
    solution: "Designed an asynchronous service integrating ChromaDB vector search with Prophet and statistical exponential smoothing, supported by automated anomaly detection.",
    highlights: [
      "Containerized deployment with Docker, docker-compose, and pre-flight health endpoints (/api/v1/health)",
      "Strict input sanitization, JWT authentication, and role-based data filtering",
      "Robust offline fallback executing statistical time-series forecasting and structured ERP summaries without external API calls",
      "Automated test coverage with 26 unit and end-to-end integration tests (pytest)"
    ],
    metrics: [
      { label: "Query Latency", value: "< 200ms" },
      { label: "Forecast Horizon", value: "7 Days" },
      { label: "Confidence Interval", value: "95%" },
      { label: "Integration Tests", value: "26 / 26" }
    ],
    tags: ["Python", "FastAPI", "RAG", "ChromaDB", "Prophet", "Docker", "Redis", "pytest"],
    githubUrl: "https://github.com/Lathmoksh/inventory-api"
  },
  {
    id: "talencia-documentary",
    title: "Talentra Enterprise Platform Architecture",
    category: "Data Platforms & Engineering",
    subtitle: "Enterprise Data-Driven Development Lifecycle & PostgreSQL 16 Specifications",
    description: "Comprehensive 30-dossier enterprise specification and testing harness covering physical schema design, row-level security (RLS), data dictionaries, and automated data quality validation.",
    problem: "Large-scale workforce management platforms experience data drift, constraint violations, and migration failures when scaled without formal data dictionaries and automated validation suites.",
    solution: "Authored end-to-end database architecture documentation for Northbridge Workforce Systems, featuring physical ER diagrams, entity lifecycle state machines, and automated SQL verification suites.",
    highlights: [
      "Structured 30 engineering dossiers covering requirements, volumetric profiles, and data privacy controls",
      "Authored automated SQL test suites verifying schema constraints, referential integrity, and edge cases",
      "Implemented PostgreSQL 16 physical modeling using Tiered NVMe indexing and GiST Exclusion constraints",
      "Created repeatable synthetic data seeding pipelines for high-volume load testing"
    ],
    metrics: [
      { label: "Documentation", value: "30 Dossiers" },
      { label: "Database Engine", value: "PostgreSQL 16" },
      { label: "Data Quality", value: "Automated Suites" },
      { label: "Access Control", value: "Row-Level Security" }
    ],
    tags: ["PostgreSQL 16", "Database Design", "Data Governance", "PL/pgSQL", "Data Dictionaries", "ETL"],
    githubUrl: "https://github.com/Lathmoksh/Talencia_documentary"
  },
  {
    id: "omni-terminal",
    title: "OMNI-Terminal Analytics Platform",
    category: "Financial Analytics & APIs",
    subtitle: "Multi-asset market analytics terminal & NLP news sentiment engine",
    description: "Financial analytics platform integrating live market data APIs, time-series forecasting, and FinBERT news sentiment scoring across a decoupled microservice architecture.",
    problem: "Financial analysts require unified real-time visibility across price trends, news sentiment, and alternative datasets without managing disparate dashboards.",
    solution: "Engineered a reactive web interface using Next.js paired with a Django REST backend orchestrating independent ML inference workers.",
    highlights: [
      "Decoupled asynchronous worker architecture isolating ML inference tasks from customer-facing API routes",
      "Combined FinBERT NLP sentiment scoring with time-series indicators into a unified scoring feed",
      "Integrated multi-asset market data feeds and news sentiment with sub-second dashboard rendering",
      "Implemented model caching and resilient error handling for consistent uptime"
    ],
    metrics: [
      { label: "Market Feeds", value: "Multi-Asset" },
      { label: "API Latency", value: "< 1 second" },
      { label: "NLP Models", value: "FinBERT" },
      { label: "Architecture", value: "Microservices" }
    ],
    tags: ["Next.js", "Django REST", "TypeScript", "Python", "FinBERT", "Time-Series", "Tailwind CSS"],
    githubUrl: "https://github.com/Lathmoksh/OMNI-Terminal"
  },
  {
    id: "prototype-pipeline",
    title: "Hybrid Defect Detection Pipeline",
    category: "Computer Vision & Edge",
    subtitle: "EfficientNet-B0 and adaptive computer vision safeguards for industrial inspection",
    description: "An automated computer vision runtime pipeline designed to identify defect classes ('skipping' and 'gooping') on multi-spool winding machines using deep learning combined with OpenCV verification.",
    problem: "Varying industrial lighting and contrast shifts frequently cause false alarms in pure neural network classifiers deployed on manufacturing floors.",
    solution: "Constructed an override decision engine combining PyTorch EfficientNet-B0 inference with OpenCV adaptive Otsu thresholding and consecutive spacing validation.",
    highlights: [
      "Low-exposure safeguards that bypass heuristic checks and prioritize model weights in low-light conditions",
      "Adaptive lane segmentation dynamically handling up to 10-lane spool configurations",
      "Generates annotated diagnostic evidence output images with defect bounding boxes for automated quality auditing",
      "Optimized inference throughput and reduced latency by 35% via batching and architecture tuning"
    ],
    metrics: [
      { label: "Classification", value: "94.2% Accuracy" },
      { label: "Latency Cut", value: "35% Lower" },
      { label: "Segmentation", value: "10-Lane Auto" },
      { label: "Framework", value: "PyTorch + OpenCV" }
    ],
    tags: ["PyTorch", "OpenCV", "EfficientNet", "Computer Vision", "NumPy", "Python"],
    githubUrl: "https://github.com/Lathmoksh/prototype_pipeline"
  }
];

export const runbookSteps: RunbookStep[] = [
  {
    step: 1,
    phase: "Environment & Prerequisite Verification",
    action: "Verify container runtime, network accessibility, and dependency services.",
    command: "docker --version && redis-cli ping || curl -fsSL http://localhost:6379/ping",
    acceptanceCriteria: "Docker 20.10+ active, Redis ping returns PONG, application ports unoccupied.",
    evidence: "stdout logs confirming system dependencies and zero port collisions."
  },
  {
    step: 2,
    phase: "Configuration & Environment Setup",
    action: "Validate environment variables, database connections, and secret entropy.",
    command: "test -f .env && grep -E '^(JWT_SECRET|ENVIRONMENT)=' .env",
    acceptanceCriteria: "Mandatory configuration variables defined with valid encryption secrets.",
    evidence: "Zero validation warnings on configuration parse."
  },
  {
    step: 3,
    phase: "Containerized Service Orchestration",
    action: "Start API gateways, background workers, and persistent stores in detached mode.",
    command: "docker-compose up -d --build",
    acceptanceCriteria: "All services report healthy status within 45 seconds.",
    evidence: "'docker-compose ps' reports status 'Up (healthy)' across all containers."
  },
  {
    step: 4,
    phase: "Schema & Vector Indexing",
    action: "Initialize vector database collections and populate schema embeddings.",
    command: "curl -X POST http://localhost:8000/api/v1/ingest/schema -H 'Authorization: Bearer <TOKEN>'",
    acceptanceCriteria: "HTTP 200 response with verified document indexing count.",
    evidence: "ChromaDB persistent collection SQLite confirms active embeddings and indices."
  },
  {
    step: 5,
    phase: "End-to-End Validation & Smoke Test",
    action: "Run automated test suite verifying endpoints, connectors, and output integrity.",
    command: "pytest tests/test_integration.py -v",
    acceptanceCriteria: "All 26 test assertions pass with sub-200ms latency and non-negative forecast intervals.",
    evidence: "Pytest summary output showing 26 passed tests with zero regressions."
  }
];

export const rcaDomains: RcaDomain[] = [
  {
    domain: "Environment & Operating System",
    symptoms: ["Container startup loops", "Port conflicts (8000/6379)", "Missing native compiler toolchains"],
    triageChecks: [
      "Inspect host socket allocations using 'netstat -ano'",
      "Verify container memory and CPU limits ('docker stats')",
      "Verify compiler backend availability (e.g., Stan/C++)"
    ],
    remediation: "Reallocate ports in configuration; enable graceful statistical fallbacks when native compilers are unavailable.",
    caseStudy: "Prophet backend unavailable in minimal Windows runtimes -> Automatically routed to statistical exponential smoothing without user disruption."
  },
  {
    domain: "Access & Authentication",
    symptoms: ["HTTP 401 Unauthorized", "Expired JWT tokens", "Database connection pool exhaustion"],
    triageChecks: [
      "Inspect token expiration claims against UTC timestamp",
      "Verify Authorization header format 'Bearer <token>'",
      "Examine database connection pool metrics"
    ],
    remediation: "Implement automated token refresh; configure connection pool recycle timeouts to prevent starvation.",
    caseStudy: "Client queries failing with 401 -> Traced to clock skew between host and client; incorporated 60-second leeway in verification logic."
  },
  {
    domain: "Data & Schema Consistency",
    symptoms: ["Empty result payloads", "Pydantic validation errors", "Unexpected null values in time-series"],
    triageChecks: [
      "Validate input schemas against Pydantic models",
      "Verify date formatting conforms to ISO-8601 ('ds')",
      "Execute automated schema coverage test suites"
    ],
    remediation: "Apply schema reconciliation rules and date imputation for missing records prior to processing.",
    caseStudy: "Discontinuous timestamps in sales data -> Pipeline automatically filled zero-demand intervals using continuous date ranges."
  },
  {
    domain: "Configuration & Services",
    symptoms: ["Redis connection timeouts", "Unset environment variables", "Model provider mismatch"],
    triageChecks: [
      "Compare active .env against .env.example specifications",
      "Verify REDIS_URL syntax and credentials",
      "Inspect configured LLM provider fallback logic"
    ],
    remediation: "Implement strict startup validation with informative error messages for missing parameters.",
    caseStudy: "Redis unreachable on startup -> Application logged informative warning and gracefully bypassed to in-memory caching."
  },
  {
    domain: "Application & Model Logic",
    symptoms: ["NLP intent misclassification", "Division by zero in metrics", "Inference latency spikes"],
    triageChecks: [
      "Execute unit test suite against ambiguous query strings",
      "Profile per-stage execution times with timers",
      "Inspect boundary edge cases with sparse data"
    ],
    remediation: "Deploy regex heuristics and expanded keyword stems; optimize batch sizes and layer caching.",
    caseStudy: "Query 'top 5 selling SKUs' misclassified -> Added regex pattern r'\\btop\\s+\\d*\\s*selling\\b', restoring high-confidence intent routing."
  }
];

export const experience = [
  {
    role: "Machine Learning Intern",
    company: "ORUS Studio",
    period: "May 2026 – July 2026",
    focus: "Computer Vision / Deep Learning / Containerized Services",
    achievements: [
      "Designed and trained custom CNN models for industrial defect identification, achieving 94.2% classification accuracy on real-world data.",
      "Built end-to-end computer vision pipelines covering preprocessing, augmentation, training, validation, and inference.",
      "Optimized model architectures and hyperparameters to reduce inference latency by 35% and increase prediction throughput.",
      "Packaged trained models into containerized (Docker) microservices for deployment within team engineering workflows."
    ]
  },
  {
    role: "SDE Intern",
    company: "Talencia Global",
    period: "October 2026 – Present",
    focus: "Backend & Database Engineering",
    achievements: [
      "Engineered the database layer of a multi-tenant platform: schema design, row-level security, and backend data flows.",
      "Investigated data-handling and application-logic issues, ensuring data consistency and reliable pipeline behavior.",
      "Authored extensive engineering specifications (DDDL), data dictionaries, and automated test suites for data quality."
    ]
  }
];

export const skillCategories = [
  {
    name: "Languages & Frameworks",
    skills: ["Python", "FastAPI", "Django REST Framework", "C++", "SQL (PostgreSQL)", "JavaScript / TypeScript", "React"]
  },
  {
    name: "Machine Learning & AI",
    skills: ["RAG Architecture", "Time-Series (Prophet, Statsmodels)", "PyTorch", "TensorFlow", "OpenCV", "ChromaDB", "NLP / SentenceTransformers", "Anomaly Detection"]
  },
  {
    name: "Data & Systems Engineering",
    skills: ["PostgreSQL 16", "Database Design", "Row-Level Security (RLS)", "Data Dictionaries", "Redis Cache", "Celery", "Data Warehousing Fundamentals"]
  },
  {
    name: "Deployment & Operations",
    skills: ["Docker & Docker Compose", "Linux / Shell Scripting", "Git & GitHub Actions", "Deployment Runbooks", "Root Cause Analysis (RCA)", "Acceptance Testing (pytest)"]
  }
];
