import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CheckCircle2, Clock3, FileCheck2, FileSpreadsheet, HardHat, Ruler, Calculator, ClipboardCheck, Briefcase, Layers3, ShieldCheck, Building2, UploadCloud, Pause, Play } from 'lucide-react'
import AurumMarketingNav from '../../components/layout/AurumMarketingNav'
import MarketingFooter from '../../components/layout/MarketingFooter'

const media = {
  hero: '/landing/aurum-hero-site.jpg',
  takeoff: '/landing/aurum-takeoff.jpg',
  estimate: '/landing/aurum-estimate.jpg',
  tender: '/landing/aurum-tender.jpg',
  commercial: '/landing/aurum-commercial.jpg',
  detail: '/landing/aurum-detail.jpg',
}

const services = [
  { icon: Ruler, number: '01', title: 'Quantity take-offs', text: 'Measured quantities from your drawings, clearly structured and ready for pricing.', image: media.takeoff, tag: 'MEASURE WITH CONFIDENCE' },
  { icon: Calculator, number: '02', title: 'Construction estimating', text: 'Practical estimates covering labour, materials, plant, subcontractors and preliminaries.', image: media.estimate, tag: 'PRICE WITH CLARITY' },
  { icon: ClipboardCheck, number: '03', title: 'Tender support', text: 'Tender pricing, Bills of Quantities, quotation comparisons and tender summaries.', image: media.tender, tag: 'SUBMIT WITH CONFIDENCE' },
  { icon: Briefcase, number: '04', title: 'Commercial support', text: 'Flexible support for valuations, variations, cost reporting and commercial administration.', image: media.commercial, tag: 'KEEP CONTROL' },
]
const audiences = ['Building contractors', 'Fit-out & refurbishment', 'Joinery contractors', 'Groundworks', 'Roofing & decorating', 'Specialist subcontractors']
const boqSamples = [
  { id: '1', title: 'Refurbishment Building BOQ', description: 'A priced refurbishment example with reference rates, trade bills and a reconciled cost summary.', pages: 6, preview: 'boq-sample' },
  { id: '2', title: '5 Unit 2 Bedroom Building BOQ', description: 'A complete project document with a named cover, detailed bills, cost summary and measurement basis.', pages: 33, preview: 'boq-client-completed' },
]
const process = [
  { number: '01', title: 'Send your drawings', text: 'Share drawings, specifications, scope and your tender deadline.' },
  { number: '02', title: 'Get a clear quotation', text: 'We review the scope and agree the fee, deliverables and programme.' },
  { number: '03', title: 'We get to work', text: 'Your package is measured, estimated and checked against the agreed scope.' },
  { number: '04', title: 'Receive your documents', text: 'Get clear digital deliverables ready for your team to review and use.' },
]


const pricing = [{ title: 'Quantity take-offs', amount: 150, description: 'Measured quantities from your drawings, organised for pricing and review.' }, { title: 'Tender estimate', amount: 450, description: 'A structured estimate with pricing assumptions and a clear cost summary.' }, { title: 'Full tender support', amount: 550, description: 'Tender preparation and commercial support around your agreed submission scope.' }, { title: 'Monthly commercial support', amount: 800, monthly: true, description: 'Ongoing valuations, variations and cost reporting within an agreed monthly scope.' }]

function SectionHeading({ kicker, title, detail }: { kicker: string; title: string; detail: string }) {
  return <header className="ae-heading" data-aurum-reveal><div><p className="ae-kicker">{kicker}</p><h2>{title}<span>.</span></h2></div><p>{detail}</p></header>
}

function QuoteLink({ children = 'Request a quote', light = false }: { children?: React.ReactNode; light?: boolean }) {
  return <Link to="/request-quote" className={`ae-pill ${light ? 'ae-pill-light' : ''}`}>{children}<span><ArrowUpRight size={21} aria-hidden="true"/></span></Link>
}

