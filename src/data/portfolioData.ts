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
  title: "ML Engineer · Model Training & CV",
  subtitle: "Machine Learning Engineer | Model Training & Evaluation | Computer Vision",
  tagline: "AI/ML engineer (B.Tech CSE, AI & ML, CGPA 8.45) who trains and evaluates models end to end, from data pipelines and tuning to measurable accuracy and latency gains. Looking to apply this experimental rigor to LLM training and evaluation.",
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
  { value: "94.2%", label: "CNN Classification Accuracy", subtext: "Custom CNN models for CLI Tips identification" },
  { value: "35%", label: "Inference Latency Cut", subtext: "Hyperparameter tuning & architecture optimization" },
  { value: "< 200ms", label: "RAG Response Latency", subtext: "ChromaDB retrieval with conversation memory" },
  { value: "91.5%", label: "Forecast Accuracy", subtext: "Prophet demand-forecasting & anomaly pipelines" }
];

export const projects: Project[] = [
  {
    id: "inventory-api",
    title: "AI-Powered ERP Intelligence Layer (RAG)",
    category: "AI & Backend Systems",
    subtitle: "ChromaDB RAG assistant, conversation memory, Prophet forecasting & Docker",
    description: "A Generative AI assistant for ERP data using Retrieval-Augmented Generation (RAG) over a ChromaDB vector store, paired with multi-turn conversation memory, Prophet demand-forecasting pipelines, and real-time anomaly detection.",
    problem: "Enterprise teams face delays querying relational ERP schemas, while multi-turn operational queries require grounded vector retrieval, low latency, and reliable forecasting and anomaly detection.",
    solution: "Built a Django/FastAPI Generative AI assistant retrieving context from ChromaDB with conversation memory for sub-200 ms multi-turn queries, alongside Prophet forecasting (91.5% accuracy) and Dockerized services.",
    highlights: [
      "Built a Generative AI assistant for ERP data using Retrieval-Augmented Generation (RAG): relevant context is retrieved from a ChromaDB vector store and used to generate grounded answers to user queries",
      "Added conversation memory and context-aware retrieval for multi-turn queries, achieving sub-200 ms response latency",
      "Developed demand-forecasting pipelines with Prophet (91.5% accuracy) and automated real-time anomaly detection on manufacturing data",
      "Containerized the Django and FastAPI backend services with Docker for scalable deployment"
    ],
    metrics: [
      { label: "Response Latency", value: "< 200ms" },
      { label: "Prophet Accuracy", value: "91.5%" },
      { label: "Retrieval Mode", value: "Multi-Turn RAG" },
      { label: "Deployment", value: "Dockerized" }
    ],
    tags: ["Python", "Django", "FastAPI", "RAG", "ChromaDB", "Prophet", "Docker"],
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
    subtitle: "XGBoost stock forecasting, NLP sentiment analysis & 50+ real-time Django REST streams",
    description: "AI financial analytics platform combining XGBoost-based ML forecasting, NLP sentiment analysis, and technical indicators into a multi-model analytics workflow backed by Django REST APIs and Tailwind CSS.",
    problem: "Financial and quantitative workflows need unified analytics across live market feeds, NLP news sentiment, and technical indicators without sacrificing API responsiveness.",
    solution: "Combined XGBoost-based ML forecasting with technical indicators and an NLP sentiment-analysis layer into a cohesive workflow exposed through Django REST APIs serving 50+ real-time data streams with sub-second latency.",
    highlights: [
      "Combined XGBoost-based ML forecasting with technical indicators into a multi-model analytics workflow for stock analysis",
      "Added an NLP sentiment-analysis layer so market sentiment is analysed alongside price-based signals",
      "Built Django REST APIs serving 50+ real-time data streams with sub-second processing latency"
    ],
    metrics: [
      { label: "Real-Time Streams", value: "50+" },
      { label: "Processing Latency", value: "< 1 second" },
      { label: "Workflow", value: "XGBoost + NLP" },
      { label: "Backend", value: "Django REST" }
    ],
    tags: ["Python", "XGBoost", "NLP", "Time-Series Forecasting", "Django REST Framework", "Tailwind CSS"],
    githubUrl: "https://github.com/Lathmoksh/OMNI-Terminal"
  },
  {
    id: "prototype-pipeline",
    title: "Industrial CNN Vision & Microservice Pipeline",
    category: "Computer Vision & Edge",
    subtitle: "Custom CNNs (94.2% accuracy), end-to-end Python pipelines & Dockerized microservices",
    description: "End-to-end computer vision pipeline built with custom CNN models for real-world industrial classification, covering preprocessing, augmentation, training, validation, evaluation, and Dockerized microservice integration.",
    problem: "Real-world industrial vision inspection requires high classification accuracy under varied visual conditions while keeping inference latency low enough for production microservices.",
    solution: "Designed and trained custom CNN models (94.2% accuracy) with hyperparameter tuning and architecture optimization (cutting latency by 35%), packaged into Dockerized microservices with model versioning.",
    highlights: [
      "Designed and trained custom CNNs for CLI Tips identification, reaching 94.2% accuracy on real-world data by iterating on architecture and hyperparameters",
      "Built versioned end-to-end pipelines covering preprocessing, augmentation, training, validation, evaluation, and inference",
      "Cut inference latency by 35% and raised throughput through tuning and architecture optimization",
      "Deployed models as Dockerized microservices with software engineers using Git-based workflows"
    ],
    metrics: [
      { label: "Classification", value: "94.2% Accuracy" },
      { label: "Latency Cut", value: "35% Lower" },
      { label: "Pipeline", value: "End-to-End Python" },
      { label: "Deployment", value: "Docker + Git" }
    ],
    tags: ["PyTorch", "TensorFlow", "CNNs", "Computer Vision", "Docker", "Python"],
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
    period: "Oct 2026 – Present",
    focus: "Backend & Database Engineering",
    achievements: [
      "Own the database layer of a job-portal platform: schema design and backend data flows for job listings and application workflows.",
      "Debug data-handling and application-logic issues, validating data consistency and reliable behavior."
    ]
  },
  {
    role: "Machine Learning Intern",
    company: "ORUS Studio",
    period: "May 2026 – Jul 2026",
    focus: "Computer Vision / Deep Learning",
    achievements: [
      "Designed and trained custom CNNs for CLI Tips identification, reaching 94.2% accuracy on real-world data by iterating on architecture and hyperparameters.",
      "Built versioned end-to-end pipelines covering preprocessing, augmentation, training, validation, evaluation, and inference.",
      "Cut inference latency by 35% and raised throughput through tuning and architecture optimization.",
      "Deployed models as Dockerized microservices with software engineers using Git-based workflows."
    ]
  }
];

export const skillCategories = [
  {
    name: "Model Training & Evaluation",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "XGBoost", "Hyperparameter Tuning", "Validation & Evaluation", "Inference Optimization", "Model Versioning"]
  },
  {
    name: "LLMs & GenAI",
    skills: ["Retrieval-Augmented Generation (RAG)", "ChromaDB", "Context-Aware Retrieval", "Conversation Memory"]
  },
  {
    name: "Computer Vision & ML",
    skills: ["Custom CNNs", "Computer Vision", "NLP", "Time-Series Forecasting (Prophet)", "Anomaly Detection"]
  },
  {
    name: "Programming",
    skills: ["Python (primary)", "C++", "SQL", "JavaScript", "OOP", "Data Structures & Algorithms"]
  },
  {
    name: "Backend & Databases",
    skills: ["FastAPI", "Django", "Django REST Framework", "PostgreSQL", "Redis", "ChromaDB", "Tailwind CSS"]
  },
  {
    name: "Tools & Cloud",
    skills: ["Docker", "Git", "GitHub Actions", "AWS", "Linux"]
  }
];
