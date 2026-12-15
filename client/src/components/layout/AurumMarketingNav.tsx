import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Plus } from 'lucide-react'
import './aurum-marketing-nav.css'

const items = [
  ['Services', '/#services'], ['How it works', '/#how'], ['Pricing', '/#pricing'],
  ['Sample deliverables', '/#deliverables'], ['About Aurum', '/about'],
  ['Contact', '/#contact'], ['Platform login', '/login'],
] as const

export default function AurumMarketingNav() {
  const { pathname, hash } = useLocation()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  useEffect(() => { setOpen(false) }, [pathname, hash])
  useEffect(() => {
    const change = () => setScrolled(window.scrollY > 60)
    change()
    window.addEventListener('scroll', change, { passive: true })
    return () => window.removeEventListener('scroll', change)
  }, [])
  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => panel.current?.querySelector<HTMLAnchorElement>('a')?.focus(), 100)
    function keys(e: KeyboardEvent) {
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false); toggle.current?.focus() }
      if (e.key === 'Tab') {
        const elements = [toggle.current, ...Array.from(panel.current?.querySelectorAll<HTMLElement>('a,button') ?? [])].filter((el): el is HTMLElement => !!el)
        const first = elements[0], last = elements[elements.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
      }
    }
    document.addEventListener('keydown', keys)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(timer)
      document.removeEventListener('keydown', keys)
    }
  }, [open])
  const active = (href: string) => pathname + hash === href
  return <>
    <div className="aurum-nav-spacer" aria-hidden="true" />
    <header className={`aurum-nav-header ${scrolled ? 'aurum-nav-scrolled' : ''} ${open ? 'aurum-nav-open' : ''}`}>
      <Link to="/" className="aurum-nav-brand" aria-label="Aurum Project Controls home" onClick={() => setOpen(false)}><img src="/logo-light.png" alt="" width={48} height={48}/><span><strong>AURUM</strong><small>Project Controls</small></span></Link>
      <span className="aurum-nav-location">ABERDEEN · UK<br/><b>ESTIMATING &amp; COMMERCIAL</b></span>
      <nav className="aurum-nav-desktop" aria-label="Primary">{items.slice(0, 4).map(([label, href]) => <Link to={href} key={href} aria-current={active(href) ? 'page' : undefined} onClick={() => setOpen(false)}><span>{label}</span><span aria-hidden="true">{label}</span></Link>)}</nav>
      <div className="aurum-nav-actions"><Link to="/request-quote" className="aurum-nav-cta" onClick={() => setOpen(false)}>Request quote <span><Plus size={18} aria-hidden="true"/></span></Link><button type="button" className={`aurum-nav-toggle ${open ? 'is-open' : ''}`} ref={toggle} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="aurum-navigation-panel" onClick={() => setOpen(v => !v)}><span/><span/></button></div>
    </header>
    <div ref={panel} id="aurum-navigation-panel" role="dialog" aria-modal={open || undefined} aria-label="Site navigation" aria-hidden={!open} className={`aurum-nav-panel ${open ? 'is-open' : ''}`}>
      <div className="aurum-nav-inner"><nav aria-label="Expanded navigation">{items.map(([label, href], i) => <Link to={href} key={href} tabIndex={open ? 0 : -1} aria-current={active(href) ? 'page' : undefined} style={{ transitionDelay: open ? `${80 + i * 60}ms` : '0ms' }} onClick={() => setOpen(false)}>{label}<Plus size={34} aria-hidden="true"/></Link>)}</nav>
      <div className="aurum-nav-aside"><p className="aurum-nav-kicker">Have a project in mind?</p><h2>Let's build<br/>with <i>confidence.</i></h2><a href="mailto:enquiries@aurumite.com" tabIndex={open ? 0 : -1}>enquiries@aurumite.com</a><a href="tel:+447873933154" tabIndex={open ? 0 : -1}>+44 7873 933154</a><Link to="/request-quote" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>Send your drawings</Link><p>Estimating · Quantity surveying<br/>Tender support · Commercial support</p></div></div>
      <span className="aurum-nav-word" aria-hidden="true">AURUM</span>
    </div>
  </>
}
