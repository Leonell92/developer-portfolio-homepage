import {
  Brain,
  Layers,
  Terminal,
  BarChart3,
  Building2,
  PenLine,
  type LucideIcon,
} from 'lucide-react'

const GITHUB_USER = 'https://github.com/Leonell92'

export const siteConfig = {
  name: 'Leo Emmanuel',
  title: 'AI & Workflow Automation Consultant',
  email: 'Lemmanuel659@gmail.com',
  bookingUrl: 'https://cal.com/leo-emmanuel/15min',
  github: GITHUB_USER,
  linkedin: 'https://www.linkedin.com/in/eze-emmanuel-550488150/',
  resumeUrl: '/resume.pdf',
}

export const navLinks = [
  { href: '#expertise', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#analytics', label: 'Analytics' },
  { href: '#journey', label: 'Journey' },
  { href: '#contact', label: 'Contact' },
]

export interface ExpertiseItem {
  icon: LucideIcon
  title: string
  description: string
  metrics: { label: string; value: string }[]
  features?: string[]
}

export const expertiseItems: ExpertiseItem[] = [
  {
    icon: Brain,
    title: 'AI Assistants & Support',
    description:
      'I set up practical AI assistants that help your team answer customer questions faster, search company documents in seconds, and handle routine daily work.',
    metrics: [
      { label: 'AI Systems Built', value: '12+' },
      { label: 'Tools Connected', value: '8+' },
    ],
    features: [
      'AI Assistants',
      'Document Search',
      'Customer Support Help',
      'Team Productivity',
    ],
  },
  {
    icon: Layers,
    title: 'Connected Systems & Tools',
    description:
      'I connect the tools you already rely on—email, spreadsheets, databases, and client portals—so updates flow automatically instead of being copied by hand.',
    metrics: [
      { label: 'Systems Built', value: '15+' },
      { label: 'Integrations', value: '20+' },
    ],
    features: [
      'Tool Integration',
      'Client Portals',
      'Automated Sync',
      'Organized Records',
    ],
  },
  {
    icon: Terminal,
    title: 'Workflow Automation',
    description:
      'I replace repetitive tasks—like outreach follow-ups, file sorting, data cleanup, and monitoring checks—with reliable automations that save hours every week.',
    metrics: [
      { label: 'Workflows Built', value: '30+' },
      { label: 'Automations', value: '100+' },
    ],
    features: [
      'Task Automation',
      'Data Processing',
      'Scheduled Alerts',
      'Time Savings',
    ],
  },
  {
    icon: BarChart3,
    title: 'Dashboards & Reporting',
    description:
      'I turn messy spreadsheets and scattered business numbers into clear, easy-to-read dashboards and automatic reports so you can see what matters quickly.',
    metrics: [
      { label: 'Dashboards', value: '25+' },
      { label: 'Reports', value: '40+' },
    ],
    features: [
      'Live Dashboards',
      'Automated Reports',
      'Performance Tracking',
      'Clear Insights',
    ],
  },
  {
    icon: Building2,
    title: 'Custom Business Software',
    description:
      'I build straightforward business software—from monitoring dashboards and booking platforms to internal team tools—tailored to how your team actually works.',
    metrics: [
      { label: 'Platforms', value: '6+' },
      { label: 'Users Served', value: '500+' },
    ],
    features: [
      'Custom Tools',
      'Team Dashboards',
      'Booking & Ops',
      'Simple Interfaces',
    ],
  },
  {
    icon: PenLine,
    title: 'Systems Guides & Training',
    description:
      'I provide clear user guides, onboarding playbooks, and simple documentation so anyone on your team can understand and run what we build.',
    metrics: [
      { label: 'Guides Written', value: '35+' },
      { label: 'Playbooks', value: '20+' },
    ],
    features: [
      'Step-by-Step Guides',
      'Team Playbooks',
      'Clear Documentation',
      'Smooth Handover',
    ],
  },
]

export interface ProjectScreenshot {
  src: string
  alt: string
  label: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  description: string
  tech: string[]
  features: string[]
  metrics: { label: string; value: string }[]
  github?: string
  githubSecondary?: string
  demo?: string
  screenshots?: ProjectScreenshot[]
  featured: boolean
  variant: 'ai' | 'enterprise' | 'fullstack' | 'analytics' | 'desktop'
  imageRight?: boolean
}

const FINANCE_SCREENSHOTS_BASE =
  'https://raw.githubusercontent.com/Leonell92/personal-finance-analyzer/main/screenshots'

export const projects: Project[] = [
  {
    id: 'triageflow',
    title: 'TriageFlow',
    subtitle: 'AI Customer Inbox & Lead Helper',
    description:
      'A central inbox that brings together customer emails, WhatsApp messages, and web chats—drafting replies from your company rules, flagging urgent issues for teammates, and saving clean lead records to your CRM.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'OpenAI API', 'Rule Engine', 'CSV Export'],
    features: [
      'Unified multi-channel inbox',
      'Rule-backed reply drafts',
      'Urgent handoff alerts',
      'Clean CRM & CSV sync',
    ],
    metrics: [
      { label: 'Draft Speed', value: '0.5s' },
      { label: 'Rule Match', value: '95%' },
    ],
    demo: 'https://triageflow-ai-agent.vercel.app',
    screenshots: [
      {
        src: '/projects/triageflow/inbox.png',
        alt: 'TriageFlow customer inbox showing multi-channel messages, suggested reply, and customer details',
        label: 'Inbox',
      },
      {
        src: '/projects/triageflow/reports.png',
        alt: 'TriageFlow reports dashboard with draft speed, priority chart, and message breakdown',
        label: 'Reports',
      },
      {
        src: '/projects/triageflow/crm-log.png',
        alt: 'TriageFlow CRM log showing saved customer records, status filters, and CSV export',
        label: 'CRM Log',
      },
      {
        src: '/projects/triageflow/company-rules.png',
        alt: 'TriageFlow company rules editor for pricing, security, and support guidelines',
        label: 'Company Rules',
      },
    ],
    featured: true,
    variant: 'ai',
  },
  {
    id: 'ledgerflow',
    title: 'LedgerFlow',
    subtitle: 'AI Invoice & Document Processing Agent',
    description:
      'Drops in PDF invoices, receipts, purchase orders, and client forms—extracting line items, checking the math, catching duplicate bills or price spikes, and exporting clean rows straight to Excel or CSV.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'unpdf', 'OpenAI API', 'Excel / CSV'],
    features: [
      'PDF & form field extraction',
      'Math & duplicate bill checks',
      'Price-jump & overdue alerts',
      '1-click Excel & CSV export',
    ],
    metrics: [
      { label: 'Checks Run', value: '5 Auto' },
      { label: 'Speed', value: '0.4s / file' },
    ],
    demo: 'https://ledgerflow-invoice-agent.vercel.app',
    screenshots: [
      {
        src: '/projects/ledgerflow/documents.png',
        alt: 'LedgerFlow document review workspace showing extracted line items, flagged math error, and 1-click approval',
        label: 'Documents',
      },
      {
        src: '/projects/ledgerflow/reports.png',
        alt: 'LedgerFlow spend and exceptions dashboard with category breakdown and recent document totals',
        label: 'Spend & Reports',
      },
      {
        src: '/projects/ledgerflow/export-log.png',
        alt: 'LedgerFlow approved records log with Excel and CSV export actions',
        label: 'Export Log',
      },
      {
        src: '/projects/ledgerflow/rules.png',
        alt: 'LedgerFlow validation rules editor for price jump limits and PO thresholds',
        label: 'Rules',
      },
    ],
    featured: true,
    variant: 'analytics',
  },
  {
    id: 'nexus-iq',
    title: 'Nexus IQ',
    subtitle: 'AI Knowledge Assistant',
    description:
      'An AI assistant that helps employees find company information in seconds—answering questions, searching internal documents, and supporting daily operations from one place.',
    tech: ['Python', 'Streamlit', 'LangChain', 'Groq API', 'ChromaDB', 'SQLAlchemy'],
    features: [
      'Instant AI question answering',
      'Company document search',
      'Team analytics dashboard',
      'Support workflow tools',
    ],
    metrics: [
      { label: 'Answer Speed', value: '<2s' },
      { label: 'Docs Indexed', value: '10K+' },
    ],
    github: `${GITHUB_USER}/rag-chatbot`,
    screenshots: [
      {
        src: '/projects/nexus-iq-dashboard.png',
        alt: 'Nexus IQ dashboard overview with system health and knowledge base metrics',
        label: 'Dashboard',
      },
      {
        src: '/projects/nexus-iq-knowledge-base.png',
        alt: 'Nexus IQ knowledge base document repository and content management',
        label: 'Knowledge Base',
      },
      {
        src: '/projects/nexus-iq-ai-assistant.png',
        alt: 'Nexus IQ AI knowledge assistant with grounded answers, citations, and conversation history',
        label: 'AI Assistant',
      },
    ],
    featured: true,
    variant: 'ai',
  },
  {
    id: 'outreach-iq',
    title: 'Outreach IQ',
    subtitle: 'AI Lead Discovery & Outreach Automation',
    description:
      'An end-to-end outreach automation platform that turns unstructured lead feeds into verified business contacts, drafts personalized consultative emails with AI, and manages scheduled sending with open and bounce tracking.',
    tech: ['Python', 'PySide6', 'Playwright', 'Brevo API', 'Async Scraping', 'Excel Sync'],
    features: [
      'Automated contact enrichment',
      'AI consultative email drafting',
      'Staggered multi-sender scheduling',
      'Live open & bounce tracking',
    ],
    metrics: [
      { label: 'Leads Processed', value: '1,400+' },
      { label: 'Verified Contacts', value: '400+' },
    ],
    screenshots: [
      {
        src: '/projects/outreach-iq/dashboard.png',
        alt: 'Outreach IQ dashboard with discovery metrics, pipeline status, and live activity feed',
        label: 'Dashboard',
      },
      {
        src: '/projects/outreach-iq/ai-workspace.png',
        alt: 'Outreach IQ AI Workspace with batch prompt generation and draft review queue',
        label: 'AI Workspace',
      },
      {
        src: '/projects/outreach-iq/discovery.png',
        alt: 'Outreach IQ Email Discovery table showing verified company contacts and confidence scores',
        label: 'Email Discovery',
      },
    ],
    featured: true,
    variant: 'ai',
  },
  {
    id: 'leon-bms',
    title: 'Leon BMS',
    subtitle: 'Smart Solar Monitoring & Automation',
    description:
      'A real-time solar battery monitoring and automation system that tracks live power flow, estimates remaining backup runtime, checks battery health, and sends live readings to Android and the web.',
    tech: ['Python', 'Android', 'Firebase', 'Modbus RTU', 'JavaScript', 'Chart.js'],
    features: [
      'Live power & charge gauge',
      'Remote mobile & web dashboard',
      'Automated battery health checks',
      'Low-battery & cell balance alerts',
    ],
    metrics: [
      { label: 'Live Refresh', value: '2s' },
      { label: 'Platforms', value: 'Android + Web' },
    ],
    demo: 'https://leo-solar-bms-a58d7.web.app/demo',
    screenshots: [
      {
        src: '/projects/leon-bms/overview.png',
        alt: 'Leon BMS live circular battery gauge, voltage, solar input, and home load dashboard',
        label: 'Live Gauge',
      },
      {
        src: '/projects/leon-bms/battery.png',
        alt: 'Leon BMS 8-cell LiFePO4 battery diagnostics, balance spread, and temperature sensors',
        label: 'Cell Health',
      },
      {
        src: '/projects/leon-bms/analytics.png',
        alt: 'Leon BMS runtime forecast and daily solar harvest analytics chart',
        label: 'Power Analytics',
      },
    ],
    featured: true,
    variant: 'analytics',
  },
  {
    id: 'autosub',
    title: 'AutoSub',
    subtitle: 'Automated Video Subtitle Tool',
    description:
      'An AI desktop automation tool that transcribes video audio and generates clean, ready-to-publish subtitles automatically.',
    tech: ['Python', 'OpenAI Whisper', 'PyQt', 'FFmpeg'],
    features: [
      'Auto transcription',
      'Subtitle generation',
      'Format conversion',
      'Batch processing',
    ],
    metrics: [
      { label: 'Accuracy', value: '98%' },
      { label: 'Formats', value: '10+' },
    ],
    github: `${GITHUB_USER}/autosub`,
    screenshots: [
      {
        src: '/projects/autosub/Clean and modern app interface.png',
        alt: 'AutoSub clean and modern desktop application interface',
        label: 'Main Interface',
      },
    ],
    featured: true,
    variant: 'desktop',
  },
  {
    id: 'school-management-system',
    title: 'School Management System',
    subtitle: 'All-in-One School Operations Platform',
    description:
      'A central operations platform that replaces paper records and scattered spreadsheets—helping schools manage student records, schedules, staff workflows, and reports in one place.',
    tech: ['Python', 'Django', 'React', 'PostgreSQL', 'Tailwind CSS'],
    features: [
      'Student record tracking',
      'Schedule management',
      'Admin workflows',
      'Performance reporting',
    ],
    metrics: [
      { label: 'Users', value: '1K+' },
      { label: 'Modules', value: '10+' },
    ],
    demo: 'https://school-management-system-two-nu.vercel.app',
    screenshots: [
      {
        src: '/projects/school/1.png',
        alt: 'School Management System dashboard overview',
        label: 'Dashboard',
      },
      {
        src: '/projects/school/2.png',
        alt: 'Student and staff management interface',
        label: 'Management',
      },
      {
        src: '/projects/school/3.png',
        alt: 'Timetable and scheduling module',
        label: 'Scheduling',
      },
      {
        src: '/projects/school/4.png',
        alt: 'Analytics and reporting view',
        label: 'Analytics',
      },
    ],
    featured: false,
    variant: 'enterprise',
  },
  {
    id: 'aurora-hotel',
    title: 'Aurora Grand',
    subtitle: 'Hotel Booking & Operations Platform',
    description:
      'A complete hospitality platform that streamlines online room bookings, guest management, room inventory, and day-to-day hotel administration.',
    tech: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'SQLAlchemy'],
    features: [
      'Online booking engine',
      'Admin workflows',
      'Room availability tracking',
      'Guest management',
    ],
    metrics: [
      { label: 'Modules', value: '8+' },
      { label: 'Automated Flows', value: '45+' },
    ],
    github: `${GITHUB_USER}/aurora-grand-hotel-frontend`,
    githubSecondary: `${GITHUB_USER}/aurora-grand-hotel-backend`,
    demo: 'https://aurora-grand-hotel-frontend.vercel.app',
    screenshots: [
      {
        src: '/projects/aurora-grand/0.png',
        alt: 'Aurora Grand luxury hotel landing page',
        label: 'Landing Page',
      },
      {
        src: '/projects/aurora-grand/1.png',
        alt: 'Hotel Management System overview',
        label: 'Overview',
      },
      {
        src: '/projects/aurora-grand/2.png',
        alt: 'Hotel booking engine',
        label: 'Booking Engine',
      },
      {
        src: '/projects/aurora-grand/3.png',
        alt: 'Room inventory and guest management',
        label: 'Management',
      },
    ],
    featured: false,
    imageRight: true,
    variant: 'fullstack',
  },
]

