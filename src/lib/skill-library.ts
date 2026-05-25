export interface SkillEntry {
  keywords: string[];
  category: string;
}

export const SKILL_LIBRARY: Record<string, SkillEntry> = {
  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Software Engineering & Development
  // ═══════════════════════════════════════════════════════════════
  "JavaScript": { keywords: ["javascript", "js", "ecmascript", "es6", "es2015", "es2020", "vanilla js"], category: "Tech" },
  "TypeScript": { keywords: ["typescript", "ts", "typed javascript", "tsc"], category: "Tech" },
  "Python": { keywords: ["python", "py", "python3", "cpython", "pypy"], category: "Tech" },
  "Java": { keywords: ["java", "jdk", "jre", "jvm", "openjdk"], category: "Tech" },
  "C#": { keywords: ["c#", "csharp", "c sharp", ".net", "dotnet"], category: "Tech" },
  "C++": { keywords: ["c++", "cpp", "cplusplus"], category: "Tech" },
  "C": { keywords: [" c ", "c language", "c programming", "ansi c"], category: "Tech" },
  "Go": { keywords: ["golang", "go language", "go programming"], category: "Tech" },
  "Rust": { keywords: ["rust", "rustlang", "cargo rust"], category: "Tech" },
  "Ruby": { keywords: ["ruby", "ruby language", "cruby"], category: "Tech" },
  "PHP": { keywords: ["php", "php7", "php8", "laravel", "symfony"], category: "Tech" },
  "Swift": { keywords: ["swift", "swiftui", "swift language"], category: "Tech" },
  "Kotlin": { keywords: ["kotlin", "kotlin language", "kotlinx"], category: "Tech" },
  "Scala": { keywords: ["scala", "scala language", "scalaz"], category: "Tech" },
  "R": { keywords: ["r programming", "r language", "r studio", "rstudio", "cran"], category: "Tech" },
  "MATLAB": { keywords: ["matlab", "simulink", "mathworks"], category: "Tech" },
  "Shell Scripting": { keywords: ["bash", "shell", "zsh", "shell scripting", "sh", "powershell", "cmdlet"], category: "Tech" },
  "SQL": { keywords: ["sql", "structured query language", "plsql", "pl/sql", "tsql", "t-sql"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Frontend Frameworks & Libraries
  // ═══════════════════════════════════════════════════════════════
  "React": { keywords: ["react", "reactjs", "react.js", "react hooks", "jsx", "react native"], category: "Tech" },
  "Angular": { keywords: ["angular", "angularjs", "angular 2", "angular cli", "rxjs angular"], category: "Tech" },
  "Vue.js": { keywords: ["vue", "vuejs", "vue.js", "vuex", "nuxt", "nuxtjs"], category: "Tech" },
  "Svelte": { keywords: ["svelte", "sveltekit", "svelte kit"], category: "Tech" },
  "Next.js": { keywords: ["next.js", "nextjs", "next js", "vercel next"], category: "Tech" },
  "Remix": { keywords: ["remix", "remix run", "remix framework"], category: "Tech" },
  "Astro": { keywords: ["astro", "astro framework", "astro build"], category: "Tech" },
  "jQuery": { keywords: ["jquery", "jquery ui", "jquery mobile"], category: "Tech" },
  "Bootstrap": { keywords: ["bootstrap", "bootstrap 5", "twitter bootstrap"], category: "Tech" },
  "Tailwind CSS": { keywords: ["tailwind", "tailwindcss", "tailwind css"], category: "Tech" },
  "Sass/SCSS": { keywords: ["sass", "scss", "css preprocessor"], category: "Tech" },
  "CSS": { keywords: ["css", "css3", "cascading style sheets", "flexbox", "css grid"], category: "Tech" },
  "HTML": { keywords: ["html", "html5", "semantic html", "web markup"], category: "Tech" },
  "WebAssembly": { keywords: ["webassembly", "wasm", "web assembly"], category: "Tech" },
  "Three.js": { keywords: ["three.js", "threejs", "webgl", "3d web"], category: "Tech" },
  "D3.js": { keywords: ["d3", "d3.js", "d3js", "data driven documents"], category: "Tech" },
  "Material UI": { keywords: ["material ui", "mui", "material design"], category: "Tech" },
  "Chakra UI": { keywords: ["chakra ui", "chakra"], category: "Tech" },
  "Storybook": { keywords: ["storybook", "component library", "design system storybook"], category: "Tech" },
  "Webpack": { keywords: ["webpack", "webpack 5", "module bundler"], category: "Tech" },
  "Vite": { keywords: ["vite", "vitejs", "vite build"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Backend & Server
  // ═══════════════════════════════════════════════════════════════
  "Node.js": { keywords: ["node", "nodejs", "node.js", "express", "expressjs", "koa", "fastify"], category: "Tech" },
  "Django": { keywords: ["django", "django rest", "drf", "django framework"], category: "Tech" },
  "Flask": { keywords: ["flask", "flask api", "flask framework"], category: "Tech" },
  "FastAPI": { keywords: ["fastapi", "fast api"], category: "Tech" },
  "Spring Boot": { keywords: ["spring boot", "spring framework", "spring mvc", "spring cloud"], category: "Tech" },
  "ASP.NET": { keywords: ["asp.net", "aspnet", "asp.net core", "blazor"], category: "Tech" },
  "Ruby on Rails": { keywords: ["rails", "ruby on rails", "ror"], category: "Tech" },
  "GraphQL": { keywords: ["graphql", "graph ql", "apollo graphql", "hasura"], category: "Tech" },
  "REST API": { keywords: ["rest", "restful", "rest api", "restful api", "api design", "api development"], category: "Tech" },
  "gRPC": { keywords: ["grpc", "protocol buffers", "protobuf"], category: "Tech" },
  "Microservices": { keywords: ["microservices", "micro services", "service mesh", "service oriented"], category: "Tech" },
  "Serverless": { keywords: ["serverless", "lambda", "aws lambda", "cloud functions", "azure functions"], category: "Tech" },
  "WebSocket": { keywords: ["websocket", "websockets", "socket.io", "real-time communication"], category: "Tech" },
  "Message Queues": { keywords: ["rabbitmq", "kafka", "apache kafka", "activemq", "message queue", "event streaming", "pulsar", "nats"], category: "Tech" },
  "Nginx": { keywords: ["nginx", "reverse proxy", "load balancer nginx"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Databases
  // ═══════════════════════════════════════════════════════════════
  "PostgreSQL": { keywords: ["postgresql", "postgres", "psql", "pg"], category: "Tech" },
  "MySQL": { keywords: ["mysql", "mariadb", "mysql database"], category: "Tech" },
  "MongoDB": { keywords: ["mongodb", "mongo", "mongoose", "nosql mongo"], category: "Tech" },
  "Redis": { keywords: ["redis", "redis cache", "redis cluster"], category: "Tech" },
  "Elasticsearch": { keywords: ["elasticsearch", "elastic search", "elk stack", "opensearch"], category: "Tech" },
  "SQLite": { keywords: ["sqlite", "sqlite3"], category: "Tech" },
  "Oracle DB": { keywords: ["oracle", "oracle db", "oracle database", "plsql oracle"], category: "Tech" },
  "SQL Server": { keywords: ["sql server", "mssql", "microsoft sql server", "ssms"], category: "Tech" },
  "Cassandra": { keywords: ["cassandra", "apache cassandra", "cql"], category: "Tech" },
  "DynamoDB": { keywords: ["dynamodb", "dynamo db", "aws dynamodb"], category: "Tech" },
  "Neo4j": { keywords: ["neo4j", "graph database", "cypher query"], category: "Tech" },
  "Firebase": { keywords: ["firebase", "firestore", "firebase realtime", "firebase auth"], category: "Tech" },
  "Supabase": { keywords: ["supabase", "supabase db"], category: "Tech" },
  "Prisma": { keywords: ["prisma", "prisma orm", "prisma client"], category: "Tech" },
  "Database Design": { keywords: ["database design", "schema design", "data modeling", "erd", "entity relationship", "normalization"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Cloud & Infrastructure
  // ═══════════════════════════════════════════════════════════════
  "AWS": { keywords: ["aws", "amazon web services", "ec2", "s3", "rds", "cloudfront", "ecs", "eks", "fargate", "sagemaker"], category: "Tech" },
  "Azure": { keywords: ["azure", "microsoft azure", "azure devops", "azure cloud"], category: "Tech" },
  "Google Cloud": { keywords: ["gcp", "google cloud", "google cloud platform", "bigquery", "cloud run"], category: "Tech" },
  "Docker": { keywords: ["docker", "dockerfile", "docker compose", "containerization", "container"], category: "Tech" },
  "Kubernetes": { keywords: ["kubernetes", "k8s", "kubectl", "helm", "k8s cluster", "orchestration"], category: "Tech" },
  "Terraform": { keywords: ["terraform", "infrastructure as code", "iac", "hcl", "terraform cloud"], category: "Tech" },
  "Ansible": { keywords: ["ansible", "ansible playbook", "ansible tower"], category: "Tech" },
  "CI/CD": { keywords: ["ci/cd", "cicd", "continuous integration", "continuous delivery", "continuous deployment", "pipeline"], category: "Tech" },
  "Jenkins": { keywords: ["jenkins", "jenkins pipeline", "jenkinsfile"], category: "Tech" },
  "GitHub Actions": { keywords: ["github actions", "gh actions", "github workflow"], category: "Tech" },
  "GitLab CI": { keywords: ["gitlab ci", "gitlab pipeline", "gitlab runner"], category: "Tech" },
  "Linux": { keywords: ["linux", "ubuntu", "centos", "rhel", "debian", "fedora", "linux administration"], category: "Tech" },
  "Networking": { keywords: ["tcp/ip", "dns", "http", "https", "networking", "network protocols", "vpn", "firewall", "load balancing"], category: "Tech" },
  "Monitoring": { keywords: ["monitoring", "prometheus", "grafana", "datadog", "new relic", "observability", "apm"], category: "Tech" },
  "Logging": { keywords: ["logging", "log management", "elk", "splunk", "logstash", "fluentd"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — DevOps & Version Control
  // ═══════════════════════════════════════════════════════════════
  "Git": { keywords: ["git", "github", "gitlab", "bitbucket", "version control", "git flow", "git branching"], category: "Tech" },
  "DevOps": { keywords: ["devops", "dev ops", "site reliability", "sre", "platform engineering"], category: "Tech" },
  "Agile": { keywords: ["agile", "scrum", "kanban", "sprint", "agile methodology", "agile development", "user stories"], category: "Tech" },
  "Testing": { keywords: ["unit testing", "integration testing", "e2e testing", "test automation", "tdd", "bdd", "test driven"], category: "Tech" },
  "Jest": { keywords: ["jest", "jest testing", "jest framework"], category: "Tech" },
  "Cypress": { keywords: ["cypress", "cypress testing", "cypress io"], category: "Tech" },
  "Playwright": { keywords: ["playwright", "playwright testing"], category: "Tech" },
  "Selenium": { keywords: ["selenium", "selenium webdriver", "selenium grid"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — AI & Machine Learning
  // ═══════════════════════════════════════════════════════════════
  "Machine Learning": { keywords: ["machine learning", "ml", "supervised learning", "unsupervised learning", "reinforcement learning", "feature engineering"], category: "Tech" },
  "Deep Learning": { keywords: ["deep learning", "neural network", "neural networks", "cnn", "rnn", "lstm", "transformer"], category: "Tech" },
  "Natural Language Processing": { keywords: ["nlp", "natural language processing", "text mining", "sentiment analysis", "tokenization", "named entity recognition"], category: "Tech" },
  "Computer Vision": { keywords: ["computer vision", "image recognition", "object detection", "image classification", "opencv", "yolo"], category: "Tech" },
  "TensorFlow": { keywords: ["tensorflow", "tf", "keras", "tf.keras"], category: "Tech" },
  "PyTorch": { keywords: ["pytorch", "torch", "torchvision"], category: "Tech" },
  "Scikit-learn": { keywords: ["scikit-learn", "sklearn", "scikit learn"], category: "Tech" },
  "LLM": { keywords: ["llm", "large language model", "gpt", "chatgpt", "openai", "claude", "anthropic", "prompt engineering", "fine-tuning"], category: "Tech" },
  "MLOps": { keywords: ["mlops", "ml ops", "model deployment", "model serving", "mlflow", "kubeflow"], category: "Tech" },
  "Data Science": { keywords: ["data science", "data scientist", "statistical modeling", "predictive modeling", "data analysis"], category: "Tech" },
  "Pandas": { keywords: ["pandas", "dataframe", "data wrangling"], category: "Tech" },
  "NumPy": { keywords: ["numpy", "numerical computing", "array computing"], category: "Tech" },
  "Jupyter": { keywords: ["jupyter", "jupyter notebook", "jupyterlab", "ipython"], category: "Tech" },
  "Data Visualization": { keywords: ["data visualization", "tableau", "power bi", "matplotlib", "seaborn", "plotly", "looker"], category: "Tech" },
  "Big Data": { keywords: ["big data", "hadoop", "spark", "apache spark", "hive", "presto", "data lake", "data warehouse"], category: "Tech" },
  "ETL": { keywords: ["etl", "extract transform load", "data pipeline", "airflow", "apache airflow", "dbt", "data transformation"], category: "Tech" },
  "Generative AI": { keywords: ["generative ai", "gen ai", "stable diffusion", "midjourney", "dall-e", "image generation"], category: "Tech" },
  "RAG": { keywords: ["rag", "retrieval augmented generation", "vector database", "embeddings", "pinecone", "weaviate", "chromadb"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Security
  // ═══════════════════════════════════════════════════════════════
  "Cybersecurity": { keywords: ["cybersecurity", "cyber security", "information security", "infosec", "security operations"], category: "Tech" },
  "Penetration Testing": { keywords: ["penetration testing", "pen testing", "pentest", "ethical hacking", "vulnerability assessment"], category: "Tech" },
  "Security Compliance": { keywords: ["soc2", "soc 2", "iso 27001", "gdpr", "hipaa compliance", "pci dss", "nist", "security compliance"], category: "Tech" },
  "Encryption": { keywords: ["encryption", "cryptography", "ssl", "tls", "pki", "certificates", "oauth", "jwt", "authentication"], category: "Tech" },
  "Cloud Security": { keywords: ["cloud security", "devsecops", "container security", "zero trust", "iam"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Mobile
  // ═══════════════════════════════════════════════════════════════
  "iOS Development": { keywords: ["ios", "ios development", "xcode", "uikit", "swiftui", "cocoapods"], category: "Tech" },
  "Android Development": { keywords: ["android", "android development", "android studio", "jetpack compose", "gradle android"], category: "Tech" },
  "React Native": { keywords: ["react native", "expo", "react native cli"], category: "Tech" },
  "Flutter": { keywords: ["flutter", "flutter sdk", "flutter development"], category: "Tech" },
  "Mobile Development": { keywords: ["mobile development", "mobile app", "cross-platform", "responsive design", "mobile first"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // TECHNOLOGY — Miscellaneous
  // ═══════════════════════════════════════════════════════════════
  "UX/UI Design": { keywords: ["ux", "ui", "ux/ui", "user experience", "user interface", "wireframe", "prototype", "figma", "sketch", "adobe xd", "invision"], category: "Tech" },
  "Accessibility": { keywords: ["accessibility", "a11y", "wcag", "aria", "screen reader", "inclusive design"], category: "Tech" },
  "SEO": { keywords: ["seo", "search engine optimization", "on-page seo", "technical seo", "site audit"], category: "Tech" },
  "Technical Writing": { keywords: ["technical writing", "documentation", "api documentation", "technical documentation", "knowledge base"], category: "Tech" },
  "IoT": { keywords: ["iot", "internet of things", "embedded systems", "raspberry pi", "arduino", "mqtt"], category: "Tech" },
  "Game Development": { keywords: ["game development", "unity", "unreal engine", "godot", "game design", "game programming"], category: "Tech" },
  "Blockchain": { keywords: ["blockchain", "distributed ledger", "web3", "web 3", "decentralized"], category: "Tech" },
  "Solidity": { keywords: ["solidity", "smart contract", "ethereum", "evm"], category: "Tech" },

  // ═══════════════════════════════════════════════════════════════
  // FINANCE & BANKING
  // ═══════════════════════════════════════════════════════════════
  "Financial Analysis": { keywords: ["financial analysis", "financial modeling", "financial forecasting", "financial planning", "variance analysis"], category: "Finance" },
  "Accounting": { keywords: ["accounting", "bookkeeping", "gaap", "ifrs", "general ledger", "accounts payable", "accounts receivable", "cpa"], category: "Finance" },
  "Auditing": { keywords: ["auditing", "internal audit", "external audit", "audit planning", "sox compliance", "sarbanes-oxley"], category: "Finance" },
  "Investment Banking": { keywords: ["investment banking", "m&a", "mergers and acquisitions", "ipo", "underwriting", "capital markets", "deal structuring"], category: "Finance" },
  "Risk Management": { keywords: ["risk management", "risk assessment", "credit risk", "market risk", "operational risk", "risk mitigation", "var"], category: "Finance" },
  "Taxation": { keywords: ["taxation", "tax planning", "tax compliance", "corporate tax", "income tax", "tax advisory", "transfer pricing"], category: "Finance" },
  "Compliance": { keywords: ["compliance", "regulatory compliance", "aml", "anti-money laundering", "kyc", "know your customer", "financial regulations"], category: "Finance" },
  "Fintech": { keywords: ["fintech", "financial technology", "digital payments", "neobank", "payment processing", "stripe", "square"], category: "Finance" },
  "Private Equity": { keywords: ["private equity", "venture capital", "pe", "vc", "fundraising", "due diligence", "deal sourcing"], category: "Finance" },
  "Quantitative Finance": { keywords: ["quantitative finance", "quant", "algorithmic trading", "quantitative analysis", "stochastic calculus"], category: "Finance" },
  "Excel Modeling": { keywords: ["excel", "excel modeling", "financial excel", "pivot tables", "vlookup", "macros", "vba", "spreadsheet modeling"], category: "Finance" },
  "Budgeting": { keywords: ["budgeting", "budget management", "cost control", "cost analysis", "budget planning", "fp&a"], category: "Finance" },

  // ═══════════════════════════════════════════════════════════════
  // HEALTHCARE
  // ═══════════════════════════════════════════════════════════════
  "Clinical Research": { keywords: ["clinical research", "clinical trials", "clinical study", "rct", "randomized controlled trial", "phase i", "phase ii", "phase iii"], category: "Healthcare" },
  "Patient Care": { keywords: ["patient care", "bedside manner", "patient assessment", "patient management", "clinical care", "patient safety"], category: "Healthcare" },
  "EHR/EMR": { keywords: ["ehr", "emr", "electronic health record", "electronic medical record", "epic", "cerner", "meditech"], category: "Healthcare" },
  "Pharmacology": { keywords: ["pharmacology", "pharmaceuticals", "drug development", "pharmacokinetics", "clinical pharmacology", "drug interaction"], category: "Healthcare" },
  "Nursing": { keywords: ["nursing", "registered nurse", "rn", "nurse practitioner", "np", "clinical nursing", "patient advocacy"], category: "Healthcare" },
  "Public Health": { keywords: ["public health", "epidemiology", "disease prevention", "health promotion", "community health", "population health"], category: "Healthcare" },
  "Mental Health": { keywords: ["mental health", "psychiatry", "psychology", "counseling", "therapy", "behavioral health", "cbt", "cognitive behavioral"], category: "Healthcare" },
  "Telemedicine": { keywords: ["telemedicine", "telehealth", "virtual care", "remote patient monitoring", "digital health"], category: "Healthcare" },
  "Biostatistics": { keywords: ["biostatistics", "clinical statistics", "survival analysis", "epidemiological statistics"], category: "Healthcare" },
  "Genomics": { keywords: ["genomics", "genetics", "gene therapy", "crispr", "sequencing", "bioinformatics", "proteomics"], category: "Healthcare" },
  "Medical Devices": { keywords: ["medical devices", "medical equipment", "biomedical engineering", "device validation", "iso 13485"], category: "Healthcare" },

  // ═══════════════════════════════════════════════════════════════
  // TRADES & SKILLED LABOR
  // ═══════════════════════════════════════════════════════════════
  "Electrical": { keywords: ["electrician", "wiring", "circuit", "nec code", "electrical installation", "conduit", "panel board"], category: "Trade" },
  "Plumbing": { keywords: ["plumbing", "plumber", "pipe fitting", "drainage", "water systems", "backflow", "sewage"], category: "Trade" },
  "HVAC": { keywords: ["hvac", "heating", "ventilation", "air conditioning", "refrigeration", "hvac systems", "ductwork"], category: "Trade" },
  "Welding": { keywords: ["welding", "welder", "mig", "tig", "stick welding", "arc welding", "fabrication", "brazing"], category: "Trade" },
  "Carpentry": { keywords: ["carpentry", "carpenter", "woodworking", "framing", "finish carpentry", "cabinetry", "joinery"], category: "Trade" },
  "Construction Management": { keywords: ["construction management", "site management", "general contractor", "construction planning", "building codes"], category: "Trade" },
  "Safety/OSHA": { keywords: ["osha", "workplace safety", "safety compliance", "safety training", "osha 30", "osha 10", "fall protection"], category: "Trade" },
  "CNC Machining": { keywords: ["cnc", "cnc machining", "cnc programming", "g-code", "lathe", "milling", "precision machining"], category: "Trade" },
  "Automotive Repair": { keywords: ["automotive", "auto repair", "mechanic", "engine repair", "brake systems", "transmission", "ase certified"], category: "Trade" },
  "Solar Installation": { keywords: ["solar", "solar installation", "photovoltaic", "pv systems", "solar panel", "renewable energy"], category: "Trade" },

  // ═══════════════════════════════════════════════════════════════
  // CREATIVE & DESIGN
  // ═══════════════════════════════════════════════════════════════
  "Graphic Design": { keywords: ["graphic design", "graphics", "visual design", "layout design", "brand identity", "logo design"], category: "Creative" },
  "Adobe Creative Suite": { keywords: ["photoshop", "illustrator", "indesign", "after effects", "premiere pro", "adobe creative", "lightroom", "adobe xd"], category: "Creative" },
  "Video Production": { keywords: ["video production", "videography", "video editing", "cinematography", "final cut", "davinci resolve", "avid"], category: "Creative" },
  "Animation": { keywords: ["animation", "2d animation", "3d animation", "motion graphics", "motion design", "character animation"], category: "Creative" },
  "Copywriting": { keywords: ["copywriting", "copy writing", "ad copy", "content writing", "creative writing", "brand copy"], category: "Creative" },
  "Content Strategy": { keywords: ["content strategy", "editorial calendar", "content planning", "content marketing", "content management"], category: "Creative" },
  "Social Media": { keywords: ["social media", "social media management", "instagram", "tiktok", "facebook", "linkedin marketing", "twitter marketing", "social campaigns"], category: "Creative" },
  "Branding": { keywords: ["branding", "brand strategy", "brand development", "brand guidelines", "visual identity", "rebranding"], category: "Creative" },
  "User Research": { keywords: ["user research", "usability testing", "user interviews", "user testing", "a/b testing", "heuristic evaluation"], category: "Creative" },
  "Interaction Design": { keywords: ["interaction design", "ixd", "microinteractions", "user flow", "information architecture"], category: "Creative" },

  // ═══════════════════════════════════════════════════════════════
  // MANAGEMENT & LEADERSHIP
  // ═══════════════════════════════════════════════════════════════
  "Project Management": { keywords: ["project management", "project manager", "pmp", "prince2", "project planning", "project delivery", "project lifecycle"], category: "Management" },
  "Product Management": { keywords: ["product management", "product manager", "product roadmap", "product strategy", "product owner", "product development"], category: "Management" },
  "Scrum Master": { keywords: ["scrum master", "scrum", "sprint planning", "retrospective", "daily standup", "csm"], category: "Management" },
  "People Management": { keywords: ["people management", "team management", "team leadership", "team building", "managing teams", "direct reports"], category: "Management" },
  "Strategic Planning": { keywords: ["strategic planning", "strategy", "business strategy", "corporate strategy", "strategic vision", "okr", "kpi"], category: "Management" },
  "Change Management": { keywords: ["change management", "organizational change", "transformation", "change leadership", "prosci", "adkar"], category: "Management" },
  "Stakeholder Management": { keywords: ["stakeholder management", "stakeholder engagement", "stakeholder communication", "executive communication"], category: "Management" },
  "Operations Management": { keywords: ["operations management", "operations", "process improvement", "operational excellence", "lean operations"], category: "Management" },
  "Supply Chain": { keywords: ["supply chain", "supply chain management", "logistics", "procurement", "inventory management", "vendor management", "sourcing"], category: "Management" },
  "Business Analysis": { keywords: ["business analysis", "business analyst", "requirements gathering", "gap analysis", "process mapping", "brd"], category: "Management" },
  "Consulting": { keywords: ["consulting", "management consulting", "strategy consulting", "advisory", "client engagement"], category: "Management" },
  "Performance Management": { keywords: ["performance management", "performance review", "kpi tracking", "goal setting", "performance evaluation"], category: "Management" },

  // ═══════════════════════════════════════════════════════════════
  // MARKETING & SALES
  // ═══════════════════════════════════════════════════════════════
  "Digital Marketing": { keywords: ["digital marketing", "online marketing", "performance marketing", "marketing automation", "hubspot", "marketo"], category: "Marketing" },
  "SEO/SEM": { keywords: ["seo", "sem", "search engine marketing", "google ads", "ppc", "pay per click", "adwords", "search marketing"], category: "Marketing" },
  "Email Marketing": { keywords: ["email marketing", "email campaigns", "mailchimp", "newsletter", "drip campaign", "email automation"], category: "Marketing" },
  "Analytics": { keywords: ["analytics", "google analytics", "web analytics", "marketing analytics", "data analytics", "ga4", "mixpanel", "amplitude"], category: "Marketing" },
  "CRM": { keywords: ["crm", "salesforce", "hubspot crm", "customer relationship", "zoho", "pipedrive"], category: "Marketing" },
  "Sales": { keywords: ["sales", "business development", "lead generation", "cold calling", "sales pipeline", "closing deals", "b2b sales", "b2c sales"], category: "Marketing" },
  "Account Management": { keywords: ["account management", "key account", "client management", "customer success", "account executive", "retention"], category: "Marketing" },
  "Market Research": { keywords: ["market research", "competitive analysis", "market analysis", "consumer insights", "focus groups", "survey design"], category: "Marketing" },
  "Public Relations": { keywords: ["public relations", "pr", "media relations", "press release", "communications", "crisis communications"], category: "Marketing" },
  "Growth Hacking": { keywords: ["growth hacking", "growth marketing", "acquisition", "activation", "retention marketing", "viral marketing"], category: "Marketing" },

  // ═══════════════════════════════════════════════════════════════
  // HUMAN RESOURCES
  // ═══════════════════════════════════════════════════════════════
  "Recruiting": { keywords: ["recruiting", "recruitment", "talent acquisition", "sourcing", "hiring", "headhunting", "ats"], category: "HR" },
  "HR Management": { keywords: ["hr management", "human resources", "hris", "workday", "adp", "people operations", "hr operations"], category: "HR" },
  "Employee Relations": { keywords: ["employee relations", "labor relations", "workplace culture", "employee engagement", "dei", "diversity equity inclusion"], category: "HR" },
  "Training & Development": { keywords: ["training", "learning and development", "l&d", "corporate training", "employee training", "onboarding"], category: "HR" },
  "HR Compliance": { keywords: ["hr compliance", "labor law", "employment law", "eeoc", "fmla", "ada compliance", "hr policy"], category: "HR" },

  // ═══════════════════════════════════════════════════════════════
  // LEGAL
  // ═══════════════════════════════════════════════════════════════
  "Contract Law": { keywords: ["contract law", "contracts", "contract drafting", "contract negotiation", "legal agreements", "commercial contracts"], category: "Legal" },
  "Intellectual Property": { keywords: ["intellectual property", "ip", "patent", "trademark", "copyright", "ip law"], category: "Legal" },
  "Data Privacy": { keywords: ["data privacy", "gdpr", "ccpa", "data protection", "privacy law", "privacy policy", "dpo"], category: "Legal" },
  "Legal Research": { keywords: ["legal research", "case law", "westlaw", "lexisnexis", "legal analysis", "legal writing"], category: "Legal" },
  "Regulatory": { keywords: ["regulatory", "regulatory affairs", "regulatory compliance", "government relations", "policy analysis"], category: "Legal" },

  // ═══════════════════════════════════════════════════════════════
  // DATA & ANALYTICS
  // ═══════════════════════════════════════════════════════════════
  "Business Intelligence": { keywords: ["business intelligence", "bi", "reporting", "dashboards", "tableau", "power bi", "qlik", "looker"], category: "Data" },
  "Data Engineering": { keywords: ["data engineering", "data pipeline", "data architecture", "data infrastructure", "data lake", "data mesh"], category: "Data" },
  "Statistical Analysis": { keywords: ["statistical analysis", "statistics", "hypothesis testing", "regression", "anova", "bayesian", "spss", "sas"], category: "Data" },
  "A/B Testing": { keywords: ["a/b testing", "experimentation", "split testing", "multivariate testing", "experiment design"], category: "Data" },

  // ═══════════════════════════════════════════════════════════════
  // COMMUNICATION & SOFT SKILLS
  // ═══════════════════════════════════════════════════════════════
  "Communication": { keywords: ["communication", "written communication", "verbal communication", "presentation skills", "public speaking", "storytelling"], category: "Soft Skills" },
  "Leadership": { keywords: ["leadership", "team leader", "lead", "leading teams", "leadership skills", "servant leadership", "visionary leadership"], category: "Soft Skills" },
  "Problem Solving": { keywords: ["problem solving", "critical thinking", "analytical thinking", "root cause analysis", "troubleshooting", "decision making"], category: "Soft Skills" },
  "Collaboration": { keywords: ["collaboration", "teamwork", "cross-functional", "interdepartmental", "team player", "cooperative"], category: "Soft Skills" },
  "Time Management": { keywords: ["time management", "prioritization", "deadline management", "multitasking", "organizational skills"], category: "Soft Skills" },
  "Adaptability": { keywords: ["adaptability", "flexibility", "resilience", "agility", "growth mindset", "fast-paced environment"], category: "Soft Skills" },
  "Negotiation": { keywords: ["negotiation", "persuasion", "influence", "deal making", "win-win", "bargaining"], category: "Soft Skills" },
  "Customer Service": { keywords: ["customer service", "client relations", "customer support", "helpdesk", "service desk", "customer satisfaction"], category: "Soft Skills" },

  // ═══════════════════════════════════════════════════════════════
  // ENGINEERING & MANUFACTURING
  // ═══════════════════════════════════════════════════════════════
  "Quality Assurance": { keywords: ["quality assurance", "qa", "quality control", "qc", "iso 9001", "six sigma quality", "inspection"], category: "Engineering" },
  "Mechanical Engineering": { keywords: ["mechanical engineering", "mechanical design", "thermodynamics", "fluid mechanics", "fea", "cfd"], category: "Engineering" },
  "Civil Engineering": { keywords: ["civil engineering", "structural engineering", "geotechnical", "transportation engineering", "surveying"], category: "Engineering" },
  "Electrical Engineering": { keywords: ["electrical engineering", "circuit design", "power systems", "control systems", "pcb design", "embedded"], category: "Engineering" },
  "Robotics": { keywords: ["robotics", "automation", "industrial automation", "plc", "scada", "robot programming", "cobot"], category: "Engineering" },
  "CAD/CAM": { keywords: ["cad", "cam", "solidworks", "autocad", "inventor", "catia", "siemens nx", "3d printing"], category: "Engineering" },
  "Manufacturing": { keywords: ["manufacturing", "production", "assembly", "lean manufacturing", "mass production", "batch production"], category: "Engineering" },
  "Environmental Engineering": { keywords: ["environmental engineering", "waste management", "water treatment", "air quality", "remediation", "environmental impact"], category: "Engineering" },
};
