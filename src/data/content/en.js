// English content. Keep the same shape as pt.js; components only render this data.

export const meta = {
  htmlLang: 'en',
  title: 'Hudson Teles | Full Stack Developer · Systems Architecture · Applied AI',
  description:
    'Hudson Teles, Full Stack Developer focused on systems architecture: PHP (Symfony, Laravel), Python, React (Next.js), legacy modernization, LLM agents and computer vision.',
}

export const resume = '/Hudson_Teles_Resume_EN.pdf'

export const whatsappMessage =
  'Hi Hudson, I would like to talk about a software development project or opportunity.'

export const ui = {
  skipToContent: 'Skip to content',
  nav: [
    { href: '#sobre', label: 'About' },
    { href: '#servicos', label: 'Services' },
    { href: '#stack', label: 'Stack' },
    { href: '#experiencia', label: 'Experience' },
    { href: '#projetos', label: 'Projects' },
    { href: '#contato', label: 'Contact' },
  ],
  resume: 'Resume',
  language: 'Language',
  photoAlt: 'Photo of Hudson Teles',
  heroCta: "Let's talk",
  about: { eyebrow: 'About', title: 'From legacy systems in production to AI agents' },
  services: {
    eyebrow: 'Services',
    title: 'What I can deliver for your project',
    description:
      'From scope to delivery, with asynchronous communication, reviewed code and architecture designed for production.',
    cta: 'Tell me about your project on WhatsApp',
  },
  skills: {
    eyebrow: 'Tech Stack',
    title: 'Tools I use every day',
    description: 'Highlighted: the technologies I work with in production today.',
    featured: 'Core technologies',
  },
  experience: { eyebrow: 'Career', title: 'Professional experience', allocation: 'Allocation' },
  education: { eyebrow: 'Background', title: 'Education' },
  technologies: 'Technologies',
  projects: {
    eyebrow: 'Projects',
    title: 'Featured projects',
    description:
      'Professional projects I worked on, with my role in each one. The code belongs to the clients, so I present the problem, the solution and my role, without confidential data.',
    role: 'My role',
    highlights: 'Technical highlights',
    viewCode: 'View code on GitHub',
    more: 'Studies and personal projects on GitHub',
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's talk",
    description:
      'Have a project, a job opening or a question about something I built? Send a message through the form or reach me directly.',
    whatsappValue: 'Chat now',
    name: 'Name',
    email: 'Email',
    subject: 'Subject',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Message sent. I will reply as soon as possible.',
    failure: (email) => `I could not send it right now. Please try again or write to ${email}.`,
    missingFields: 'Please fill in all fields.',
    invalidEmail: 'Please enter a valid email address.',
  },
  backToTop: 'Back to top ↑',
}

export const hero = {
  eyebrow: 'Full Stack · Systems Architecture · Applied AI',
  headline:
    'I turn business processes into production-ready software: well-architected systems in PHP, Python and React, legacy modernization without losing business rules, and applied AI where it delivers results.',
  facts: ['4+ years in technology', 'Brasília, Brazil · Remote', 'Open to new opportunities'],
}

// icon: key resolved in ServicesSection.vue.
export const services = [
  {
    icon: 'server',
    title: 'APIs and back-end architecture',
    text: 'REST APIs and microservices in PHP (Symfony, Laravel) and Python (FastAPI), with DDD, CQRS, hexagonal architecture, OpenAPI documentation and automated tests.',
  },
  {
    icon: 'refresh',
    title: 'Legacy system modernization',
    text: 'Gradual migration of legacy PHP features to modern services, with step-by-step activation, a safe path back to the previous version and no loss of business rules.',
  },
  {
    icon: 'grid',
    title: 'Portals, dashboards and web apps',
    text: 'React, Next.js and Vue.js front-ends: client portals, admin panels, dashboards and internal tools.',
  },
  {
    icon: 'chat',
    title: 'Applied AI for your system',
    text: 'LLM agents with tool calling (LangGraph, OpenAI API) connected to your systems and to WhatsApp, and computer vision (SAM, PyTorch) for image search and analysis.',
  },
]