export const automationCapabilities = [
  {
    title: 'Workflow Orchestration',
    description: 'Multi-step pipeline automation with scheduling, retries, and error handling.',
    command: 'python orchestrator.py --pipeline nightly-etl',
  },
  {
    title: 'Desktop Automation',
    description: 'Windows utilities, shell hooks, and GUI automation for operational efficiency.',
    command: 'automation.run(task="explorer-merge", mode=watch)',
  },
  {
    title: 'API Integration',
    description: 'REST API connectors, webhook handlers, and third-party service orchestration.',
    command: 'curl -X POST /api/v1/workflows/trigger -d @payload.json',
  },
  {
    title: 'Monitoring Systems',
    description: 'Health checks, alerting pipelines, and operational dashboards for system status.',
    command: 'monitor.status --service=all --alert=slack',
  },
  {
    title: 'Data Pipelines',
    description: 'ETL scripts, data transformation, and automated reporting workflows.',
    command: 'pandas_etl.run(source=db, transform=clean, sink=warehouse)',
  },
  {
    title: 'Scripting Systems',
    description: 'Reusable Python modules for repetitive operational and engineering tasks.',
    command: 'python -m scripts.deploy --env production',
  },
]

export const analyticsCategories = [
  {
    title: 'Sales Analytics',
    description: 'Revenue trends, pipeline forecasting, and regional performance breakdowns.',
    kpis: [
      { label: 'Revenue Growth', value: '+24%', trend: 'up' },
      { label: 'Conversion Rate', value: '18.3%', trend: 'up' },
      { label: 'Avg Deal Size', value: '$12.4K', trend: 'neutral' },
    ],
  },
  {
    title: 'Financial Reporting',
    description: 'P&L statements, budget variance analysis, and cash flow visualization.',
    kpis: [
      { label: 'Gross Margin', value: '67%', trend: 'up' },
      { label: 'OpEx Ratio', value: '32%', trend: 'down' },
      { label: 'Net Profit', value: '$2.1M', trend: 'up' },
    ],
  },
  {
    title: 'Operational Insights',
    description: 'Process efficiency, SLA compliance, and resource utilization metrics.',
    kpis: [
      { label: 'SLA Compliance', value: '96.2%', trend: 'up' },
      { label: 'Avg Resolution', value: '4.2h', trend: 'down' },
      { label: 'Throughput', value: '+18%', trend: 'up' },
    ],
  },
  {
    title: 'Customer Analytics',
    description: 'Churn prediction, cohort analysis, and customer lifetime value modeling.',
    kpis: [
      { label: 'Retention Rate', value: '89%', trend: 'up' },
      { label: 'NPS Score', value: '72', trend: 'up' },
      { label: 'Churn Risk', value: '4.1%', trend: 'down' },
    ],
  },
  {
    title: 'Performance Monitoring',
    description: 'System uptime, response times, and infrastructure health dashboards.',
    kpis: [
      { label: 'Uptime', value: '99.9%', trend: 'up' },
      { label: 'P95 Latency', value: '142ms', trend: 'down' },
      { label: 'Error Rate', value: '0.02%', trend: 'down' },
    ],
  },
  {
    title: 'Data Transformation',
    description: 'ETL pipelines, data cleaning workflows, and quality assurance reporting.',
    kpis: [
      { label: 'Records/Day', value: '250K', trend: 'up' },
      { label: 'Data Quality', value: '98.7%', trend: 'up' },
      { label: 'Pipeline Time', value: '12min', trend: 'down' },
    ],
  },
]

