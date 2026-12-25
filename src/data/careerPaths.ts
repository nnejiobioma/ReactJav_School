/**
 * Career paths: ordered sets of existing courses that build toward one job.
 * A path only links courses by slug; titles, prices and lessons come from the
 * live course catalog, so editing a course updates every path it belongs to.
 * Unpublished or missing courses are left out of a path when it is shown.
 */

export type CareerPathStep = {
  /** Slug of an existing course */
  course: string;
  /** Why this course is in the path, in one sentence */
  why: string;
  /** Optional steps are recommended but not needed to complete the path */
  optional?: boolean;
};

export type CareerPath = {
  slug: string;
  title: string;
  /** One-line promise shown on cards */
  tagline: string;
  level: 'Beginner' | 'Beginner to intermediate' | 'Intermediate' | 'Intermediate to advanced';
  /** Whether learners write code on this path */
  coding: 'No coding' | 'Some coding' | 'Coding';
  /** Who the path is for, one sentence */
  whoFor: string;
  /** Plain-English description of the job */
  about: string;
  skills: string[];
  jobTitles: string[];
  steps: CareerPathStep[];
  /** The project that pulls the path together */
  finalProject: string;
  /** Courses planned for this path that are not written yet */
  comingLater?: string[];
  /** Matching 1-on-1 tutoring track id, for learners who want a tutor */
  tutoringTrack?: { id: string; name: string };
  /** Accent colour for the path's card */
  accent: string;
  emoji: string;
};