export const about = {
  paragraphs: [
    'I am a Full Stack Developer with 4+ years in technology and a focus on systems architecture: I turn business requirements into reliable systems, from the database to the interface. I have worked on products in finance, education, accounting, hospitality, healthcare and industrial inspection.',
    'I worked on modernizing the financial platform of a large higher-education group, migrating features from a legacy PHP ERP to Symfony microservices with DDD, CQRS and hexagonal architecture. Today, as a freelancer, I bring applied AI to real systems: LangGraph assistants connected to an accounting firm’s systems, and computer vision and 3D visualization for industrial inspection. I also use AI agents in my development workflow, with review, traceability and control over what reaches production.',
  ],
  pillars: [
    {
      title: 'Back end and architecture',
      text: 'PHP (Symfony, Laravel), Python (FastAPI) and Node.js. REST APIs, microservices, DDD, CQRS and hexagonal architecture.',
    },
    {
      title: 'Front end',
      text: 'React, Next.js, TypeScript and Vue.js, with Tailwind CSS and a focus on clear, responsive interfaces.',
    },
    {
      title: 'Applied AI',
      text: 'Agents with LangGraph and LangChain, tool calling and the OpenAI API; computer vision with SAM, OWLv2 and PyTorch, with reproducible evaluation.',
    },
    {
      title: 'Data and Cloud',
      text: 'Oracle (PL/SQL), PostgreSQL and MySQL. Docker, Oracle Cloud Infrastructure and observability with Grafana.',
    },
  ],
  facts: [
    { label: 'Location', value: 'Brasília, Brazil · Remote work', icon: 'map-pin' },
    {
      label: 'Education',
      value: 'Systems Analysis and Development (UNIP) · Postgraduate programs in progress (GRAN)',
      icon: 'academic-cap',
    },
    { label: 'Interests', value: 'Weight training, sports and drums', icon: 'sparkles' },
  ],
}

export const skillGroups = [
  {
    title: 'Languages',
    items: ['PHP', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'PL/SQL'],
  },
  {
    title: 'Back end',
    items: [
      'Symfony',
      'Laravel',
      'FastAPI',
      'Node.js',
      'Fastify',
      'Doctrine ORM',
      'REST APIs',
      'OpenAPI / Swagger',
      'JWT and OAuth2',
    ],
  },
  {
    title: 'Architecture and practices',
    items: [
      'DDD',
      'CQRS',
      'Hexagonal architecture',
      'Microservices',
      'Design Patterns',
      'Automated testing',
      'Scrum and Kanban',
      'Jira',
      'WordPress',
    ],
  },
  {
    title: 'Applied AI',
    items: [
      'LangGraph',
      'LangChain',
      'OpenAI API',
      'Tool-calling agents',
      'Computer vision',
      'SAM 2.1 / SAM 3',
      'OWLv2',
      'PyTorch',
      'Hugging Face Transformers',
      'OpenCV',
      'Claude Code',
      'Codex',
    ],
  },
  {
    title: 'Front end',
    items: [
      'React',
      'Next.js',
      'Vue.js',
      'React Native',
      'Tailwind CSS',
      'Zustand',
      'Redux',
      'three.js / React Three Fiber',
      'Vite',
    ],
  },
  {
    title: 'Databases',
    items: ['Oracle Database', 'PostgreSQL', 'MySQL / MariaDB', 'SQLite'],
  },
  {
    title: 'Cloud and DevOps',
    items: [
      'Docker',
      'Oracle Cloud Infrastructure',
      'GitHub Actions',
      'CI/CD',
      'Nginx / Apache',
      'Linux',
      'Grafana',
    ],
  },
]

