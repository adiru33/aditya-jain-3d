export const profile = {
  name: 'Aditya Jain',
  title: 'Full Stack / Backend Engineer',
  location: 'Jaipur, India',
  email: 'adityajain.ru33@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adityajainru45/',
  github: 'https://github.com/adiru33',
  resume: './assets/Aditya_Jain_Resume.pdf',
  portrait: './assets/aditya-jain.jpeg',
} as const

export const links = {
  sellup: 'https://apps.shopify.com/upseller-product-upsell',
  deliveryTimer: 'https://apps.shopify.com/delivery-timer',
  shopifyStandards: 'https://shopify.dev/docs/apps/launch/built-for-shopify/requirements',
  recovery: 'https://www.linkedin.com/posts/adityajainru45_shopify-shopifyapps-applicationsecurity-activity-7496857199961374721-OJQx',
} as const

interface ExternalLink {
  label: string
  href: string
}

interface Project {
  id: string
  title: string
  subtitle: string
  category: string
  summary: string
  stack: string[]
  details: { title: string, text: string }[]
  links?: ExternalLink[]
}

export const sellup: Project = {
  id: 'sellup',
  title: 'SellUp',
  subtitle: 'Shopify upsells, cross-sells, and add-ons',
  category: 'Ruby on Rails · Live Shopify app',
  summary: 'I independently owned major work on SellUp across architecture, features, releases, and production support. I built a high-volume, event-driven analytics pipeline with Kafka for storefront views, clicks, and orders, using batched database writes to support merchant reporting.',
  stack: ['Ruby on Rails', 'PostgreSQL', 'Redis', 'Shopify REST and GraphQL', 'Webhooks', 'OpenAI', 'Kafka', 'RabbitMQ', 'Sidekiq'],
  details: [
    {
      title: 'Product features and integrations',
      text: 'I worked on product recommendations, AI-assisted variant matching, quick-view experiences, and offers across product pages, carts, checkout, and post-purchase flows. I used Shopify REST and GraphQL APIs, webhooks, and App Bridge to respond to store events and support workflows across changing merchant configurations.',
    },
    {
      title: 'Architecture, delivery, and client communication',
      text: 'I made technical decisions across the Rails application, storefront integrations, analytics service, and background workflows. I handled substantial work from design and implementation through code review, deployment, monitoring, client communication, and production debugging.',
    },
    {
      title: 'Performance and merchant reporting',
      text: 'I improved reporting and usage billing on a PostgreSQL dataset with more than 65 million records. I also built Kafka-based processing for storefront views, clicks, and orders, using batched database writes. RabbitMQ helped route asynchronous work across services.',
    },
    {
      title: 'Quality, security, and recovery',
      text: 'I worked toward Built for Shopify requirements through performance, security, and merchant experience improvements. When the app was delisted, I took technical ownership of the response, updated the Shopify authentication flow following a security assessment, and helped restore the listing within 10 days.',
    },
  ],
  links: [
    { label: 'Shopify App Store listing', href: links.sellup },
    { label: 'Read the recovery case study', href: '#app-store-recovery' },
  ],
}

export const assistant: Project = {
  id: 'ai-assistant',
  title: 'AI Merchant Support Assistant',
  subtitle: 'A Python project for SellUp and Delivery Timer',
  category: 'Python · Applied AI',
  summary: 'I built a chat assistant to answer merchant support questions about both SellUp and Delivery Timer. It retrieves relevant support material through vector search and uses that context to prepare answers about the two products.',
  stack: ['Python', 'FastAPI', 'Pydantic', 'LangGraph', 'LangChain', 'OpenAI embeddings', 'FAISS', 'RAG'],
  details: [
    {
      title: 'Retrieval and orchestration',
      text: 'I used retrieval-augmented generation to search indexed support material before producing an answer. OpenAI embeddings and FAISS support semantic search, and LangGraph coordinates retrieval and the answer workflow.',
    },
    {
      title: 'API, citations, and testing',
      text: 'I built the API in FastAPI and used Pydantic to validate structured responses. The project includes source citations and tests for retrieval, citation validation, and situations where available material does not support a confident answer.',
    },
  ],
}