function SampleShowcase() {
  const [selected, setSelected] = useState(0)
  const buttons = useRef<Array<HTMLButtonElement | null>>([])
  const sample = boqSamples[selected]
  return <div className="ae-showcase" data-aurum-reveal>
    <div className="ae-sample-index"><p className="ae-mini">Choose a sample document</p><div role="tablist" aria-label="BOQ samples" className="ae-sample-tabs">
      {boqSamples.map((item, i) => <button key={item.id} ref={node => { buttons.current[i] = node }} type="button" id={`ae-tab-${i}`} role="tab" aria-selected={selected === i} aria-controls="ae-sample-panel" tabIndex={selected === i ? 0 : -1} onClick={() => setSelected(i)} onKeyDown={e => {
        let next = i
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i + boqSamples.length - 1) % boqSamples.length
        else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % boqSamples.length
        else if (e.key === 'Home') next = 0
        else if (e.key === 'End') next = boqSamples.length - 1
        else return
        e.preventDefault(); setSelected(next); buttons.current[next]?.focus()
      }}><span>{item.title}</span><small>Sample {item.id} / {item.pages} pages</small></button>)}
    </div><div className="ae-sample-links">{boqSamples.map(item => <Link key={item.id} to={`/boq-samples/${item.id}`}>Read sample {item.id} <ArrowUpRight size={15}/></Link>)}</div></div>
    <div className="ae-sample-panel aurum-stack-item" id="ae-sample-panel" role="tabpanel" aria-labelledby={`ae-tab-${selected}`} tabIndex={0}>
      <div key={sample.id} className="ae-sample-swap"><div className="ae-sample-bar"><span>Sample {sample.id} / {sample.pages} pages</span><Link to={`/boq-samples/${sample.id}`}>View full document <ArrowUpRight size={16}/></Link></div>
        <Link to={`/boq-samples/${sample.id}`} aria-label={`View sample ${sample.id}: ${sample.title}`} className="ae-sample-preview"><img src={`/samples/previews/${sample.preview}/page-1.webp`} alt={`First page of the ${sample.title.toLowerCase()} sample`} loading="lazy" width={1684} height={1190}/><span>Explore the sample <ArrowUpRight size={18}/></span></Link>
        <div className="ae-sample-description"><div><h3>{sample.title}</h3><p>{sample.description}</p></div><Link to={`/boq-samples/${sample.id}`} className="ae-pill" aria-label={`Read sample ${sample.id}`}>View sample <span><ArrowUpRight size={20}/></span></Link></div></div>
    </div>
  </div>
}