export const experiences = [
  {
    company: 'Independent',
    role: 'Full Stack Developer and Applied AI',
    period: 'Mar 2026 – Present',
    location: 'Remote · Freelance',
    current: true,
    summary: 'Independent consulting in systems development, applied AI and computer vision.',
    allocations: [
      {
        label: 'Client',
        client: 'Cogmo Technology · Offshore industrial inspection',
        period: 'Oct 2026 – Present',
        summary:
          'Computer vision and 3D visualization projects for corrosion inspection on offshore units.',
        highlights: [
          'Text-prompted object search in 360° panoramas with SAM 2.1, SAM 3 and OWLv2, with reproducible evaluation sets (validation and test) and a cloud embedding cache.',
          'Web inspection platform streaming laser-scanner point clouds at full resolution (tens of millions of points on the GPU) and measuring detected corrosion regions.',
          'Viewer that links inspection photos to the unit’s 3D CAD model, including the camera position of each photo.',
        ],
        stack: [
          'Python',
          'PyTorch',
          'SAM 3',
          'OWLv2',
          'OpenCV',
          'FastAPI',
          'React',
          'three.js',
          'Fastify',
          'Azure',
        ],
      },
      {
        label: 'Client',
        client: 'Cogmo Technology · Accounting',
        period: 'Mar 2026 – Sep 2026',
        summary: 'Generative AI solutions and web systems for an accounting firm.',
        highlights: [
          'Tool-calling AI assistant in Python, LangGraph and FastAPI: retrieves and downloads documents, certificates and invoices, reads PDFs, image and audio attachments, and asks for human confirmation before any action that changes data.',
          'Client portal with a conversational assistant (React, TypeScript and a Python/LangGraph back end with streaming), bringing together tax documents, payment slips, certificates and a 360° client view.',
          'Customer-triage agent integrated with Chatwoot and WhatsApp, with multi-turn triage and routing to human teams.',
          'Service-quality and CSAT dashboard with AI analysis, plus a control panel to govern prompts, tools and AI costs.',
        ],
        stack: [
          'Python',
          'LangGraph',
          'LangChain',
          'FastAPI',
          'OpenAI API',
          'React',
          'TypeScript',
          'Laravel',
          'PostgreSQL',
          'Grafana',
        ],
      },
    ],
  },
  {
    company: 'Softtek',
    role: 'Full Stack Developer',
    period: 'Sep 2025 – Dec 2026',
    location: 'Remote',
    summary: 'Software consultancy, allocated to client projects.',
    allocations: [
      {
        client: 'VitruTech · Vitru Educação',
        period: 'Jun 2026 – Dec 2026',
        summary:
          'Modernizing the financial and commercial platform by migrating features from a legacy PHP academic ERP to microservices.',
        highlights: [
          'REST APIs in PHP 8.4 and Symfony 8 with Doctrine ORM, following DDD, CQRS and hexagonal architecture, with OpenAPI documentation and automated tests.',
          'Connected legacy screens to the new microservice: enrollment fees, short courses, student agreements, card payments and offer simulation.',
          'Optimized Oracle Database queries, with quality ensured by PHPStan, PHPMD and code review.',
        ],
        stack: ['PHP', 'Symfony', 'Doctrine ORM', 'Oracle Database', 'Docker', 'Jira'],
      },
      {
        client: 'Dr. Consulta · HealthTech',
        period: 'Sep 2025 – Jun 2026',
        summary:
          'Evolution and maintenance of high-scale healthcare applications, with a front-end focus.',
        highlights: [
          'Features in React, Next.js, TypeScript and SCSS, with Zustand and Redux state management and REST API integration.',
          'Analytics and marketing tools (Insider and Google) decoupled from business code with the Adapter and Strategy patterns.',
          'Unit and integration tests for transaction and navigation events.',
        ],
        stack: ['React', 'Next.js', 'TypeScript', 'SCSS', 'Zustand', 'Redux'],
      },
    ],
  },
  {
    company: 'Grupo Simão Sarkis',
    role: 'Full Stack Developer',
    period: 'Oct 2024 – Oct 2025',
    location: 'Brasília · On-site',
    summary:
      'Maintenance, evolution and development of internal systems for a hospitality group, serving Purchasing, Finance, HR and Accounting.',
    highlights: [
      'PHP services for dynamic PDF reports and new features.',
      'Vue.js and React interfaces with Tailwind CSS, consuming Swagger-documented APIs.',
      'Queries, views and analyses in Oracle Database (PL/SQL), with resource management on Oracle Cloud Infrastructure.',
    ],
    stack: ['PHP', 'Vue.js', 'React', 'Tailwind CSS', 'Oracle Database', 'OCI'],
  },
  {
    company: 'LS Tecnologia',
    role: 'Full Stack Web Development Intern',
    period: 'Oct 2024 – Jan 2025',
    location: 'Bahia · Remote',
    summary:
      'Development of a SaaS ERP for hospital controllership in a microservices architecture.',
    highlights: [
      'Endpoints and business rules in Laravel, with reusable Vue.js components.',
      'Integration between independent services in a distributed environment, with complex PostgreSQL queries.',
    ],
    stack: ['PHP', 'Laravel', 'Vue.js', 'PostgreSQL', 'Jira'],
  },
  {
    company: 'Grupo Simão Sarkis',
    role: 'IT Support Analyst (Tier 1)',
    period: 'Jun 2023 – Oct 2024',
    location: 'Brasília · On-site',
    summary:
      'Company-wide technical support on Windows, macOS and Linux, managing Active Directory users, networks, on-site servers and print infrastructure.',
  },
  {
    company: 'Winner Recursos Humanos · Amazon',
    role: 'Operations Assistant',
    period: 'Apr 2023 – Jun 2023',
    location: 'Brasília · On-site',
    summary: 'Temporary logistics operations work for ID Logistics and Amazon.',
  },
]