export const techStackGroups = [
  {
    category: 'AI & Machine Learning',
    technologies: ['Python', 'LangChain', 'ChromaDB', 'Groq API', 'OpenAI API', 'Embeddings'],
  },
  {
    category: 'Backend',
    technologies: ['Python', 'FastAPI', 'Streamlit', 'SQLAlchemy', 'REST APIs', 'Auth Systems'],
  },
  {
    category: 'Frontend',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    category: 'Databases',
    technologies: ['PostgreSQL', 'SQLite', 'SQL', 'ChromaDB', 'Redis'],
  },
  {
    category: 'Automation',
    technologies: ['Selenium', 'PyAutoGUI', 'Shell Scripting', 'Win32 API', 'Scheduling'],
  },
  {
    category: 'Data Analytics',
    technologies: ['Power BI', 'Excel', 'Pandas', 'NumPy', 'Plotly', 'Matplotlib'],
  },
]

export const journeyMilestones = [
  {
    year: '2025 – Present',
    title: 'AI & Workflow Automation Consulting',
    description:
      'Partnering with teams to eliminate manual busywork through custom AI outreach assistants, connected workflows, and real-time monitoring systems like Leon BMS.',
    tags: ['Workflow Automation', 'AI Assistants', 'Live Monitoring'],
  },
  {
    year: '2024',
    title: 'AI Knowledge Systems',
    description:
      'Built practical AI tools like Nexus IQ—helping teams search internal documents, answer questions quickly, and reduce repetitive support requests.',
    tags: ['AI Systems', 'Document Search', 'Team Tools'],
  },
  {
    year: '2023',
    title: 'Custom Business Platforms',
    description:
      'Built end-to-end operations software—including hotel booking systems, school portals, and management dashboards tailored to client workflows.',
    tags: ['Client Portals', 'Operations', 'Dashboards'],
  },
  {
    year: '2022',
    title: 'Dashboards & Business Reporting',
    description:
      'Created Power BI and Excel reporting workflows that turned scattered business data into clear performance visibility for decision-makers.',
    tags: ['Power BI', 'Excel', 'Reporting'],
  },
  {
    year: '2021',
    title: 'Process & Task Automation',
    description:
      'Built automation suites and desktop utilities that eliminated hours of manual copying, file syncing, and repetitive operations work.',
    tags: ['Automation', 'Time Savings', 'Tools'],
  },
  {
    year: '2020',
    title: 'Software & Data Foundations',
    description:
      'Built core foundations across software development, databases, connected tools, and clear systems documentation.',
    tags: ['Software', 'Data', 'Documentation'],
  },
]

export const terminalLines = [
  { type: 'command', text: '$ nexus-iq deploy --env production' },
  { type: 'output', text: '✓ AI knowledge system initialized' },
  { type: 'output', text: '✓ ChromaDB vector store connected' },
  { type: 'output', text: '✓ Analytics dashboard live' },
  { type: 'command', text: '$ python orchestrator.py --status' },
  { type: 'output', text: '→ 6 workflows active | 0 failures' },
  { type: 'command', text: '$ analytics.export --format powerbi' },
  { type: 'output', text: '✓ Dashboard refreshed | 24 KPIs updated' },
]