export default function LandingPage() {
  const root = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(preference.matches)
    preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    const el = video.current
    if (!el) return
    if (paused || reduced) el.pause()
    else void el.play().catch(() => {})
  }, [paused, reduced])
  useEffect(() => {
    const section = root.current?.querySelector<HTMLElement>('.ae-timeline')
    if (!section) return
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    const draw = () => {
      frame = 0
      const bounds = section.getBoundingClientRect()
      const progress = preference.matches ? 1 : Math.max(0, Math.min(1, (window.innerHeight * .86 - bounds.top) / Math.max(1, bounds.height + window.innerHeight * .18)))
      section.style.setProperty('--ae-process-progress', String(progress))
      section.querySelectorAll('li').forEach((step, i) => step.setAttribute('data-active', String(progress * 4 >= i + .25)))
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    preference.addEventListener('change', queue)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); preference.removeEventListener('change', queue) }
  }, [])
  useEffect(() => {
    if (!root.current || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('ae-in-view'); observer.unobserve(entry.target) }
    }, { threshold: .08 })
    for (const el of Array.from(root.current.querySelectorAll('[data-aurum-reveal]'))) observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return <div className="aurum-editorial ae-site">
    <AurumMarketingNav />
    <main ref={root}>
      <section className="ae-hero" aria-labelledby="ae-hero-title">
        <div className="ae-hero-media" style={{ backgroundImage: `url('${media.hero}')` }} aria-hidden="true">
          {!reduced && <video ref={video} className="landing-video" autoPlay muted loop playsInline preload="metadata" poster={media.hero}><source src="/landing/aurum-site-video.mp4" type="video/mp4"/></video>}
        </div>
        <div className="ae-container ae-hero-inner">
          <div className="ae-hero-copy">
            <h1 id="ae-hero-title"><span className="ae-hero-line"><span>More time <em>building.</em></span></span><span className="ae-hero-line"><span>Less time measuring<span className="ae-gold-period">.</span></span></span></h1>
            <p className="ae-hero-description">Outsourced estimating and quantity surveying for contractors who need reliable numbers, clear documents and extra capacity when tenders come in.</p>
            <div className="ae-actions"><QuoteLink light>Send your drawings</QuoteLink><Link to="/#services" className="ae-pill ae-pill-ghost">Explore our services<span><ArrowDown size={21}/></span></Link></div>
            <div className="ae-hero-benefits">{['Fixed-fee quotations','Flexible extra capacity','Commercial support across projects'].map(item => <span key={item}><CheckCircle2 size={16}/>{item}</span>)}</div>
          </div>
          <aside className="ae-tender-card aurum-tilt" aria-label="Example tender package">
            <div className="ae-tender-top"><div><p className="ae-mini">A clearer way to tender</p><h2>Your tender package</h2></div><FileCheck2 size={27}/></div>
            {[{name:'Architectural drawings',meta:'PDF · Drawings & revisions'},{name:'Specification & scope',meta:'Project information'},{name:'Tender BoQ',meta:'Excel · Quantities & pricing'}].map(file => <div className="ae-tender-file" key={file.name}><FileSpreadsheet size={19}/><div><strong>{file.name}</strong><small>{file.meta}</small></div><Check size={17}/></div>)}
            <div className="ae-tender-success"><ShieldCheck size={23}/><div><strong>Scope agreed before work starts</strong><small>Deliverables · Programme · Fixed fee</small></div><ArrowUpRight size={18}/></div>
            <p className="ae-tender-note"><Clock3 size={15}/> When workload peaks — add capacity without another full-time hire.</p>
          </aside>
          <div className="ae-hero-bottom"><div>{services.map(item => <span key={item.title}>{item.title}</span>)}</div><Link to="/#services" className="ae-scroll">Scroll to explore <ArrowDown size={16}/></Link>{!reduced && <button type="button" aria-label={paused ? 'Play hero video' : 'Pause hero video'} aria-pressed={paused} onClick={() => setPaused(p => !p)}>{paused ? <Play size={15}/> : <Pause size={15}/>} {paused ? 'Play' : 'Pause'} motion</button>}</div>
        </div>
      </section>

      <section id="services" className="ae-section ae-dark ae-services">
        <div className="ae-container">
          <SectionHeading kicker="What we do" title="Commercial support that moves work forward" detail="Get the support you need for the tender in front of you—without adding a permanent role to your payroll."/>
          <ol className="ae-service-list">{services.map(({ icon: Icon, number, title, text, image, tag }) => <li key={title} data-aurum-reveal><Link to="/request-quote" className="ae-service-row aurum-organic-shimmer" aria-label={`Discuss your project: ${title}`}><span className="ae-service-number">{number}</span><div className="ae-service-name"><Icon size={23} aria-hidden="true"/><h3>{title}</h3><span>{tag}</span></div><p>{text}</p><div className="ae-service-image"><img src={image} alt={title} loading="lazy" decoding="async"/></div><span className="ae-service-arrow"><ArrowUpRight size={24}/></span></Link></li>)}</ol>
        </div>
      </section>

      <section id="deliverables" className="ae-section ae-paper ae-rounded">
        <div className="ae-container">
          <SectionHeading kicker="Sample deliverables" title="See what your team receives" detail="Explore our sample documents to see how quantities, pricing and project information are presented. Your deliverables are agreed around your project."/>
          <div className="ae-deliverable-tags">{['Excel quantity take-off','Marked-up drawings','Tender estimate','Bill of Quantities','Assumptions & exclusions','Commercial reports'].map(item => <span key={item}><Check size={15}/>{item}</span>)}</div>
          <SampleShowcase />
          <p className="ae-disclaimer">Samples are for illustration only. Final scope and documents depend on the agreed service.</p>
        </div>
      </section>

      <section id="how" className="ae-section ae-dark ae-rounded ae-process">
        <div className="ae-container">
          <SectionHeading kicker="How it works" title="Simple from first drawing to final deliverable" detail="Clear steps. Agreed expectations. No surprises about what is included."/>
          <ol className="ae-timeline">{process.map(item => <li key={item.number} data-aurum-reveal><span className="ae-step-dot"/><span className="ae-mini">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
          <div className="ae-process-cta"><UploadCloud size={26}/><div><h3>Have a tender deadline coming up?</h3><p>Send the information you have. We’ll review the scope and come back with next steps.</p></div><QuoteLink light>Start a quote request</QuoteLink></div>
        </div>
      </section>

      <section id="pricing" className="ae-section ae-paper ae-rounded">
        <div className="ae-container">
          <SectionHeading kicker="Straightforward pricing" title="Fixed-fee work. Agreed before we start" detail="Every project is different. We review your drawings, scope and deadline, then agree the deliverables, programme and professional fee before work starts."/>
          <div className="ae-price-grid">{pricing.map((price,i) => <article className="ae-price aurum-stack-item" key={price.title} data-aurum-reveal><span className="ae-mini">0{i+1} / Service</span><h3>{price.title}</h3><div><small>From</small><p className="ae-price-number">£{price.amount}{price.monthly && <span>/month</span>}</p></div><p>{price.description}</p><Link to="/request-quote" className="ae-text-link aurum-learn-more">Discuss this service <ArrowUpRight size={19}/></Link></article>)}</div>
          <div className="ae-pricing-foot"><p className="ae-disclaimer">Starting fees are indicative. Your final quotation confirms the scope, deliverables, programme and any applicable VAT.</p><QuoteLink>Request a quotation</QuoteLink></div>
        </div>
      </section>

      <section className="ae-section ae-soft ae-rounded ae-audience">
        <div className="ae-container ae-audience-layout">
          <div data-aurum-reveal><p className="ae-kicker">Who we support</p><h2>Built for contractors of different sizes<span>.</span></h2><p className="ae-lead">Whether you need help with one tender or recurring commercial work, the scope can be shaped around your project.</p><ul>{audiences.map(item => <li key={item}><HardHat size={18}/>{item}</li>)}</ul><Link to="/about" className="ae-text-link">About Aurum <ArrowUpRight size={19}/></Link></div>
          <div className="ae-audience-media" data-aurum-reveal><img src={media.hero} alt="Building construction project" loading="lazy"/><div><Building2 size={24}/><p>Your next tender.<br/>A little more capacity.</p></div></div>
        </div>
      </section>

      <section id="contact" className="ae-section ae-contact ae-rounded">
        <div className="ae-container ae-contact-layout">
          <div data-aurum-reveal><p className="ae-kicker">Let’s talk about your next tender</p><h2>Have drawings ready?<br/>Let’s get started<span>.</span></h2><p className="ae-lead">Send us your drawings and project scope. We’ll review the information and respond with the next steps for an agreed quotation.</p><div className="ae-actions"><QuoteLink light>Send your drawings</QuoteLink><Link to="/request-quote" className="ae-pill ae-pill-ghost">Request a quote<span><ArrowUpRight size={20}/></span></Link></div></div>
          <div className="ae-contact-image" data-aurum-reveal><img src={media.detail} alt="Construction project detail" loading="lazy"/><div><p className="ae-mini">Discuss your project</p><a href="mailto:enquiries@aurumite.com">enquiries@aurumite.com</a><a href="tel:+447873933154">+44 7873 933154</a></div></div>
        </div>
      </section>

      <section className="ae-platform"><div className="ae-container"><Layers3 size={30}/><div><h2>Digital Tools / Aurum Platform</h2><p>Project-control software is available separately from our core estimating service.</p></div><Link to="/login" className="ae-pill">Platform login<span><ArrowUpRight size={20}/></span></Link></div></section>
    </main>
    <MarketingFooter />
  </div>
}