export const deliveryTimer: Project = {
  id: 'delivery-timer',
  title: 'Delivery Timer',
  subtitle: 'Shopify delivery estimates and timers',
  category: 'Ruby on Rails · Live Shopify app',
  summary: 'Delivery Timer is a live Shopify app used by 9,000+ merchants. I independently owned major development work and helped earn its Built for Shopify badge. The app shows delivery estimates based on product rules, inventory location, destination, time zone, and delivery type.',
  stack: ['Ruby on Rails', 'PostgreSQL', 'Redis', 'Sidekiq', 'Shopify APIs', 'Theme App Extensions', 'Heroku', 'New Relic'],
  details: [
    {
      title: 'What Built for Shopify requires',
      text: 'Shopify reviews real-user speed in the admin, storefront performance, theme integration, and how easily merchants can use the app. For example, Shopify’s current admin target for Largest Contentful Paint, which measures when the main content appears, is 2.5 seconds or less at the 75th percentile.',
    },
    {
      title: 'How I improved performance',
      text: 'I modernized the Rails backend, optimized database queries and background processing, and worked on how the app scaled under load. I used New Relic and Heroku metrics to investigate slow requests, memory pressure, and resource use.',
    },
    {
      title: 'How I improved merchant setup',
      text: 'I built Theme App Extensions with App Blocks and App Embeds so merchants could add delivery estimates in Shopify’s theme editor. I implemented global and product-specific rules, location targeting, holiday schedules, and time zone-aware calculations so merchants could configure the estimates for their own stores.',
    },
  ],
  links: [
    { label: 'Shopify App Store listing', href: links.deliveryTimer },
    { label: 'Built for Shopify requirements', href: links.shopifyStandards },
  ],
}

export const redmine: Project = {
  id: 'redmine',
  title: 'Redmine Support Platform',
  subtitle: 'Shared ticketing and approvals',
  category: 'Ruby on Rails · AWS',
  summary: 'I customized Redmine into a shared support platform where several communities could manage their own projects, request categories, and approval workflows.',
  stack: ['Ruby on Rails', 'Redmine', 'PostgreSQL', 'JavaScript', 'REST APIs', 'AWS'],
  details: [
    {
      title: 'Ticket workflows and deployment',
      text: 'I implemented role-based submission, assignment, moderation, and community approval with deadlines and status tracking. I integrated external data into request forms, added administrative controls and notifications, and deployed the customized Rails application on AWS.',
    },
  ],
}

export interface Story {
  id: string
  project: string
  title: string
  problem: string
  complexity: string
  investigation: string
  solution: string
  impact: string
  link?: ExternalLink
}

export const stories: Story[] = [
  {
    id: 'app-store-recovery',
    project: 'SellUp · Ownership When It Matters Most',
    title: 'Restoring SellUp under business pressure',
    problem: 'A security incident led to SellUp’s removal from the Shopify App Store.',
    complexity: 'Merchant operations and business continuity were at stake. Remediation had to move quickly while meeting Shopify’s review and verification requirements.',
    investigation: 'I reviewed production logs to assess merchant impact, understand the incident, and identify which areas needed remediation.',
    solution: 'I prioritized the recovery work, coordinated credential rotation, and took responsibility for updating the Shopify authentication flow after a security assessment. I worked through testing, documented the fixes, and resubmitted the app for review.',
    impact: 'Shopify restored the listing within 10 days.',
    link: { label: 'Read the LinkedIn post and discussion', href: links.recovery },
  },
  {
    id: 'postgresql-scale',
    project: 'SellUp · PostgreSQL',
    title: 'Optimizing workloads across 65M+ records',
    problem: 'Slow PostgreSQL queries affected reporting in a separate analytics service.',
    complexity: 'The service handled ongoing reads and writes across more than 65 million records. Reporting had to share capacity with event processing.',
    investigation: 'I checked which PostgreSQL queries accounted for the most time and traced how reporting workloads fetched their data.',
    solution: 'I changed query and data retrieval patterns, revised indexes, and used Redis caching where it helped reduce repeated reads.',
    impact: 'Reporting queries ran faster while the service continued processing storefront activity.',
  },
  {
    id: 'dashboard-performance',
    project: 'SellUp · Merchant reporting',
    title: 'Bringing a dashboard operation from minutes to seconds',
    problem: 'One dashboard operation took about five minutes.',
    complexity: 'The dashboard drew on a large analytics dataset that was also being written to.',
    investigation: 'I identified the PostgreSQL reads that made up most of the elapsed time.',
    solution: 'I changed how the dashboard requested its reporting data and optimized the queries it depended on.',
    impact: 'The operation went from about five minutes to seconds.',
  },
  {
    id: 'billing-scheduler',
    project: 'SellUp · Usage billing',
    title: 'Reducing a three-hour billing job to around one minute',
    problem: 'A twice-daily job that created and updated usage charges took about three hours to run.',
    complexity: 'Merchant charges were based on upsell views, so the job had to query large analytics tables while preserving accurate usage calculations.',
    investigation: 'I traced the runtime to the PostgreSQL queries that read the analytics dataset.',
    solution: 'I improved the indexes used by the billing queries.',
    impact: 'The job’s runtime fell to around one minute.',
  },
  {
    id: 'production-traffic',
    project: 'Startbit · Production Rails workloads',
    title: 'Tuning the web and database layers under high traffic',
    problem: 'High request volume and traffic spikes put pressure on request handling.',
    complexity: 'The number of Puma workers and threads had to fit the capacity of the database connection pool and the available infrastructure.',
    investigation: 'I monitored request bottlenecks and examined how concurrency, connection pools, and caching affected production behavior.',
    solution: 'I tuned Heroku dynos, Puma workers and threads, PostgreSQL connection pools, and Redis caching.',
    impact: 'I scaled and monitored production Rails workloads reaching 400+ requests per second.',
  },
  {
    id: 'infrastructure-capacity',
    project: 'Heroku · Infrastructure efficiency',
    title: 'Handling the same traffic with fewer web dynos',
    problem: 'A production workload used 10–12 Heroku web dynos to handle its traffic.',
    complexity: 'Web concurrency and database connections had to be sized together to make better use of each dyno.',
    investigation: 'I looked at how worker and thread settings interacted with connection pooling. My infrastructure work on Delivery Timer also included memory pressure and resource utilization.',
    solution: 'I adjusted web concurrency and tuned database connection pooling for the workload.',
    impact: 'The same traffic could run on 3–4 web dynos.',
  },
  {
    id: 'shopify-authentication',
    project: 'SellUp · Application security',
    title: 'Modernizing authentication during recovery',
    problem: 'A security assessment highlighted the need to update the app’s Shopify authentication flow.',
    complexity: 'The change had to preserve merchant access and be ready within the recovery window.',
    investigation: 'I used the assessment and the app’s integration behavior to determine which authentication work to prioritize.',
    solution: 'I led the authentication update and verified the updated flow as part of the app’s broader remediation.',
    impact: 'The authentication work was completed before the app was submitted back to Shopify.',
  },
  {
    id: 'event-processing',
    project: 'SellUp · Event-driven analytics',
    title: 'Processing storefront analytics in the background',
    problem: 'Product views, clicks, and orders generated continuous analytics events.',
    complexity: 'The same analytics data served reporting reads and frequent writes.',
    investigation: 'I examined how events were processed and how the analytics service wrote them to PostgreSQL.',
    solution: 'I built Kafka-based storefront event processing with batched writes. I used RabbitMQ to route asynchronous work between services.',
    impact: 'The analytics service supported merchant reporting while event processing ran separately from storefront requests.',
  },
  {
    id: 'storefront-reliability',
    project: 'SellUp and Delivery Timer · Production support',
    title: 'Debugging merchant-specific storefront behavior',
    problem: 'Storefront behavior could vary across merchant settings, Shopify themes, and third-party app integrations.',
    complexity: 'Issues could depend on a specific combination of theme JavaScript, integrations, location rules, and merchant configuration.',
    investigation: 'I reviewed production behavior and investigated theme conflicts, third-party integrations, and merchant-specific settings.',
    solution: 'I resolved storefront compatibility and integration issues and used Shopify’s theme extension mechanisms to support newer themes.',
    impact: 'Merchants could continue using the app’s features across varied storefronts and configurations.',
  },
]

