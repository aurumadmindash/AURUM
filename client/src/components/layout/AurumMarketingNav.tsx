import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import { ArrowUp, Plus } from 'lucide-react'
import useAurumSmoothScroll from '../../hooks/useAurumSmoothScroll'
import type Lenis from 'lenis'
import './aurum-marketing-nav.css'

const items = [
  { label: 'Services', href: '/#services', desktop: 'Services' },
  { label: 'How it works', href: '/#how', desktop: 'Process' },
  { label: 'Pricing', href: '/#pricing', desktop: 'Pricing' },
  { label: 'Sample deliverables', href: '/#deliverables', desktop: 'Samples' },
  { label: 'About Aurum', href: '/about', desktop: 'About' },
  { label: 'Contact', href: '/#contact' },
  { label: 'Platform login', href: '/login' },
] as const
const sectionIds = ['services', 'deliverables', 'how', 'pricing', 'contact']

function scrollToSection(hash: string, instant = false, lenis?: Lenis | null) {
  if (!hash) return
  let id = hash.slice(1)
  try { id = decodeURIComponent(id) } catch { return }
  const target = document.getElementById(id)
  if (!target) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis && !reduced) {
    const offset = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
    lenis.scrollTo(Math.max(0, window.scrollY + target.getBoundingClientRect().top - offset), { immediate: instant })
  } else target.scrollIntoView({ behavior: reduced || instant ? 'instant' : 'smooth', block: 'start' })
}

