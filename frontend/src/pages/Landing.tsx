import { ArrowRightIcon, CheckCircleIcon, PlayCircleIcon } from '@phosphor-icons/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Glyph, Logo } from '../components/Glyph'

function FlowDiagram() {
  const [selected, setSelected] = useState<'late' | 'cash' | 'stock' | 'order'>('cash')

  const details = {
    late: { label: 'customer payment', title: 'Kaveri Textiles pays 7 days late', copy: 'The engine draws from this customer’s payment history instead of a generic guess.', tone: 'out' },
    cash: { label: 'shared cash pool', title: 'Cash buffer crosses the line', copy: 'A supplier payment is due before the delayed receipt arrives. This is the first pressure point.', tone: 'warn' },
    stock: { label: 'raw material', title: 'Cotton stock is still available', copy: 'The order is not blocked by material. Ripple keeps the two constraints separate.', tone: 'in' },
    order: { label: 'customer order', title: 'Delivery moves by 2 days', copy: 'The consequence is visible before the team commits to a date they cannot keep.', tone: 'out' },
  } as const
  const active = details[selected]

  return (
    <div className="landing-flow" aria-label="Interactive flow showing how a late payment affects cash, stock, and a customer order">
      <div className="landing-flow-grid" aria-hidden="true" />
      <div className="landing-flow-topline"><span>LIVE SIMULATION</span><span className="landing-flow-live"><i /> day 19 / 45</span></div>
      <svg className="landing-flow-svg" viewBox="0 0 700 430" role="img" aria-label="Late payment flows into a cash shortfall and delayed delivery">
        <defs>
          <linearGradient id="landing-flow-path" x1="0" x2="1"><stop offset="0" stopColor="var(--out)" /><stop offset=".5" stopColor="var(--haldi)" /><stop offset="1" stopColor="var(--in)" /></linearGradient>
          <filter id="landing-flow-glow"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <path className="landing-flow-axis" d="M35 210H665" />
        <path className="landing-flow-route landing-flow-route-main" d="M145 145C220 145 205 215 285 215S360 285 430 285s60-70 125-70" />
        <path className="landing-flow-route landing-flow-route-stock" d="M145 340C255 340 245 215 315 215" />
        <path className="landing-flow-route landing-flow-route-dash" d="M430 285C510 285 515 340 610 340" />
        <circle className="landing-flow-packet landing-flow-packet-one" r="6" fill="var(--out)" filter="url(#landing-flow-glow)"><animateMotion dur="5s" repeatCount="indefinite" path="M145 145C220 145 205 215 285 215S360 285 430 285s60-70 125-70" /></circle>
        <circle className="landing-flow-packet landing-flow-packet-two" r="5" fill="var(--haldi)" filter="url(#landing-flow-glow)"><animateMotion dur="5s" begin="1.8s" repeatCount="indefinite" path="M145 145C220 145 205 215 285 215S360 285 430 285s60-70 125-70" /></circle>
        <circle className="landing-flow-packet" r="5" fill="var(--in)" filter="url(#landing-flow-glow)"><animateMotion dur="4.5s" repeatCount="indefinite" path="M145 340C255 340 245 215 315 215" /></circle>
        {([
          ['late', 108, 92, 'CUSTOMER', 'Kaveri Textiles', '₹42,000', 'CLOCK'],
          ['cash', 285, 165, 'CASH POOL', 'Buffer crossed', '− ₹68,500', 'WAIT'],
          ['stock', 108, 290, 'RAW MATERIAL', 'Cotton · 18 days', 'stable', 'INVENTORY_ARRIVAL'],
          ['order', 530, 180, 'SALES ORDER', 'Delivery held', '2 days', 'DELIVERY'],
        ] as const).map(([key, x, y, kicker, title, value, glyph], index) => (
          <g key={key} style={{ animationDelay: `${850 + index * 150}ms` }} className={`landing-flow-svg-node ${selected === key ? 'is-selected' : ''} ${key === 'cash' ? 'is-central' : ''}`} onClick={() => setSelected(key)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') setSelected(key) }} tabIndex={0} role="button" aria-label={`Inspect ${title}`}>
            <rect x={x} y={y} width="148" height="84" rx="2" />
            <text x={x + 14} y={y + 18} className="landing-flow-svg-kicker">{kicker}</text>
            <text x={x + 14} y={y + 42} className="landing-flow-svg-title">{title}</text>
            <text x={x + 14} y={y + 65} className={`landing-flow-svg-value value-${key}`}><tspan>{value}</tspan></text>
            <foreignObject x={x + 116} y={y + 12} width="20" height="20"><div className="landing-flow-svg-glyph"><Glyph name={glyph} size={16} /></div></foreignObject>
          </g>
        ))}
        <text x="34" y="403" className="landing-flow-svg-axis-label">DAY 12</text><text x="300" y="403" className="landing-flow-svg-axis-label">DAY 19</text><text x="610" y="403" className="landing-flow-svg-axis-label">DAY 21</text>
      </svg>
      <div key={selected} className={`landing-flow-detail-card tone-${active.tone}`}>
        <span className="landing-flow-kicker">{active.label}</span>
        <strong>{active.title}</strong>
        <p>{active.copy}</p>
      </div>
      <div className="landing-flow-legend">
        <button className={selected === 'late' ? 'is-active' : ''} onClick={() => setSelected('late')}><i className="legend-out" /> payment</button>
        <button className={selected === 'cash' ? 'is-active' : ''} onClick={() => setSelected('cash')}><i className="legend-warn" /> cash</button>
        <button className={selected === 'stock' ? 'is-active' : ''} onClick={() => setSelected('stock')}><i className="legend-in" /> stock</button>
        <button className={selected === 'order' ? 'is-active' : ''} onClick={() => setSelected('order')}><i className="legend-out" /> order</button>
      </div>
    </div>
  )
}

function EngineDiagram() {
  return (
    <div className="landing-engine-diagram" aria-label="Ripple engine decision loop">
      <div className="landing-engine-header"><span>simulation.contract.v1</span><span className="landing-engine-version">deterministic · explainable</span></div>
      <div className="landing-engine-track">
        <div className="landing-engine-step landing-engine-step-start">
          <span className="landing-engine-step-icon"><Glyph name="SEAL" size={20} /></span>
          <span className="landing-flow-kicker">INPUT</span>
          <strong>Read today</strong>
          <small>cash · stock · due dates</small>
        </div>
        <div className="landing-engine-connector"><span>next day</span><i /></div>
        <div className="landing-engine-step landing-engine-step-check">
          <span className="landing-engine-step-icon"><Glyph name="CLOCK" size={20} /></span>
          <span className="landing-flow-kicker">CHECK</span>
          <strong>Run events</strong>
          <small>receipts · bills · orders</small>
        </div>
        <div className="landing-engine-connector"><span>decision log</span><i /></div>
        <div className="landing-engine-step landing-engine-step-result">
          <span className="landing-engine-step-icon"><Glyph name="WAIT" size={20} /></span>
          <span className="landing-flow-kicker">RESULT</span>
          <strong>Explain the hold</strong>
          <small>cash or material?</small>
        </div>
      </div>
      <div className="landing-engine-loop"><span>advance one day</span><i /></div>
      <div className="landing-engine-output">
        <span className="landing-engine-output-dot" />
        <span><strong>Day 19</strong> · supplier payment waits for the delayed customer receipt</span>
        <span className="landing-engine-output-tag">first pressure point</span>
      </div>
    </div>
  )
}

function useReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { node.classList.add('is-visible'); observer.disconnect() }
    }, { threshold: 0.15 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return ref
}

