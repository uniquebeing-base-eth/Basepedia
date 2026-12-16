import { useEffect, useState, type ReactNode, type MouseEventHandler } from 'react'
import {
  ArrowRight,
  Blocks,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Database,
  ExternalLink,
  Github,
  Menu,
  MonitorCheck,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  WalletCards,
  X,
} from 'lucide-react'

const repoUrl = 'https://github.com/uniquebeing-base-eth/basepedia-skills'
const docsUrl = 'https://docs.base.org'
const installCommand = 'npx skills add uniquebeing-base-eth/basepedia-skills'

const topics = [
  'Base Network',
  'Developer Tools',
  'Smart Contracts',
  'DeFi Protocols',
  'Stablecoins',
  'Tokenized Stocks',
  'AI Agents',
  'Grants & Funding',
  'Governance',
  'Ecosystem Intelligence',
  'Payments',
  'Oracles',
  'Bridges',
  'Wallet Infrastructure',
  'Transaction Safety',
  'Growth & Analytics',
  'Product Research',
]

const skills = [
  {
    name: 'Basepedia',
    label: 'ECOSYSTEM & DEVELOPMENT',
    description:
      'Your technical knowledge base for building on Base. Understand the network, developer tooling, smart contracts, DeFi protocols, stablecoins, tokenized assets, grants, governance, AI agents and ecosystem infrastructure.',
    icon: Blocks,
  },
  {
    name: 'Basepedia Growth',
    label: 'PRODUCT & GROWTH',
    description:
      'Move beyond writing code. Research product opportunities, validate ideas, understand competitors, improve UX, plan launches, measure analytics, explore monetization and grow your Base application.',
    icon: TrendingUp,
  },
  {
    name: 'Basepedia Watch',
    label: 'SOURCE MONITORING',
    description:
      'Monitor upstream documentation, repositories and ecosystem sources. Identify potential changes, outdated references and deployment updates through read-only checks and reviewable reports.',
    icon: MonitorCheck,
  },
]

const evidence = [
  {
    title: 'Official Sources',
    description: 'Documentation, protocol repositories, deployment manifests and official announcements.',
    icon: BookOpen,
  },
  {
    title: 'Onchain Evidence',
    description: 'Contract deployments, explorer records, transactions and observable network activity.',
    icon: Network,
  },
  {
    title: 'Verified Information',
    description: 'Source-code verification, confirmed addresses and evidence-backed technical references.',
    icon: ShieldCheck,
  },
  {
    title: 'Transparent Uncertainty',
    description: 'Unverified addresses, incomplete records, third-party observations and unavailable information are clearly distinguished.',
    icon: Search,
  },
]

const workflows = [
  ['Validate an idea before building', 'Explore existing Base applications, competitors, ecosystem gaps and potential opportunities.'],
  ['Find the right smart contract', 'Research protocol deployments, contract addresses, verification evidence and official documentation.'],
  ['Integrate a DeFi protocol', 'Understand protocol architecture, contracts, ABIs, integration references and implementation considerations.'],
  ['Set up a Base project', 'Find network configuration, SDKs, wallet infrastructure, development tools and deployment instructions.'],
  ['Explore funding opportunities', 'Research Base grants, ecosystem programs, accelerators and application requirements.'],
  ['Prepare a product for launch', 'Research product positioning, UX, acquisition, analytics, monetization and growth strategies.'],
  ['Monitor ecosystem changes', 'Review upstream documentation and repository changes to identify potentially outdated information.'],
]

const sources = [
  ['Base', docsUrl],
  ['BaseScan', 'https://basescan.org'],
  ['Coinbase Developer Platform', 'https://docs.cdp.coinbase.com'],
  ['The Graph', 'https://thegraph.com/'],
  ['DeFiLlama', 'https://defillama.com/'],
  ['Morpho', 'https://docs.morpho.org/'],
  ['Aave', 'https://aave.com/docs'],
  ['Uniswap', 'https://docs.uniswap.org/'],
  ['Aerodrome', 'https://aerodrome.financial/docs'],
  ['Compound', 'https://docs.compound.finance/'],
] as const

const faqs = [
  ['What is Basepedia?', 'Basepedia is an open-source collection of Agent Skills that helps AI coding agents access organized knowledge and resources for building on Base.'],
  ['Is Basepedia a website or an npm package?', 'The primary product is an installable Agent Skills repository. This website is its public landing page.'],
  ['How do I install Basepedia?', `Run:\n${installCommand}`],
  ['Where can I find Base documentation?', 'Visit https://docs.base.org.'],
  ['Is Basepedia officially maintained by Base?', 'No. Basepedia is a community-built open-source project and is not an official Base product.'],
  ['Does Basepedia contain verified smart contract addresses?', 'It provides contract references and verification evidence where available. Coverage is evolving, and unknown or unverified information must never be presented as confirmed.'],
]

