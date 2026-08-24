import { useState } from 'react'
import {
  Accessibility,
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Boxes,
  Braces,
  Check,
  CircleDot,
  Code2,
  ExternalLink,
  GitFork,
  Hand,
  LockKeyhole,
  Menu,
  Mic,
  Play,
  RefreshCcw,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
  Zap,
} from 'lucide-react'
import './App.css'
import { BrandMark } from './components/BrandMark'
import { InterfaceDemo } from './components/InterfaceDemo'

const base = import.meta.env.BASE_URL

const architecture = [
  { number: '01', title: 'Discover', detail: 'Read typed capabilities from MCP or OpenAPI. No authored screen required.', icon: Braces },
  { number: '02', title: 'Plan', detail: 'Compile intent into a task graph with dependencies, permissions, and risk.', icon: Workflow },
  { number: '03', title: 'Adapt', detail: 'Apply a private interaction contract describing needs, not diagnoses.', icon: Accessibility },
  { number: '04', title: 'Verify', detail: 'Prove every required action is reachable before exposing the interface.', icon: ShieldCheck },
  { number: '05', title: 'Execute', detail: 'Run the same capability and return a signed, policy-matched receipt.', icon: BadgeCheck },
]

const guarantees = [
  ['100%', 'required actions reachable'],
  ['0', 'dead-end states'],
  ['3 / 3', 'risky actions protected'],
  ['1', 'shared outcome contract'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <a className="brand-link" href="#top" aria-label="FORMLESS home" onClick={closeMenu}><BrandMark compact /></a>
        <nav id="mobile-navigation" className={menuOpen ? 'site-nav site-nav--open' : 'site-nav'} aria-label="Main navigation">
          <a href="#why" onClick={closeMenu}>Why</a>
          <a href="#proof" onClick={closeMenu}>Live proof</a>
          <a href="#architecture" onClick={closeMenu}>Architecture</a>
          <a href="#film" onClick={closeMenu}>Film</a>
          <a className="nav-source" href="https://github.com/leocoolmitra/formless-site" target="_blank" rel="noreferrer"><GitFork aria-hidden="true" size={18} /> Site source</a>
        </nav>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <img className="hero-image" src={`${base}media/hero.webp`} alt="A wheelchair user interacting with a calm, adaptive digital interface" />
          <div className="hero-scrim" />
          <div className="hero-content">
            <div className="eyebrow eyebrow--light"><span /> Ability Hack · Global Hackathon 2026</div>
            <h1 id="hero-title">FORMLESS</h1>
            <p className="hero-statement">Software that adapts to every ability.</p>
            <p className="hero-copy">A verified interface compiler that turns software capabilities into the interaction each person needs.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#proof">Try the live proof <ArrowDown aria-hidden="true" size={20} /></a>
              <a className="button button--ghost" href="#film"><Play aria-hidden="true" fill="currentColor" size={18} /> Watch the film</a>
            </div>
          </div>
          <div className="hero-proof" aria-label="Prototype proof points">
            <span><strong>0</strong> handwritten screens</span>
            <span><strong>100%</strong> task reachability</span>
            <span><strong>1</strong> verified outcome</span>
          </div>
        </section>

        <section className="manifesto" id="why" aria-labelledby="manifesto-title">
          <div className="section-index">01 / The premise</div>
          <div className="manifesto-grid">
            <h2 id="manifesto-title">The capability is the software.<br /><span>The interface belongs to the person.</span></h2>
            <div className="manifesto-copy">
              <p>Software still ships one fixed interface and asks every person to adapt. Accessibility is usually added later, app by app, after the interaction model is already decided.</p>
              <p>FORMLESS separates what software can do from how a human must operate it. One executable capability can become voice, switch, touch, or keyboard without changing its permissions or result.</p>
            </div>
          </div>
        </section>

        <section className="barrier-section" aria-labelledby="barrier-title">
          <img src={`${base}media/barrier.webp`} alt="A person facing a wall of rigid software interfaces" />
          <div className="barrier-scrim" />
          <div className="barrier-content">
            <div className="eyebrow eyebrow--light"><span /> The fixed-screen problem</div>
            <h2 id="barrier-title">Accessibility cannot remain an afterthought.</h2>
            <p>Same human. Separate setup in every application. Friction multiplied across every workflow.</p>
          </div>
          <div className="barrier-list" aria-label="Repeated application setup">
            {['Mail', 'CRM', 'Inventory', 'Approvals'].map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, '0')}</b>{item}</span>)}
          </div>
        </section>

        <section className="proof-section" id="proof" aria-labelledby="proof-title">
          <div className="proof-heading">
            <div><div className="section-index">02 / Live proof</div><h2 id="proof-title">Change the interface.<br />Keep the state.</h2></div>
            <p>Complete one customer workflow through four interaction modes. Switch modes at any point: progress, consent, and backend outcome remain identical.</p>
          </div>
          <InterfaceDemo />
        </section>

        <section className="architecture-section" id="architecture" aria-labelledby="architecture-title">
          <div className="architecture-heading">
            <div className="section-index section-index--dark">03 / The runtime</div>
            <h2 id="architecture-title">From unfamiliar capability<br />to verified human interface.</h2>
            <p>The model can propose. The runtime decides what is valid, reachable, permitted, and safe to execute.</p>
          </div>
          <ol className="architecture-flow">
            {architecture.map(({ number, title, detail, icon: Icon }) => (
              <li key={number}><div className="architecture-number">{number}</div><Icon aria-hidden="true" size={29} strokeWidth={1.7} /><h3>{title}</h3><p>{detail}</p></li>
            ))}
          </ol>
          <div className="contract-line"><code>MCP / OpenAPI</code><ArrowRight aria-hidden="true" /><code>Task graph</code><ArrowRight aria-hidden="true" /><code>UI state machine</code><ArrowRight aria-hidden="true" /><code>Signed receipt</code></div>
        </section>

        <section className="verification-section" aria-labelledby="verification-title">
          <div className="verification-copy">
            <div className="section-index">04 / Formal guarantees</div>
            <h2 id="verification-title">Generate is not enough.<br /><span>Prove it.</span></h2>
            <p>Before rendering, the verifier walks the complete UI state machine. Required goals must be reachable, forbidden actions unavailable, and consequential actions approval-bound.</p>
            <ul className="verification-checks">
              <li><Check aria-hidden="true" /> Every task step can be completed</li>
              <li><Check aria-hidden="true" /> Every mode resolves to the same outcome</li>
              <li><Check aria-hidden="true" /> Consent gates survive interface changes</li>
              <li><Check aria-hidden="true" /> Execution produces an auditable receipt</li>
            </ul>
          </div>
          <div className="verification-metrics">
            {guarantees.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </section>

        <section className="handoff-section" aria-labelledby="handoff-title">
          <img src={`${base}media/handoff.webp`} alt="The same person moving from switch input to voice input" />
          <div className="handoff-overlay" />
          <div className="handoff-title" id="handoff-title">
            <span><Hand aria-hidden="true" /> Switch</span>
            <div className="state-line"><CircleDot aria-hidden="true" /> State preserved</div>
            <span><Mic aria-hidden="true" /> Voice</span>
          </div>
          <div className="handoff-proof"><span>No restart</span><span>No lost context</span><span>No lost work</span></div>
        </section>

        <section className="film-section" id="film" aria-labelledby="film-title">
          <div className="film-heading">
            <div><div className="section-index">05 / The film</div><h2 id="film-title">Two minutes.<br />One new software contract.</h2></div>
            <p>Original Azure MAI imagery, neural narration, an arranged score, and the complete FORMLESS product thesis.</p>
          </div>
          <div className="film-frame">
            <video controls playsInline preload="metadata" poster={`${base}media/hero.webp`} aria-label="FORMLESS two-minute project film">
              <source src={`${base}media/formless-film-720p.mp4`} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>
        </section>

        <section className="principles-section" aria-labelledby="principles-title">
          <img src={`${base}media/every-person.webp`} alt="Four people using switch, voice, keyboard, and touch interactions" />
          <div className="principles-scrim" />
          <div className="principles-content">
            <div className="section-index section-index--dark">06 / Design principles</div>
            <h2 id="principles-title">Built around ability,<br />not diagnosis.</h2>
            <div className="principles-list">
              <p><LockKeyhole aria-hidden="true" /><span><b>User-owned</b>Interaction needs remain private and portable.</span></p>
              <p><RefreshCcw aria-hidden="true" /><span><b>State-preserving</b>Change modality without restarting work.</span></p>
              <p><ShieldCheck aria-hidden="true" /><span><b>Consent-bound</b>Risky actions always require explicit approval.</span></p>
              <p><Boxes aria-hidden="true" /><span><b>Capability-first</b>No fixed screen is the source of truth.</span></p>
            </div>
          </div>
        </section>

        <section className="status-section" aria-labelledby="status-title">
          <div><div className="section-index">07 / Build status</div><h2 id="status-title">A breakthrough claim<br />must be testable.</h2></div>
          <div className="status-body">
            <p>The current repository contains the project film, deterministic visual pipeline, interactive web proof, media generators, and deployment automation. The next milestone is the runtime itself: ingest an unseen capability live, compile the interface, verify reachability, and execute the real action.</p>
            <div className="status-track" aria-label="Project progress">
              <span className="status-done"><Check aria-hidden="true" /> Thesis</span><span className="status-done"><Check aria-hidden="true" /> Film</span><span className="status-done"><Check aria-hidden="true" /> Web proof</span><span className="status-next"><Zap aria-hidden="true" /> Runtime</span>
            </div>
            <div className="stack-line"><span><Sparkles aria-hidden="true" /> Microsoft Foundry</span><span><Code2 aria-hidden="true" /> React + TypeScript</span><span><Braces aria-hidden="true" /> MCP + OpenAPI</span></div>
          </div>
        </section>

        <section className="closing-section" aria-labelledby="closing-title">
          <BrandMark inverse />
          <h2 id="closing-title">One capability.<br /><span>Any interface.</span><br />Every person.</h2>
          <div className="closing-actions">
            <a className="button button--cyan" href="https://github.com/leocoolmitra/formless-site" target="_blank" rel="noreferrer"><GitFork aria-hidden="true" /> Explore the website source <ExternalLink aria-hidden="true" size={17} /></a>
            <a className="button button--outline-light" href="#top">Back to top <ArrowRight aria-hidden="true" /></a>
          </div>
        </section>
      </main>

      <footer className="site-footer"><span>FORMLESS · Ability Hack · 2026</span><span>Designed and built by Kunal Mitra</span><span>Visual plates generated with MAI-Image-2.5-Pro</span></footer>
    </div>
  )
}

export default App