export const expertise = [
  { title: 'Backend engineering', icon: 'backend', text: 'Ruby, Rails, REST and GraphQL APIs, authentication, authorization, RSpec, and Sidekiq jobs.' },
  { title: 'Frontend and merchant UX', icon: 'frontend', text: 'React, JavaScript, HTML, CSS, Polaris, and merchant workflows.' },
  { title: 'Databases and caching', icon: 'data', text: 'PostgreSQL, Redis, Active Record, query plans, indexing, caching, batching, and connection pools.' },
  { title: 'Messaging and distributed systems', icon: 'messaging', text: 'Kafka, RabbitMQ, event-driven analytics, inter-service communication, and background processing.' },
  { title: 'Cloud and infrastructure', icon: 'cloud', text: 'Heroku dynos, Puma workers and threads, production deployment, and AWS on Redmine.' },
  { title: 'Monitoring and debugging', icon: 'monitoring', text: 'New Relic, Heroku Metrics, Rails Console, production logs, memory profiling, and root-cause investigation.' },
  { title: 'Shopify ecosystem', icon: 'shopify', text: 'Admin REST and GraphQL APIs, webhooks, App Bridge, embedded apps, session tokens, app proxies, Theme App Extensions, and checkout extensions.' },
  { title: 'Python & Applied AI', icon: 'ai', text: 'Python, FastAPI, Pydantic, LangChain, LangGraph, OpenAI APIs, FAISS, RAG, vector databases, semantic search, and LLM tool calling. Development tools include GitHub Copilot, Claude Code, and agentic coding workflows.' },
] as const

export const credentials = [
  { name: 'Shopify Foundations Certification', detail: 'Shopify · Issued June 2023 · Expired June 2025', shopify: true },
  { name: 'Product Education: Upgrade Shopify Checkout', detail: 'Shopify · Issued November 2023 · Expired November 2025', shopify: true },
  { name: 'Ruby on Rails Framework Subject Matter Professional', detail: 'Edchart · Issued May 2025', shopify: false },
  { name: 'Microsoft Certified: Azure AI Fundamentals', detail: 'Microsoft · Issued July 2022', shopify: false },
]
