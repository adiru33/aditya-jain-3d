import {
  Activity,
  BadgeCheck,
  Boxes,
  Braces,
  Cloud,
  Database,
  Download,
  Github,
  Linkedin,
  ListChecks,
  Mail,
  MapPin,
  Minus,
  Package,
  Plus,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Timer,
  Workflow,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { assistant, credentials, deliveryTimer, expertise, links, profile, redmine, sellup, stories } from './content'
import { useEffect } from 'react'
import type { Story } from './content'
import { MirrorScene } from './MirrorScene'

const metrics = [
  { value: '65M+', label: 'PostgreSQL records', detail: 'Query and index optimization on large analytics tables.', story: 'postgresql-scale', icon: Database },
  { value: '5 min → seconds', label: 'Dashboard operation', detail: 'Changed how SellUp retrieved reporting data.', story: 'dashboard-performance', icon: Activity },
  { value: '3 hrs → ~1 min', label: 'Scheduled billing job', detail: 'Optimized indexes for usage-charge calculations.', story: 'billing-scheduler', icon: Timer },
  { value: '10–12 → 3–4', label: 'Heroku web dynos', detail: 'Handled the same traffic by tuning web concurrency and database pools.', story: 'infrastructure-capacity', icon: Cloud },
  { value: '400+ req/s', label: 'Production web traffic', detail: 'Scaled and monitored Rails workloads at Startbit.', story: 'production-traffic', icon: Workflow },
] as const

const skillIcons = {
  backend: Braces,
  frontend: ScanLine,
  data: Database,
  messaging: Workflow,
  cloud: Cloud,
  monitoring: Activity,
  shopify: Boxes,
  ai: Sparkles,
} as const

function DisclosureIcon() {
  return (
    <span className="disclosure-icon" aria-hidden="true">
      <Plus className="icon-open" size={17} />
      <Minus className="icon-close" size={17} />
    </span>
  )
}

function ResumeLink({ className }: { className?: string }) {
  return (
    <a className={className} href={profile.resume} download="Aditya_Jain_Resume.pdf">
      <Download size={17} aria-hidden="true" /> Download résumé
    </a>
  )
}

function SocialLinks() {
  return (
    <ul className="social-links" aria-label="Professional profiles">
      <li><a href={profile.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a></li>
      <li><a href={profile.github}><Github size={17} aria-hidden="true" /> GitHub</a></li>
    </ul>
  )
}

function openCase(id: string) {
  const section = document.getElementById(id)
  if (section instanceof HTMLDetailsElement) section.open = true
}

function Hero() {
  return (
    <>
      <section className="hero container" id="intro" aria-labelledby="name">
        <MirrorScene />
        <div className="hero-copy">
          <p className="eyebrow">{profile.title}</p>
          <h1 id="name">Aditya Jain</h1>
          <p className="hero-discipline">Ruby on Rails &amp; Python</p>
          <p className="hero-intro">
            I own development and production work on live Shopify apps serving a large merchant base. Over about four
            years at Startbit IT Solutions, I’ve worked directly with technical clients, shipped features in Rails,
            and built merchant support workflows in Python.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work</a>
            <ResumeLink className="button button-secondary" />
            <a className="text-link" href="#contact">Contact me</a>
          </div>
          <SocialLinks />
          <p className="location"><MapPin size={15} aria-hidden="true" />{profile.location}</p>
        </div>
      </section>

      <div className="container">
        <section className="hero-highlights" aria-label="Selected engineering outcomes">
          <a href="#app-store-recovery" onClick={() => openCase('app-store-recovery')}>
            <ShieldCheck size={19} aria-hidden="true" />
            <span><strong>SellUp relisted within 10 days</strong><small>App Store recovery under business pressure</small></span>
          </a>
          <a href={links.deliveryTimer}>
            <BadgeCheck size={19} aria-hidden="true" />
            <span><strong>Built for Shopify</strong><small>Delivery Timer · Shopify App Store</small></span>
          </a>
          <a href="#postgresql-scale" onClick={() => openCase('postgresql-scale')}>
            <Database size={19} aria-hidden="true" />
            <span><strong>65M+ records</strong><small>PostgreSQL workloads optimized</small></span>
          </a>
        </section>
      </div>
    </>
  )
}

type Project = typeof sellup
type ProjectStep = readonly [label: string, icon: LucideIcon]

const projects: { project: Project; diagram: string; steps: readonly ProjectStep[]; badge?: string }[] = [
  { project: sellup, diagram: 'Storefront analytics pipeline', steps: [
    ['Storefront events', Boxes], ['Apache Kafka', Workflow], ['Merchant reporting', Database],
  ] },
  { project: assistant, diagram: 'How the assistant answers', steps: [
    ['Merchant question', Braces], ['Vector search', Database], ['Answer with context', Sparkles],
  ] },
  { project: deliveryTimer, diagram: 'Delivery estimate', badge: 'Built for Shopify', steps: [
    ['Inventory', Package], ['Delivery rules', MapPin], ['Estimated arrival', Timer],
  ] },
  { project: redmine, diagram: 'Support workflow', steps: [
    ['Request', Braces], ['Review', ListChecks], ['Approval', BadgeCheck],
  ] },
]

function ProjectCard({ project, diagram, steps, badge }: typeof projects[number]) {
  return (
    <article className="project" id={project.id} aria-labelledby={project.id + '-title'}>
      <figure className="project-art">
        <figcaption className="eyebrow">{diagram}</figcaption>
        <ol className="system-flow">
          {steps.map(([label, Icon]) => (
            <li key={label}>
              <span className="system-object" aria-hidden="true"><Icon size={25} strokeWidth={1.5} /></span>
              <span>{label}</span>
            </li>
          ))}
        </ol>
      </figure>
      <div className="project-copy">
        <div className="project-category">
          <p className="eyebrow">{project.category}</p>
          {badge && <span className="status"><BadgeCheck size={15} aria-hidden="true" />{badge}</span>}
        </div>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.summary}</p>
        <details className="project-details">
          <summary>Read the case study <DisclosureIcon /></summary>
          <div className="project-details-body">
            {project.details.map(detail => (
              <div key={detail.title}>
                <h4>{detail.title}</h4>
                <p>{detail.text}</p>
              </div>
            ))}
            <div className="stack"><strong>Stack</strong><p>{project.stack.join(' · ')}</p></div>
          </div>
        </details>
        {project.links && (
          <ul className="project-links">
            {project.links.map(link => <li key={link.href}><a className="text-link" href={link.href}>{link.label}</a></li>)}
          </ul>
        )}
      </div>
    </article>
  )
}

function PortfolioProjects() {
  return (
    <section className="section container" id="work" aria-labelledby="work-title">
      <div className="work-heading">
        <h2 id="work-title">Featured work</h2>
        <nav className="project-index" aria-label="Jump to a project">
          <a href="#sellup">SellUp</a>
          <a href="#ai-assistant">AI Assistant</a>
          <a href="#delivery-timer">Delivery Timer</a>
          <a href="#redmine">Redmine</a>
        </nav>
      </div>
      <div className="project-grid">
        {projects.map(entry => <ProjectCard key={entry.project.id} {...entry} />)}
      </div>
    </section>
  )
}

const storyRows = [
  ['The problem', 'problem'],
  ['The complexity', 'complexity'],
  ['Investigation', 'investigation'],
  ['Technical solution', 'solution'],
  ['Business impact', 'impact'],
] as const

function CaseStudy({ story, featured = false }: { story: Story, featured?: boolean }) {
  return (
    <details className={`case-study ${featured ? 'case-featured' : ''}`} id={story.id} open={featured || undefined}>
      <summary>
        <span><span className="case-project">{story.project}</span><span className="case-title">{story.title}</span></span>
        <DisclosureIcon />
      </summary>
      <div className="case-body">
        <dl>
          {storyRows.map(([label, key]) => (
            <div className={key === 'impact' ? 'case-impact' : undefined} key={key}>
              <dt>{label}</dt><dd>{story[key]}</dd>
            </div>
          ))}
        </dl>
        {story.link && <a className="text-link" href={story.link.href}>{story.link.label}</a>}
      </div>
    </details>
  )
}

function Engineering() {
  return (
    <section className="section section-line container" id="engineering" aria-labelledby="engineering-title">
      <h2 id="engineering-title">Engineering at Scale</h2>
      <p className="section-lede">
        I work across the layers that keep live Shopify apps reliable, including PostgreSQL and Redis, Shopify
        webhooks, event-driven analytics, and the web and worker processes that serve merchant traffic.
      </p>
      <dl className="outcomes">
        {metrics.map(metric => (
          <div key={metric.label}>
            <dt><metric.icon size={21} strokeWidth={1.5} aria-hidden="true" />{metric.label}</dt>
            <dd className="metric-value">
              <a href={'#' + metric.story} onClick={() => openCase(metric.story)}>{metric.value}</a>
            </dd>
            <dd>{metric.detail}</dd>
          </div>
        ))}
      </dl>
      <div className="challenge-heading">
        <h3>Production case studies</h3>
      </div>
      <div className="case-list">
        {stories.map((story, index) => <CaseStudy key={story.id} story={story} featured={index === 0} />)}
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section section-line container" id="about" aria-labelledby="about-title">
      <div className="about-layout">
        <div>
          <h2 id="about-title">About me</h2>
          <p className="section-lede">
            I’m a backend-focused full-stack engineer based in Jaipur. I’ve independently owned major work on
            SellUp and Delivery Timer, two live Shopify apps that serve a large merchant base. I take features
            from architecture through rollout and support, and troubleshoot issues across Rails, Shopify webhooks,
            background jobs, and merchant storefronts.
          </p>
          <p className="about-continuation">
            I work directly with technical clients to clarify requirements, explain implementation trade-offs,
            and coordinate releases. During production incidents, I explain the impact, share progress, and
            follow through on the fix.
          </p>
        </div>
        <dl className="approach">
          <div><dt>Independent ownership</dt><dd>Make technical decisions, ship releases, and monitor how they behave in production.</dd></div>
          <div><dt>Code review and debugging</dt><dd>Review for correctness and maintainability. Use logs, production metrics, and query timings to diagnose issues.</dd></div>
          <div><dt>Merchant UI/UX</dt><dd>Build clear merchant workflows and integrations that fit different storefronts and Shopify themes.</dd></div>
          <div><dt>Data structures and algorithms</dt><dd>Apply algorithmic thinking to business rules, such as resolving product, location, and time-zone rules for a delivery estimate.</dd></div>
        </dl>
      </div>
      <h3 className="subheading">Technical expertise</h3>
      <div className="expertise-grid">
        {expertise.map(skill => {
          const Icon = skillIcons[skill.icon]
          return (
            <div className="skill" key={skill.title}>
              <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
              <h4>{skill.title}</h4>
              <p>{skill.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section section-line container" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience &amp; credentials</h2>
      <div className="experience-layout">
        <div className="timeline">
          <div className="timeline-entry">
            <p className="eyebrow">December 2022–present</p>
            <h3>Web Developer</h3>
            <p className="organization">Startbit IT Solutions Pvt. Ltd.</p>
            <p>
              I’ve owned <strong>7 projects end to end</strong>, from requirements and technical design through deployment,
              monitoring, and production support. I work directly with technical clients on integrations, releases,
              and incident updates.
            </p>
          </div>
          <div className="timeline-entry">
            <p className="eyebrow">2019–2023</p>
            <h3>B.Tech in Computer Science</h3>
            <p className="organization">Poornima Institute of Engineering &amp; Technology, Jaipur</p>
          </div>
          <div className="award">
            <BadgeCheck size={22} aria-hidden="true" />
            <div><h3>Star Performer of the Year</h3><p>Recognized for high-impact delivery and project ownership.</p></div>
          </div>
        </div>
        <div className="credentials">
          <h3>Certifications</h3>
          <ul>
            {credentials.map(credential => (
              <li key={credential.name}>
                <BadgeCheck className={credential.shopify ? 'credential-shopify' : undefined} size={18} aria-hidden="true" />
                <div><strong>{credential.name}</strong><p>{credential.detail}</p></div>
              </li>
            ))}
          </ul>
          <a className="text-link" href={profile.linkedin}>Credentials on LinkedIn</a>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    const expandLinkedCase = () => openCase(window.location.hash.slice(1))
    expandLinkedCase()
    window.addEventListener('hashchange', expandLinkedCase)
    return () => window.removeEventListener('hashchange', expandLinkedCase)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead">
        <div className="container masthead-inner">
          <a className="wordmark" href="#intro" aria-label="Aditya Jain, introduction">
            <span className="brand-mark" aria-hidden="true" />{profile.name}
          </a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#engineering">Engineering</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main">
        <Hero />
        <PortfolioProjects />
        <Engineering />
        <About />
        <Experience />
      </main>
      <footer className="footer" id="contact" aria-labelledby="contact-title">
        <div className="container footer-inner">
          <div className="contact-main">
            <h2 id="contact-title">Get in touch</h2>
            <p>For full-stack and backend engineering opportunities.</p>
            <a className="email" href={`mailto:${profile.email}`}><Mail size={20} aria-hidden="true" />{profile.email}</a>
          </div>
          <div className="contact-links">
            <ResumeLink className="button button-secondary" />
            <SocialLinks />
          </div>
        </div>
      </footer>
    </>
  )
}