function useScrollScene() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = ref.current
    if (!node || typeof window === 'undefined') return
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      node.style.setProperty('--landing-scroll', progress.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
  return ref
}

export function Landing() {
  const sceneRef = useScrollScene()
  const proofRef = useReveal()
  const insideRef = useReveal()
  const bottomRef = useReveal()
  return (
    <div ref={sceneRef} className="landing-page">
      <div className="landing-scroll-progress" aria-hidden="true"><span /></div>
      <header className="landing-nav">
        <Link to="/" className="landing-brand" aria-label="Ripple home"><Logo /></Link>
        <nav className="landing-nav-links" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#inside-ripple">Inside Ripple</a>
          <Link to="/privacy">Privacy</Link>
        </nav>
        <div className="landing-nav-actions">
          <Link className="landing-sign-in" to="/login">Sign in</Link>
          <Link className="landing-nav-cta" to="/login">See Ripple <ArrowRightIcon size={16} weight="bold" /></Link>
        </div>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-hero-copy">
            <h1>See the cash gap<br /><em>before it reaches</em><br />the next order.</h1>
            <p className="landing-hero-lede">Ripple turns your khata into a day-by-day view of cash, stock, and orders — so one late payment does not become a week of surprises.</p>
            <div className="landing-hero-actions">
              <Link className="landing-primary-cta" to="/login">Take me to Ripple <ArrowRightIcon size={18} weight="bold" /></Link>
              <a className="landing-text-cta" href="#how-it-works"><PlayCircleIcon size={19} /> See how it works</a>
            </div>
            <p className="landing-hero-note"><CheckCircleIcon size={15} weight="fill" /> Private demo available. No card, no setup call.</p>
          </div>
          <FlowDiagram />
        </section>

        <section className="landing-explainer" aria-labelledby="landing-explainer-title">
          <div className="landing-section-intro">
            <p className="landing-eyebrow"><span className="landing-eyebrow-mark" /> What Ripple actually does</p>
            <h2 id="landing-explainer-title">From your books to a decision you can act on.</h2>
          </div>
          <div className="landing-explainer-steps">
            <article className="landing-explainer-step">
              <span className="landing-step-number">01</span>
              <div><h3>Read the books you already keep</h3><p>Parties, invoices, orders, stock, and payments become one structured picture of the business.</p><span className="landing-step-source">source · your records</span></div>
            </article>
            <article className="landing-explainer-step">
              <span className="landing-step-number">02</span>
              <div><h3>Play the next 45 days forward</h3><p>A deterministic daily engine checks cash and material constraints in the same order every time.</p><span className="landing-step-source">engine · repeatable forecast</span></div>
            </article>
            <article className="landing-explainer-step">
              <span className="landing-step-number">03</span>
              <div><h3>Show the first thing to change</h3><p>Try fixes against an edited copy of the business, then turn the chosen action into a message.</p><span className="landing-step-source">output · reason, fix, message</span></div>
            </article>
          </div>
        </section>

        <section className="landing-engine-section" aria-labelledby="landing-engine-title">
          <div className="landing-engine-copy">
            <p className="landing-eyebrow"><span className="landing-eyebrow-mark" /> The engine under the view</p>
            <h2 id="landing-engine-title">Not a black-box forecast. A replayable business day.</h2>
            <p>Ripple advances the business one day at a time. It checks the same cash and material rules every run, then keeps the decision log so you can see what happened and why.</p>
            <div className="landing-engine-notes">
              <span><Glyph name="CHECK" size={16} /> Same inputs, same result</span>
              <span><Glyph name="CHECK" size={16} /> Every hold has a reason</span>
            </div>
          </div>
          <EngineDiagram />
        </section>

        <section ref={proofRef} className="landing-proof landing-reveal" id="how-it-works">
          <div className="landing-section-intro">
            <p className="landing-eyebrow"><span className="landing-eyebrow-mark" /> A clearer morning view</p>
            <h2>Three things to know before you say yes.</h2>
          </div>
          <div className="landing-proof-list">
            <article className="landing-proof-item landing-scroll-item">
              <div className="landing-proof-icon"><Glyph name="CLOCK" size={20} /></div>
              <div><h3>When cash runs short</h3><p>See the exact day a payment delay meets a supplier bill or an order already in motion.</p></div>
            </article>
            <article className="landing-proof-item landing-scroll-item">
              <div className="landing-proof-icon"><Glyph name="SUPPLIER" size={20} /></div>
              <div><h3>Who is connected</h3><p>Follow the supplier, customer, material, and money links behind every blocked delivery.</p></div>
            </article>
            <article className="landing-proof-item landing-scroll-item">
              <div className="landing-proof-icon"><Glyph name="CHECK" size={20} /></div>
              <div><h3>What closes the gap</h3><p>Try a fix against the same engine, then send the next message from your own books.</p></div>
            </article>
          </div>
        </section>

        <section ref={insideRef} className="landing-inside landing-reveal" id="inside-ripple">
          <div className="landing-inside-copy">
            <p className="landing-eyebrow"><span className="landing-eyebrow-mark" /> Not another dashboard</p>
            <h2>A business has one pool of cash. Ripple shows the whole loop.</h2>
            <p>Keep the familiar khata. Add a view that plays it forward. Ripple uses your records and each customer&apos;s payment history to make the next few weeks easier to read.</p>
            <Link className="landing-inline-cta" to="/login">Explore the private demo <ArrowRightIcon size={17} weight="bold" /></Link>
          </div>
          <div className="landing-ledger" aria-label="Example of Ripple's day-by-day engine view">
            <div className="landing-ledger-head"><span>engine / day 19</span><span className="landing-ledger-status"><span /> running</span></div>
            <div className="landing-ledger-row landing-scroll-item"><span className="landing-ledger-time">08:10</span><span className="landing-ledger-event"><Glyph name="CASH_RECEIPT" size={16} /> Customer payment</span><span className="landing-ledger-amount landing-ledger-in">+ ₹42,000</span></div>
            <div className="landing-ledger-row landing-ledger-warning landing-scroll-item"><span className="landing-ledger-time">11:30</span><span className="landing-ledger-event"><Glyph name="SUPPLIER_PAYMENT" size={16} /> Supplier due</span><span className="landing-ledger-amount landing-ledger-out">− ₹68,500</span></div>
            <div className="landing-ledger-row landing-scroll-item"><span className="landing-ledger-time">14:05</span><span className="landing-ledger-event"><Glyph name="WAIT" size={16} /> Order held</span><span className="landing-ledger-amount">2 days</span></div>
            <div className="landing-ledger-footer"><span>cash after events</span><strong>₹1,24,300</strong></div>
          </div>
        </section>

        <section className="landing-facts" aria-label="Ripple product details">
          <div className="landing-fact"><strong>Cash + stock</strong><span>one shared operating picture</span></div>
          <div className="landing-fact"><strong>History-aware risk</strong><span>payment delays from real behaviour</span></div>
          <div className="landing-fact"><strong>Explainable output</strong><span>the engine shows why it decided</span></div>
          <div className="landing-fact"><strong>Private demo</strong><span>your copy is deleted after 24 hours</span></div>
        </section>

        <section ref={bottomRef} className="landing-bottom-cta landing-reveal">
          <p className="landing-eyebrow"><span className="landing-eyebrow-mark" /> Make the next move with context</p>
          <h2>Start with the books<br />you already keep.</h2>
          <Link className="landing-primary-cta" to="/login">Take me to Ripple <ArrowRightIcon size={18} weight="bold" /></Link>
        </section>
      </main>

      <footer className="landing-footer">
        <Logo />
        <span className="landing-footer-note">A clearer view of the supplier–business–customer loop.</span>
        <nav aria-label="Footer navigation"><Link to="/privacy">Privacy</Link><Link to="/terms">Terms</Link><Link to="/login">Sign in</Link></nav>
      </footer>
    </div>
  )
}