function ExternalLinkIcon({
  children,
  href,
  className = '',
  onClick,
}: {
  children: ReactNode
  href: string
  className?: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
      {children}
    </a>
  )
}

function CopyButton({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false)

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(installCommand)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <button className={`copy-button ${compact ? 'compact' : ''}`} type="button" onClick={copyCommand} aria-live="polite">
      {copied ? <Check size={16} /> : <Copy size={16} />}
      <span>{copied ? 'Copied' : 'Copy'}</span>
    </button>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState<number>(0)

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <a className="wordmark" href="#overview" aria-label="Basepedia home" onClick={closeMenu}>
            <img className="wordmark-mark" src="/basepedia-mark.svg" alt="" aria-hidden="true" />
            Basepedia
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <a href="#overview">Overview</a>
            <a href="#skills">Skills</a>
            <a href="#sources">Data Sources</a>
            <ExternalLinkIcon href={repoUrl}><Github size={15} /> GitHub</ExternalLinkIcon>
            <ExternalLinkIcon href={repoUrl} className="nav-cta">Get Started</ExternalLinkIcon>
          </nav>

          <button
            className="menu-button"
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
            <a href="#overview" onClick={closeMenu}>Overview</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#sources" onClick={closeMenu}>Data Sources</a>
            <ExternalLinkIcon href={repoUrl} onClick={closeMenu}>GitHub <ArrowRight size={16} /></ExternalLinkIcon>
            <ExternalLinkIcon href={repoUrl} className="mobile-cta" onClick={closeMenu}>Get Started</ExternalLinkIcon>
          </nav>
        )}
      </header>

      <main>
        <section className="hero" id="overview">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><Sparkles size={14} /> Open Agent Skills for Base</div>
              <h1>Know the Base ecosystem <em>before you build.</em></h1>
              <p className="hero-lede">
                Everything your AI coding agent needs to understand the Base ecosystem. Explore smart contracts, DeFi protocols, developer tools, ecosystem intelligence, AI agents and growth resources — all through open-source Agent Skills.
              </p>
              <div className="hero-actions">
                <ExternalLinkIcon href={repoUrl} className="button button-primary">Get Started <ArrowRight size={17} /></ExternalLinkIcon>
                <ExternalLinkIcon href={docsUrl} className="button button-secondary">Read Base Docs <ArrowRight size={17} /></ExternalLinkIcon>
              </div>
            </div>

            <div className="hero-console" aria-label="Basepedia installation command">
              <div className="console-top">
                <div className="console-dots"><i /><i /><i /></div>
                <span>install.sh</span>
              </div>
              <div className="console-body">
                <div className="prompt-line"><span>$</span><code>{installCommand}</code></div>
                <CopyButton />
              </div>
              <div className="console-status"><span /> Community skill package</div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <div>
              <span className="section-kicker">THE SKILLS</span>
              <h2>Everything you need to build on Base.</h2>
            </div>
            <p>Basepedia organizes ecosystem knowledge, technical references and development workflows into specialized skills your AI agent can access when needed.</p>
          </div>

          <div className="skill-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <article className={`skill-card skill-card-${index + 1}`} key={skill.name}>
                  <div className="skill-card-top">
                    <span className="skill-label">{skill.label}</span>
                    <div className="skill-icon"><Icon size={22} strokeWidth={1.7} /></div>
                  </div>
                  <div>
                    <h3>{skill.name}</h3>
                    <p>{skill.description}</p>
                  </div>
                  <ExternalLinkIcon href={repoUrl} className="card-link">View on GitHub <ArrowRight size={16} /></ExternalLinkIcon>
                </article>
              )
            })}
          </div>
        </section>

        <section className="section topics-section">
          <div className="topics-heading">
            <span className="section-kicker">TOPIC CLUSTERS</span>
            <h2>One ecosystem. <em>Multiple layers of knowledge.</em></h2>
          </div>
          <div className="topic-cloud">
            {topics.map((topic, index) => (
              <span className={index % 5 === 0 ? 'topic topic-blue' : 'topic'} key={topic}>{topic}</span>
            ))}
          </div>
        </section>

        <section className="evidence-section">
          <div className="section evidence-inner">
            <div className="evidence-heading">
              <span className="section-kicker light">EVIDENCE STANDARD</span>
              <h2>Built on evidence, <em>not assumptions.</em></h2>
              <p>AI agents need reliable information when interacting with smart contracts and financial infrastructure. Basepedia emphasizes source-backed information, transparent verification and clear distinctions between confirmed facts and unknowns.</p>
            </div>
            <div className="evidence-grid">
              {evidence.map((item) => {
                const Icon = item.icon
                return (
                  <article className="evidence-card" key={item.title}>
                    <Icon size={21} />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                )
              })}
            </div>
            <div className="evidence-note">
              <span>NOTE</span>
              <p>Basepedia is an evolving knowledge resource. Always revisit original sources when working with time-sensitive deployments, prices, grants or protocol updates.</p>
            </div>
          </div>
        </section>

        <section className="section workflows-section">
          <div className="section-heading compact-heading">
            <div>
              <span className="section-kicker">BUILDER WORKFLOWS</span>
              <h2>What builders ask.</h2>
            </div>
            <p>Practical questions, answered with ecosystem knowledge and development references.</p>
          </div>
          <div className="workflow-grid">
            {workflows.map(([title, description], index) => (
              <article className="workflow-card" key={title}>
                <span className="workflow-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section sources-section" id="sources">
          <div className="section-heading compact-heading">
            <div>
              <span className="section-kicker">DATA SOURCES</span>
              <h2>Grounded in original sources.</h2>
            </div>
            <p>Basepedia organizes information from official documentation, protocol teams, blockchain explorers, APIs and ecosystem infrastructure.</p>
          </div>
          <div className="source-grid">
            {sources.map(([name, url]) => (
              <ExternalLinkIcon href={url} className="source-card" key={name}>
                <span className="source-glyph"><Database size={16} /></span>
                <span>{name}</span>
                <ExternalLink size={14} />
              </ExternalLinkIcon>
            ))}
          </div>
        </section>

        <section className="installation-section" id="installation">
          <div className="installation-inner">
            <div>
              <span className="section-kicker light">GET STARTED</span>
              <h2>Give your AI agent the context to build on Base.</h2>
              <p>Install Basepedia from GitHub and bring Base ecosystem knowledge directly into your development workflow.</p>
              <div className="installation-actions">
                <ExternalLinkIcon href={repoUrl} className="button button-white">Get Started <ArrowRight size={17} /></ExternalLinkIcon>
                <ExternalLinkIcon href={repoUrl} className="button button-dark">View Source Code <Github size={17} /></ExternalLinkIcon>
              </div>
            </div>
            <div className="installation-command">
              <code><span>$</span> {installCommand}</code>
              <CopyButton compact />
            </div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="faq-layout">
            <div className="faq-heading">
              <span className="section-kicker">FAQ</span>
              <h2>Questions, answered clearly.</h2>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={question}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                    <span>{question}</span>
                    <ChevronDown size={20} />
                  </button>
                  {openFaq === index && <p>{answer}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="final-cta-inner">
            <span className="section-kicker light">BUILD WITH CONTEXT</span>
            <h2>Build on Base. <em>Build with context.</em></h2>
            <p>Explore the open-source skills, understand the ecosystem and give your AI coding agent the knowledge to build better.</p>
            <div className="final-actions">
              <ExternalLinkIcon href={repoUrl} className="button button-white">Explore Basepedia on GitHub <ArrowRight size={17} /></ExternalLinkIcon>
              <ExternalLinkIcon href={docsUrl} className="button button-blue-outline">Read Base Documentation <ArrowRight size={17} /></ExternalLinkIcon>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <div className="footer-brand">
            <a className="wordmark" href="#overview">
              <img className="wordmark-mark" src="/basepedia-mark.svg" alt="" aria-hidden="true" />
              Basepedia
            </a>
            <p>Open-source Agent Skills for building on Base.</p>
          </div>
          <div className="footer-links">
            <div>
              <span>PROJECT</span>
              <ExternalLinkIcon href={repoUrl}>GitHub</ExternalLinkIcon>
              <a href="#installation">Installation</a>
            </div>
            <div>
              <span>ECOSYSTEM</span>
              <ExternalLinkIcon href={docsUrl}>Base Documentation</ExternalLinkIcon>
              <ExternalLinkIcon href="https://www.base.org">Base.org</ExternalLinkIcon>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Community-built. Open source.</p>
          <p>Basepedia is an independent community project and is not affiliated with or endorsed by Base.</p>
        </div>
      </footer>
    </>
  )
}