export const CAREER_PATHS: CareerPath[] = [
  {
    slug: 'ai-data-annotator',
    title: 'AI Data Annotator & Evaluator',
    tagline: 'Help train and check AI systems. A fast, no-coding way into AI work.',
    level: 'Beginner',
    coding: 'No coding',
    whoFor: 'Anyone who writes carefully and pays attention to detail, including students and career changers.',
    about:
      'AI companies need people to label data, write example answers and judge the quality of AI responses. This work shapes how AI assistants behave, and much of it can be done remotely.',
    skills: [
      'How AI models learn from examples',
      'Labelling data clearly and consistently',
      'Rating and testing AI answers with clear criteria',
      'Spotting bias, errors and unsafe content',
      'Finding and winning remote AI work safely',
    ],
    jobTitles: ['AI data annotator', 'AI trainer', 'AI response evaluator', 'Data labelling specialist'],
    steps: [
      { course: 'ai-basics-getting-started-with-ai', why: 'Start with what AI is and how it works, in plain words.' },
      { course: 'ai-prompting-and-data-annotation', why: 'The core skills of the job: prompting, labelling and quality checks.' },
      { course: 'ai-ethics-safety-and-responsible-use', why: 'Learn to recognise bias and unsafe answers, which evaluators are asked to flag.' },
      { course: 'evaluating-ai-systems-llm-evals', why: 'Judge AI answers like a professional, with test sets, rubrics and scores.' },
      { course: 'freelancing-and-earning-with-ai-skills', why: 'Package your skills, find real clients and platforms, and avoid scams.' },
      { course: 'ai-for-job-seekers-and-career-growth', why: 'Polish your CV and interview answers for AI roles.', optional: true },
      { course: 'advanced-ai-for-job-seekers-and-career-growth', why: 'Run a focused job search, prove your skills with a portfolio and negotiate your offer.', optional: true },
    ],
    finalProject:
      'Build an annotation and evaluation portfolio from the course projects: labelled examples, rated AI answers with written reasons, and a small test set you designed.',
    tutoringTrack: { id: 'ai-for-your-job', name: 'AI for Your Job' },
    accent: '#0d9488',
    emoji: '🏷️',
  },
  {
    slug: 'prompt-engineer-ai-workflows',
    title: 'Prompt Engineer & AI Workflow Specialist',
    tagline: 'Use AI to get real work done faster, then automate it for a team.',
    level: 'Beginner to intermediate',
    coding: 'No coding',
    whoFor: 'Office workers, freelancers and small business owners who want to work smarter with AI.',
    about:
      'Organisations want people who can make AI useful every day: writing reliable prompts, building repeatable workflows, and setting up automations and AI agents that save hours each week.',
    skills: [
      'Writing clear, reliable prompts',
      'Using AI assistants as dependable work tools',
      'Designing step-by-step AI workflows',
      'Building no-code automations',
      'Building and testing a simple AI agent',
    ],
    jobTitles: ['Prompt engineer', 'AI workflow specialist', 'Automation specialist', 'AI operations assistant'],
    steps: [
      { course: 'ai-basics-getting-started-with-ai', why: 'A quick foundation in what today’s AI can and cannot do.' },
      { course: 'generative-ai-and-prompt-engineering', why: 'Learn the prompting techniques the rest of the path builds on.' },
      { course: 'claude-2-claude-for-work-and-power-users', why: 'Turn an AI assistant into a dependable work tool with reusable prompts and connected apps.' },
      { course: 'ai-for-productivity-and-workflow-automation', why: 'Turn prompts into everyday workflows that save real time.' },
      { course: 'no-code-ai-automation', why: 'Hand repetitive work to reliable automations, without writing code.' },
      { course: 'no-code-automation-level-2', why: 'Go further: connect any app through its API, handle JSON and lists, and build automations that retry, alert and stay within budget.', optional: true },
      { course: 'build-your-own-ai-agent', why: 'Build an AI agent that completes multi-step tasks for you.' },
    ],
    finalProject:
      'Automate one real workflow for a business or your own work, and write a short before-and-after report showing the time saved.',
    tutoringTrack: { id: 'ai-for-your-job', name: 'AI for Your Job' },
    accent: '#7c3aed',
    emoji: '✍️',
  },
  {
    slug: 'virtual-assistant',
    title: 'Virtual Assistant & Remote Admin',
    tagline: 'Support busy clients from anywhere: inbox, calendar, documents and more.',
    level: 'Beginner',
    coding: 'No coding',
    whoFor: 'Organised people who want reliable remote work, including career changers, graduates and parents working from home.',
    about:
      'Business owners, coaches and small teams around the world hire virtual assistants to run their inbox, calendar, documents, spreadsheets and routine admin. Good VAs are trusted, well organised and use AI and simple automations to get more done.',
    skills: [
      'Managing a client’s inbox and calendar across time zones',
      'Clear, professional emails, calls and updates',
      'Keeping documents, trackers and spreadsheets in order',
      'Using AI tools and no-code automations safely',
      'Finding clients, pricing your work and invoicing',
    ],
    jobTitles: ['Virtual assistant', 'Remote administrative assistant', 'Executive assistant (remote)', 'Online business manager'],
    steps: [
      { course: 'virtual-assistant-and-remote-work-skills', why: 'Learn the core VA skills: communication, inbox, calendar, documents, tasks and data protection.' },
      { course: 'virtual-assistant-level-2', why: 'Step up to executive and specialist support: inbox and calendar at scale, travel, events, help desks and bookkeeping admin.' },
      { course: 'advanced-ai-for-customer-service', why: 'Run AI-powered customer support for clients: knowledge, safe automation, quality checks and clear rules.', optional: true },
      { course: 'excel-and-google-sheets', why: 'Build the spreadsheet skills almost every VA client asks for.' },
      { course: 'ai-for-business-and-small-business-owners', why: 'See how small businesses use AI, so you can help clients do the same.' },
      { course: 'no-code-ai-automation', why: 'Automate repetitive admin so you can serve more clients well.' },
      { course: 'no-code-automation-level-2', why: 'Go further: connect any app through its API, handle JSON and lists, and build automations that retry, alert and stay within budget.', optional: true },
      { course: 'freelancing-and-earning-with-ai-skills', why: 'Find clients, set your prices and grow a steady freelance business.' },
      { course: 'freelancing-level-2', why: 'Grow into a real business: better clients, value pricing, retainers and recurring income.', optional: true },
      { course: 'ai-for-productivity-and-workflow-automation', why: 'Go further with AI-powered workflows for everyday work.', optional: true },
      { course: 'business-communication-and-presentations', why: 'Write and present with confidence for your clients.', optional: true },
    ],
    finalProject:
      'Run a one-week trial for a real or practice client: manage their inbox and calendar, keep a task tracker, and send a short end-of-week report with an invoice.',
    tutoringTrack: { id: 'ai-for-your-job', name: 'AI for Your Job' },
    accent: '#0891b2',
    emoji: '💼',
  },
  {
    slug: 'ai-marketing-content-creator',
    title: 'AI Digital Marketer & Content Creator',
    tagline: 'Plan, create and grow content and campaigns with AI tools.',
    level: 'Beginner',
    coding: 'No coding',
    whoFor: 'Creators, marketers and small business owners who want to reach more people with less effort.',
    about:
      'Businesses of every size need help with social media, search, video and design. AI tools make one person able to do far more, but brands still need people with good judgement, taste and honesty.',
    skills: [
      'Planning campaigns and measuring results with CTR, cost per order and ROAS',
      'Writing marketing copy and social posts with AI',
      'Search (SEO) and social media strategy',
      'Making short videos and content with AI tools',
      'Designing graphics and simple brand identities',
      'Selling your services to clients',
    ],
    jobTitles: ['Digital marketing assistant', 'Social media manager', 'Content creator', 'Freelance marketer'],
    steps: [
      { course: 'digital-marketing-fundamentals', why: 'The foundations: the customer journey, SEO, social media, email, ads and measuring results.' },
      { course: 'ai-basics-getting-started-with-ai', why: 'Understand what AI can do for creative and marketing work.' },
      { course: 'generative-ai-and-prompt-engineering', why: 'Prompting skills that make every creative tool work better.' },
      { course: 'ai-for-marketing-seo-and-social-media', why: 'Plan campaigns, write copy and grow an audience with AI.' },
      { course: 'advanced-ai-for-marketing-seo-and-social-media', why: 'Lead growth: unit economics, content and search at scale, proper tests and measuring what marketing really causes.', optional: true },
      { course: 'advanced-ai-for-online-stores', why: 'Use AI across a growing online store: product data, search, lifecycle marketing, ads measurement and honest pricing.', optional: true },
      { course: 'ai-video-and-content-creation', why: 'Script, make and edit short videos and other content.' },
      { course: 'ai-assisted-graphic-design-and-branding', why: 'Design graphics and brand identities that look professional.' },
      { course: 'freelancing-and-earning-with-ai-skills', why: 'Turn your skills into paid client work.', optional: true },
      { course: 'freelancing-level-2', why: 'Grow freelance work into a steady business with retainers and packages.', optional: true },
      { course: 'dashboards-power-bi-data-studio', why: 'Report campaign results in a clear dashboard.', optional: true },
    ],
    finalProject:
      'Run a one-month content plan for a real or practice brand: posts, a short video, graphics and a simple report on what worked.',
    tutoringTrack: { id: 'digital-design', name: 'Digital Design' },
    accent: '#ea580c',
    emoji: '📣',
  },
  {
    slug: 'ux-ui-designer',
    title: 'UX/UI Designer',
    tagline: 'Research what people need, then design apps and websites that are easy to use.',
    level: 'Beginner',
    coding: 'No coding',
    whoFor: 'Curious, people-focused learners who like solving problems visually, including graphic designers, marketers and career changers.',
    about:
      'Every app and website needs people who understand its users and design screens that work for them. UX/UI designers interview users, map their journeys, design and prototype in Figma, and test with real people before anything is built.',
    skills: [
      'Interviewing users and turning findings into clear problem statements',
      'Mapping user flows, sketching and wireframing',
      'Designing screens in Figma with components and auto layout',
      'Prototyping and running usability tests',
      'Designing accessible products that meet WCAG',
      'Presenting your work as portfolio case studies',
    ],
    jobTitles: ['Junior UX designer', 'UI designer', 'Product designer', 'UX researcher (entry level)', 'Freelance web and app designer'],
    steps: [
      { course: 'ux-research-and-design-in-figma', why: 'The core skills: research, flows, wireframes, Figma, prototyping, testing and accessibility.' },
      { course: 'ai-assisted-graphic-design-and-branding', why: 'Strengthen your visual design: colour, type, layout and branding.' },
      { course: 'website-development-with-ai', why: 'Understand how websites are built, so your designs work in practice.' },
      { course: 'react-for-beginners', why: 'Learn how developers turn designs into apps, and talk to them with confidence.', optional: true },
      { course: 'freelancing-and-earning-with-ai-skills', why: 'Find clients and price freelance design work.', optional: true },
    ],
    finalProject:
      'Redesign one screen flow for a real small business or app: interview five users, create a prototype in Figma, test it with five people, and present the results as a portfolio case study.',
    tutoringTrack: { id: 'digital-design', name: 'Digital Design' },
    accent: '#c026d3',
    emoji: '🎨',
  },
  {
    slug: 'data-analyst',
    title: 'Data Analyst',
    tagline: 'Turn data into clear answers with spreadsheets, SQL, Python and AI.',
    level: 'Beginner to intermediate',
    coding: 'Some coding',
    whoFor: 'People who enjoy puzzles and numbers and want an in-demand, entry-level tech role.',
    about:
      'Data analysts answer questions with data: what is selling, what is changing and why. This path starts with Excel and Google Sheets, then analysis with AI, adds SQL for getting answers straight from databases, then Python for bigger data and a first look at machine learning.',
    skills: [
      'Cleaning and organising messy data',
      'Spreadsheet formulas, pivot tables and charts',
      'SQL queries: filtering, grouping and joining tables',
      'Python for working with data',
      'Explaining findings clearly to non-experts',
      'Understanding how machine learning finds patterns',
    ],
    jobTitles: ['Junior data analyst', 'Reporting analyst', 'Business intelligence assistant', 'Operations analyst'],
    steps: [
      { course: 'excel-and-google-sheets', why: 'Formulas, lookups, pivot tables and charts: the spreadsheet skills every analyst uses daily.' },
      { course: 'excel-and-google-sheets-level-2', why: 'Dynamic arrays, two-way lookups, advanced pivots, Power Query and what-if analysis for faster, more reliable reports.' },
      { course: 'data-analysis-with-ai', why: 'The analysis process from start to finish, using AI to go further with your data.' },
      { course: 'sql-for-beginners', why: 'Ask questions of databases directly, the skill most analyst job adverts list first.' },
      { course: 'sql-level-2', why: 'Window functions, cohorts, retention and fast, safe queries: the SQL that analyst interviews test.' },
      { course: 'dashboards-power-bi-data-studio', why: 'Turn your analysis into interactive dashboards in Power BI and Data Studio that managers check every week.' },
      { course: 'python-1-beginner', why: 'Learn Python from zero, the main language of data analysis.' },
      { course: 'python-2-intermediate', why: 'Work with files, data structures and libraries used by analysts.' },
      { course: 'python-for-data-analysis', why: 'Clean, summarise and chart real sales data with pandas and matplotlib, then write up your findings.' },
      { course: 'machine-learning-essentials', why: 'Understand prediction and pattern-finding, the next step after analysis.' },
      { course: 'ai-for-productivity-and-workflow-automation', why: 'Automate the reports and summaries you make every week.', optional: true },
      { course: 'advanced-ai-for-job-seekers-and-career-growth', why: 'Move into an analyst role: role research, a portfolio, referrals and negotiating your offer.', optional: true },
    ],
    finalProject:
      'Analyse a real public dataset, then present three clear findings with charts and a short written report.',
    tutoringTrack: { id: 'data-analysis', name: 'Data & Analysis' },
    accent: '#d97706',
    emoji: '📊',
  },
  {
    slug: 'ai-business-analyst',
    title: 'AI-Powered Business Analyst',
    tagline: 'Turn business problems into clear requirements, data insights and well-run projects.',
    level: 'Beginner to intermediate',
    coding: 'Some coding',
    whoFor: 'Organised problem-solvers who like working with people and numbers, including administrators, finance and operations staff, and graduates.',
    about:
      'Business analysts sit between business teams and technology. They find out what people really need, write clear requirements and user stories, analyse data to support decisions, and help projects deliver the right thing. AI tools now speed up much of the drafting and analysis, but judgement and communication remain the core of the job.',
    skills: [
      'Gathering requirements and writing user stories',
      'Mapping stakeholders and managing scope',
      'Analysing data in spreadsheets and SQL',
      'Building dashboards that answer business questions',
      'Working in agile teams with Scrum and Kanban',
      'Using AI tools responsibly for analysis and documents',
    ],
    jobTitles: ['Junior business analyst', 'Business systems analyst', 'Product analyst', 'Operations analyst', 'Project coordinator'],
    steps: [
      { course: 'project-management-basics', why: 'Requirements, stakeholders, scope, user stories and agile ways of working.' },
      { course: 'excel-and-google-sheets', why: 'The spreadsheet skills every analyst uses daily.' },
      { course: 'excel-and-google-sheets-level-2', why: 'Lookups, pivots, Power Query and what-if models for business analysis.', optional: true },
      { course: 'sql-for-beginners', why: 'Pull the data you need from databases yourself.' },
      { course: 'sql-level-2', why: 'Rankings, trends and customer analysis in SQL for deeper business questions.', optional: true },
      { course: 'dashboards-power-bi-data-studio', why: 'Present findings in clear, interactive dashboards.' },
      { course: 'ai-for-business-and-small-business-owners', why: 'See where AI creates value in a business, and where it doesn’t.' },
      { course: 'advanced-ai-for-business', why: 'Build costed AI business cases, scorecards and a 12-month roadmap with clear governance.', optional: true },
      { course: 'advanced-ai-for-project-and-operations-management', why: 'Run portfolios with NPV, earned value, risk simulation and operations analytics, with AI kept under control.', optional: true },
      { course: 'ai-for-product-managers', why: 'Go further into product thinking with AI.', optional: true },
      { course: 'business-communication-and-presentations', why: 'Present findings and recommendations clearly to decision-makers.', optional: true },
    ],
    finalProject:
      'Pick a real process at work or in a local business, interview the people involved, write requirements and user stories for an improvement, analyse the data behind it, and present a dashboard and a short recommendation.',
    tutoringTrack: { id: 'data-analysis', name: 'Data & Analysis' },
    accent: '#0369a1',
    emoji: '📋',
  },
  {
    slug: 'web-developer-ai',
    title: 'Web Developer (AI-Assisted)',
    tagline: 'Design, build and launch websites, using AI as your coding partner.',
    level: 'Beginner to intermediate',
    coding: 'Coding',
    whoFor: 'Beginners who like building things they can see, and want a portfolio of real websites.',
    about:
      'Web developers build the websites and web apps people use every day. AI tools now help with much of the typing, but employers still need people who understand the code and can make good decisions.',
    skills: [
      'Planning and designing a website',
      'Building pages that work on phones',
      'Writing JavaScript that makes pages interactive',
      'Building interactive apps with React components and state',
      'Writing and reviewing code with AI help',
      'Adding AI features such as chat and search',
      'Putting a site online',
    ],
    jobTitles: ['Junior web developer', 'Front-end developer', 'Freelance website builder', 'Full-stack developer (junior)'],
    steps: [
      { course: 'web-design-with-ai', why: 'Learn layout, colour and design so your sites look professional.' },
      { course: 'javascript-fundamentals', why: 'Learn JavaScript, the language that makes web pages respond to users.' },
      { course: 'javascript-level-2', why: 'Modules, tools, async patterns, testing and security: JavaScript the way teams write it.', optional: true },
      { course: 'react-for-beginners', why: 'Build interactive web apps from components with React, the most popular front-end library.' },
      { course: 'react-level-2', why: 'Shared state, custom hooks, routing, data loading and tests: React the way real teams build apps.', optional: true },
      { course: 'git-github-and-teamwork', why: 'Save every version of your code and work with a team on GitHub, as every developer job expects.' },
      { course: 'backend-basics-nodejs', why: 'Add a server and database behind your pages, so orders and sign-ups are saved.', optional: true },
      { course: 'website-development-with-ai', why: 'Build and publish real websites step by step.' },
      { course: 'coding-with-ai', why: 'Get faster and more confident writing, testing and fixing code with AI.' },
      { course: 'integrating-ai-into-your-website', why: 'Add AI features that make your sites stand out.' },
      { course: 'advanced-production-ai-web-apps-with-typescript', why: 'Build production-quality web apps in TypeScript.', optional: true },
      { course: 'deploying-ai-apps-to-the-cloud-mlops-basics', why: 'Put apps online reliably and keep them running.', optional: true },
    ],
    finalProject:
      'Launch a live portfolio website plus one AI-powered web feature, such as a chat assistant or smart search, and share the link with employers or clients.',
    tutoringTrack: { id: 'web-architecture', name: 'Web Development' },
    accent: '#2563eb',
    emoji: '🌐',
  },
  {
    slug: 'full-stack-developer',
    title: 'Full-Stack Developer',
    tagline: 'Build both sides of a web app: the pages people use and the server and database behind them.',
    level: 'Beginner to intermediate',
    coding: 'Coding',
    whoFor: 'People who enjoy coding and want to build complete web apps on their own, including career changers and graduates.',
    about:
      'Full-stack developers build the part of an app people see in the browser and the server, API and database that make it work. Small companies and startups especially value people who can build a whole feature from start to finish.',
    skills: [
      'Writing JavaScript for the browser and the server',
      'Building interactive front ends with React',
      'Building APIs with Node.js and Express',
      'Storing and reading data in a database with SQL',
      'Keeping apps secure: validation, passwords and secrets',
      'Working in a team with Git and GitHub, and putting apps online',
    ],
    jobTitles: ['Junior full-stack developer', 'Junior back-end developer', 'Web developer', 'Freelance web app builder'],
    steps: [
      { course: 'javascript-fundamentals', why: 'The language used on both sides of a modern web app.' },
      { course: 'javascript-level-2', why: 'Organised, tested, async JavaScript: the foundation for React and Node.js projects.' },
      { course: 'react-for-beginners', why: 'Build the front end: interactive pages made of components.' },
      { course: 'react-level-2', why: 'A multi-page React app with shared state, data loading, performance and component tests.' },
      { course: 'git-github-and-teamwork', why: 'Save every version of your code and work with a team on GitHub.' },
      { course: 'backend-basics-nodejs', why: 'Build the back end: an API with Node.js and Express, connected to a database.' },
      { course: 'sql-for-beginners', why: 'Write the SQL queries that read and summarise your app’s data.' },
      { course: 'advanced-production-ai-web-apps-with-typescript', why: 'Bring it together in production-quality apps written in TypeScript.' },
      { course: 'deploying-ai-apps-to-the-cloud-mlops-basics', why: 'Put apps online reliably and keep them running.', optional: true },
      { course: 'mobile-apps-with-ai-react-native', why: 'Take your React skills to phones with React Native and Expo.', optional: true },
    ],
    finalProject:
      'Build and publish a complete web app with a React front end, a Node.js API and a database, such as an ordering, booking or tracking app, with the code on GitHub and a live link to share with employers.',
    tutoringTrack: { id: 'web-architecture', name: 'Web Development' },
    accent: '#4f46e5',
    emoji: '🧱',
  },
  {
    slug: 'ai-engineer',
    title: 'AI Engineer',
    tagline: 'Go from your first line of Python to building and shipping AI applications.',
    level: 'Intermediate to advanced',
    coding: 'Coding',
    whoFor: 'Committed learners ready for a longer path toward one of the most sought-after roles in tech.',
    about:
      'AI engineers build software that uses AI models: assistants, document search, agents that complete tasks, and the testing and deployment that keep them safe and reliable.',
    skills: [
      'Professional Python programming',
      'How large language models work',
      'Building AI applications, document search (RAG) and agents',
      'Testing AI systems with evaluations',
      'Deploying AI apps to the cloud',
    ],
    jobTitles: ['AI engineer', 'AI application developer', 'LLM developer', 'Machine learning engineer (junior)'],
    steps: [
      { course: 'python-1-beginner', why: 'The programming foundation everything else builds on.' },
      { course: 'python-2-intermediate', why: 'Write cleaner, larger programs and use libraries confidently.' },
      { course: 'python-3-advanced', why: 'Advanced Python for production-quality code.', optional: true },
      { course: 'intro-to-large-language-models-llm', why: 'Understand how today’s AI models work inside.' },
      { course: 'building-ai-powered-applications', why: 'Connect AI models to real applications.' },
      { course: 'rag-chat-with-your-documents', why: 'Build assistants that answer from your own documents.' },
      { course: 'build-your-own-ai-agent', why: 'Build agents that plan and complete multi-step tasks.' },
      { course: 'connecting-ai-to-your-apps-with-mcp', why: 'Connect AI to other apps and data with MCP.', optional: true },
      { course: 'evaluating-ai-systems-llm-evals', why: 'Prove your AI works with test sets and measurable scores.' },
      { course: 'deploying-ai-apps-to-the-cloud-mlops-basics', why: 'Ship AI apps to the cloud and keep them running.' },
      { course: 'ai-capstone-solve-a-real-problem', why: 'Pull it all together in a real-world project for your portfolio.' },
    ],
    finalProject: 'The AI Capstone course: plan, build, test and present an AI solution to a real problem.',
    tutoringTrack: { id: 'applied-ai-engineering', name: 'Applied AI Engineering' },
    accent: '#db2777',
    emoji: '🤖',
  },
  {
    slug: 'cybersecurity-starter',
    title: 'Cybersecurity Starter',
    tagline: 'Protect people, businesses and AI systems from online attacks.',
    level: 'Beginner to intermediate',
    coding: 'Some coding',
    whoFor: 'Careful, curious people who want an entry-level security role, including IT support staff, career changers and graduates.',
    about:
      'Every organisation needs people who can spot phishing, lock down accounts and devices, respond calmly when something goes wrong and keep personal data safe. Many security careers start in IT support, security operations or governance and compliance, and AI is creating new security work too.',
    skills: [
      'Protecting accounts with password managers, MFA and passkeys',
      'Spotting phishing, scams and business email compromise',
      'Updates, backups and recovering from ransomware',
      'Incident response and data protection laws',
      'Basic scripting and securing AI systems',
    ],
    jobTitles: ['Security operations (SOC) analyst, junior', 'IT support technician', 'Security awareness officer', 'GRC analyst, junior'],
    steps: [
      { course: 'cybersecurity-fundamentals', why: 'The core habits and ideas: accounts, phishing, devices, networks, data and incident response.' },
      { course: 'cybersecurity-level-2', why: 'Frameworks, identity, email security, vulnerabilities, logs and incident response for a real organisation.' },
      { course: 'python-1-beginner', why: 'Learn basic scripting, a skill security analysts use to automate checks and read logs.' },
      { course: 'ai-governance-risk-and-data-protection', why: 'Risk assessments, policies and data protection for organisations.' },
      { course: 'ai-security-prompt-injection-and-red-teaming', why: 'Find and fix weaknesses in AI systems before attackers do.' },
      { course: 'deploying-ai-apps-to-the-cloud-mlops-basics', why: 'See how apps run in the cloud, where much security work now happens.', optional: true },
    ],
    finalProject:
      'Write and present a security plan for a real or practice small business (with the owner’s permission): ranked risks, account and payment rules, backups, network fixes and a one-page incident card.',
    comingLater: ['Networking basics for security', 'Cloud security fundamentals'],
    tutoringTrack: { id: 'digital-professional', name: 'Working as a Developer' },
    accent: '#0f766e',
    emoji: '🔐',
  },
  {
    slug: 'ai-safety-governance',
    title: 'AI Safety & Governance Specialist',
    tagline: 'Help organisations use AI safely, fairly and within the law.',
    level: 'Intermediate',
    coding: 'No coding',
    whoFor: 'People with a background in compliance, law, IT, quality or risk, and anyone who cares about using AI responsibly.',
    about:
      'As more organisations use AI, they need people who can spot risks, write sensible rules, protect personal data and test AI systems for weaknesses before attackers or the public find them.',
    skills: [
      'Recognising AI risks, bias and harms',
      'AI governance policies and data protection',
      'Testing AI systems with evaluations',
      'Prompt injection, red teaming and AI security basics',
    ],
    jobTitles: ['AI governance analyst', 'Responsible AI specialist', 'AI risk and compliance officer', 'AI red-team tester (junior)'],
    steps: [
      { course: 'ai-ethics-safety-and-responsible-use', why: 'The foundations: bias, harms and responsible use.' },
      { course: 'intro-to-large-language-models-llm', why: 'Understand how the AI you will govern actually works.' },
      { course: 'ai-governance-risk-and-data-protection', why: 'Policies, risk assessments and data protection for AI.' },
      { course: 'evaluating-ai-systems-llm-evals', why: 'Check AI systems with evidence, not guesses.' },
      { course: 'ai-security-prompt-injection-and-red-teaming', why: 'Find weaknesses the way attackers would, so they can be fixed.' },
      { course: 'advanced-ai-for-teachers-and-schools', why: 'Govern AI in schools: children’s data, impact assessments, fair assessment and safe tool buying.', optional: true },
      { course: 'advanced-ai-for-hr-and-recruitment', why: 'Govern AI in hiring and HR: adverse impact tests, the EU AI Act, pay equity and worker consultation.', optional: true },
    ],
    finalProject:
      'Write an AI risk assessment and usage policy for a real or practice organisation, backed by a small evaluation and red-team test of one AI tool.',
    accent: '#475569',
    emoji: '🛡️',
  },
];

export const findCareerPath = (slug: string) => CAREER_PATHS.find((p) => p.slug === slug);

/** The career paths that include a course, for "part of this path" links. */
export const careerPathsForCourse = (courseSlug: string) =>
  CAREER_PATHS.filter((p) => p.steps.some((s) => s.course === courseSlug));