export default function AurumMarketingNav() {
  const location = useLocation()
  const navigationType = useNavigationType()
  const { pathname, hash, key } = location
  const [open, setOpen] = useState(false)
  const lenis = useAurumSmoothScroll(pathname, open)
  const [scrolled, setScrolled] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [section, setSection] = useState('')
  const shell = useRef<HTMLDivElement>(null)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const priorPath = useRef<string | null>(null)
  const opened = useRef(false)

  useEffect(() => {
    setOpen(false)
    const previous = priorPath.current
    priorPath.current = pathname
    const frame = requestAnimationFrame(() => {
      if (pathname === '/' && hash) scrollToSection(hash, previous === null || previous !== pathname, lenis.current)
      else if (navigationType !== 'POP' && (previous !== pathname || !hash)) {
        if (lenis.current) lenis.current.scrollTo(0, { immediate: true })
        else window.scrollTo({ top: 0, behavior: 'instant' })
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash, key, navigationType])

  useEffect(() => {
    let frame = 0
    const draw = () => {
      frame = 0
      const y = Math.max(0, window.scrollY)
      setScrolled(y > 36); setShowTop(y > 640)
      const max = document.documentElement.scrollHeight - window.innerHeight
      header.current?.style.setProperty('--aurum-scroll-progress', String(max > 0 ? Math.min(1, y / max) : 0))
      if (pathname === '/') {
        const current = sectionIds.reduce((active, id) => {
          const el = document.getElementById(id)
          return el && el.getBoundingClientRect().top <= 145 ? id : active
        }, '')
        setSection(current)
      } else setSection('')
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue) }
  }, [pathname])

  useEffect(() => {
    if (!open) return
    opened.current = true
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (panel.current) panel.current.scrollTop = 0
    const frame = requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }))
    function keys(e: KeyboardEvent) {
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return }
      if (e.key !== 'Tab') return
      const nodes = [toggle.current, ...Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled])') ?? [])].filter((el): el is HTMLElement => !!el)
      const first = nodes[0], last = nodes[nodes.length - 1]
      if (!first || !last) return
      if (!shell.current?.contains(document.activeElement)) { e.preventDefault(); first.focus(); return }
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', keys)
    return () => {
      cancelAnimationFrame(frame)
      document.body.style.overflow = previous
      document.removeEventListener('keydown', keys)
    }
  }, [open])

  useEffect(() => {
    if (!open && opened.current) {
      opened.current = false
      toggle.current?.focus({ preventScroll: true })
    }
  }, [open])

  const active = (href: string) => href.startsWith('/#') ? pathname === '/' && (section ? href === '/#' + section : hash === href.slice(1)) : pathname === href
  const follow = (href: string) => {
    lenis.current?.reset()
    setOpen(false)
    if (pathname + hash === href && href.startsWith('/#')) requestAnimationFrame(() => scrollToSection(href.slice(1), false, lenis.current))
  }
  const top = () => {
    if (lenis.current) lenis.current.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  return <>
    <div className="aurum-nav-spacer" aria-hidden="true"/>
    <div ref={shell} role={open ? 'dialog' : undefined} aria-modal={open || undefined} aria-label={open ? 'Site navigation' : undefined}>
      <header ref={header} className={`aurum-nav-header ${scrolled ? 'aurum-nav-scrolled' : ''} ${open ? 'aurum-nav-open' : ''}`}>
        <Link to="/" tabIndex={open ? -1 : 0} className="aurum-nav-brand" aria-label="Aurum Project Controls home" onClick={() => follow('/')}><img src="/logo.png" alt="" width={48} height={48}/><span><strong>AURUM</strong><small>Project Controls</small></span></Link>
        <span className="aurum-nav-location">ABERDEEN · UK<br/><b>ESTIMATING &amp; COMMERCIAL</b></span>
        <nav className="aurum-nav-desktop" aria-label="Primary" aria-hidden={open || undefined}>
          {items.filter(item => 'desktop' in item).map(item => <Link to={item.href} key={item.href} tabIndex={open ? -1 : 0} aria-current={active(item.href) ? 'page' : undefined} onClick={() => follow(item.href)}><span>{'desktop' in item ? item.desktop : item.label}</span><span aria-hidden="true">{'desktop' in item ? item.desktop : item.label}</span></Link>)}
        </nav>
        <div className="aurum-nav-actions">
          <Link to="/request-quote" tabIndex={open ? -1 : 0} className="aurum-nav-cta" aria-label="Request a quote" onClick={() => follow('/request-quote')}><span className="aurum-nav-cta-text">Request quote</span><span className="aurum-nav-cta-short" aria-hidden="true">Quote</span><span className="aurum-nav-plus"><Plus size={18} aria-hidden="true"/></span></Link>
          <button type="button" ref={toggle} className={`aurum-nav-toggle ${open ? 'is-open' : ''}`} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="aurum-navigation-panel" onClick={() => setOpen(v => !v)}><span/><span/></button>
        </div>
      </header>
      <div ref={panel} id="aurum-navigation-panel" data-lenis-prevent aria-hidden={!open} className={`aurum-nav-panel ${open ? 'is-open' : ''}`}>
        <div className="aurum-nav-inner">
          <nav aria-label="Expanded navigation">
            {items.map(({ label, href }, i) => <Link to={href} key={href} tabIndex={open ? 0 : -1} aria-current={active(href) ? 'page' : undefined} style={{ transitionDelay: open ? `${75 + i * 45}ms` : '0ms' }} onClick={() => follow(href)}><span className="aurum-nav-index">{String(i+1).padStart(2,'0')}</span><span>{label}</span><Plus size={29} aria-hidden="true"/></Link>)}
          </nav>
          <aside className="aurum-nav-aside"><p className="aurum-nav-kicker">Have a project in mind?</p><h2>Let's build<br/>with <i>confidence.</i></h2><a href="mailto:enquiries@aurumite.com" tabIndex={open ? 0 : -1}>enquiries@aurumite.com</a><a href="tel:+447873933154" tabIndex={open ? 0 : -1}>+44 7873 933154</a><Link to="/request-quote" tabIndex={open ? 0 : -1} onClick={() => follow('/request-quote')}>Send your drawings <Plus size={16}/></Link><p>Estimating · Quantity surveying<br/>Tender support · Commercial support</p></aside>
        </div>
        <span className="aurum-nav-word" aria-hidden="true">AURUM</span>
      </div>
    </div>
    <button type="button" className={`aurum-back-top ${showTop && !open ? 'is-visible' : ''}`} tabIndex={showTop && !open ? 0 : -1} aria-hidden={!showTop || open} aria-label="Back to top" onClick={top}><ArrowUp size={21}/></button>
  </>
}