export const education = [
  {
    course: 'Postgraduate Specialization in Systems Architecture and Development (Design Patterns)',
    institution: 'GRAN',
    period: 'Jun 2025 – Dec 2026 (expected)',
  },
  {
    course: 'Postgraduate Specialization in Full Stack Development and Cloud Computing',
    institution: 'GRAN',
    period: 'Expected Dec 2026',
  },
  {
    course: 'Technologist Degree in Systems Analysis and Development',
    institution: 'Universidade Paulista (UNIP)',
    period: '2022 – 2024',
  },
]

export const projects = [
  {
    title: 'Financial platform modernization for an education group',
    sector: 'Higher education · Legacy modernization',
    description:
      'Gradual migration of the financial and commercial features of a legacy PHP academic ERP to a Symfony microservice. Each legacy screen starts consuming the new API and is switched on by a parameter, with an immediate path back to the previous version when needed.',
    role: 'Developer on the modernization team: microservice APIs, legacy screen integration and per-screen activation control.',
    highlights: [
      'DDD, CQRS and hexagonal architecture in PHP 8.4 and Symfony 8',
      'Layer boundaries enforced with Deptrac',
      'Per-screen activation with an immediate path back to legacy',
      'Legacy screen fully preserved during the transition',
      'Quality ensured with PHPStan, PHPUnit and code review',
    ],
    stack: ['PHP', 'Symfony', 'Doctrine ORM', 'Oracle Database', 'OpenAPI', 'Docker'],
  },
  {
    title: 'Client portal with an AI assistant',
    sector: 'Accounting · Generative AI',
    description:
      'Portal where the service team uses a chat to look up tax documents, invoices, payment slips, certificates and a 360° view of each client company. The assistant calls back-end tools that query ERPs and tax databases, and answers with streaming.',
    role: 'Lead author: architecture, LangGraph back end, integration tools and interface.',
    highlights: [
      'LangGraph agent with tools integrated with ERPs',
      'Streaming answers with Assistant UI',
      'Curation through feedback and conversation snapshots',
      'Tool failures with sanitized logs',
      '35 automated test files',
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'OpenAI API', 'React', 'TypeScript', 'Assistant UI'],
  },
  {
    title: 'Corrosion inspection with computer vision',
    sector: 'Offshore industry · Computer vision and 3D',
    description:
      'Web platform for corrosion inspection on offshore units: laser-scanner point clouds streamed to the browser at full resolution, a 360° panorama and measurement of the detected corrosion regions.',
    role: 'Co-author, responsible for text-prompted object search in the 360° panorama with segmentation models and for its evaluation.',
    highlights: [
      'SAM 2.1, SAM 3 and OWLv2 with PyTorch',
      'Reproducible evaluation: separate validation and test sets',
      'Embedding cache in cloud storage',
      '26.85 million points rendered on the GPU',
      'Fastify API and React Three Fiber client',
    ],
    stack: ['Python', 'PyTorch', 'SAM 3', 'OpenCV', 'TypeScript', 'React', 'three.js', 'Fastify'],
  },
]
