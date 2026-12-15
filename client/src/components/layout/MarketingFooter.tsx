import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Phone, Settings2 } from 'lucide-react'
import { useCookieConsentStore } from '../../store/cookieConsentStore'
import './marketing-footer.css'

const services = [
  ['Quantity take-offs', '/#services'],
  ['Bills of Quantities', '/#services'],
  ['Tender estimating', '/#services'],
  ['Commercial support', '/#services'],
] as const

const explore = [
  ['About & founder', '/about'],
  ['How we work', '/#how'],
  ['Sample documents', '/#deliverables'],
  ['Pricing', '/#pricing'],
  ['Platform login', '/login'],
] as const

const legal = [
  ['Privacy', '/legal/privacy'],
  ['Cookies', '/legal/cookies'],
  ['Terms of use', '/legal/terms'],
  ['Terms of business', '/legal/business'],
] as const

export default function MarketingFooter() {
  const openSettings = useCookieConsentStore(state => state.openSettings)
  const footer = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = footer.current
    if (!node || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        node.classList.add('af-visible')
        observer.disconnect()
      }
    }, { threshold: .12 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <footer ref={footer} className="af-footer">
    <div className="af-shell">
      <div className="af-invitation">
        <div className="af-drawing" aria-hidden="true">
          <svg viewBox="0 0 520 360" fill="none" preserveAspectRatio="xMidYMid slice">
            <g stroke="currentColor" strokeWidth="1">
              <path d="M40 0v360M80 0v360M120 0v360M160 0v360M200 0v360M240 0v360M280 0v360M320 0v360M360 0v360M400 0v360M440 0v360M480 0v360M0 40h520M0 80h520M0 120h520M0 160h520M0 200h520M0 240h520M0 280h520M0 320h520" opacity=".12"/>
              <path d="M64 300 260 54 456 300M112 300 260 114 408 300M150 252h220M178 216h164" strokeWidth="1.5" opacity=".8"/>
              <path d="M64 322h392M64 314v16M456 314v16M260 30v292M40 300h440" strokeDasharray="5 6" opacity=".48"/>
              <path d="M64 322l9-5v10l-9-5Zm392 0-9-5v10l9-5Z" fill="currentColor" opacity=".7"/>
              <circle cx="260" cy="54" r="5"/><circle cx="64" cy="300" r="4"/><circle cx="456" cy="300" r="4"/>
            </g>
          </svg>
        </div>
        <div className="af-invitation-copy">
          <p className="af-eyebrow"><span/> Your next project</p>
          <h2>Good work starts<br className="af-desktop-break"/> with clear numbers<span>.</span></h2>
          <p>Send your drawings, scope and deadline. We will agree the deliverables, programme and fee with you.</p>
          <Link to="/request-quote" className="af-quote">Request a quote <span><ArrowUpRight size={23} aria-hidden="true"/></span></Link>
        </div>
      </div>

      <div className="af-directory">
        <div className="af-company">
          <Link to="/" aria-label="Aurum Project Controls home" className="af-brand">
            <img src="/logo-light.png" alt="" width={52} height={52} loading="lazy"/>
            <span><strong>AURUM</strong><small>Project Controls</small></span>
          </Link>
          <p>Clear quantities. Confident tenders. Practical commercial support for contractors and specialist subcontractors.</p>
          <div className="af-location"><MapPin size={17} aria-hidden="true"/><span>Aberdeen, Scotland</span></div>
          <p className="af-region">Supporting projects across the UK by agreement, including remote delivery.</p>
        </div>

        <nav aria-label="Footer services" className="af-links">
          <h3>Our services</h3>
          <ul>{services.map(([label, href]) => <li key={label}><Link to={href}>{label}<ArrowUpRight size={13} aria-hidden="true"/></Link></li>)}</ul>
        </nav>

        <nav aria-label="Footer explore" className="af-links">
          <h3>Explore Aurum</h3>
          <ul>{explore.map(([label, href]) => <li key={label}><Link to={href}>{label}<ArrowUpRight size={13} aria-hidden="true"/></Link></li>)}</ul>
        </nav>

        <div className="af-contact">
          <h3>Discuss your project</h3>
          <a href="mailto:enquiries@aurumite.com" aria-label="enquiries@aurumite.com" className="af-contact-link">
            <Mail size={19} aria-hidden="true"/><span><small>Email us</small><strong>enquiries@aurumite.com</strong></span><ArrowUpRight className="af-contact-arrow" size={17} aria-hidden="true"/>
          </a>
          <a href="tel:+447873933154" aria-label="+44 7873 933154" className="af-contact-link">
            <Phone size={19} aria-hidden="true"/><span><small>Call us</small><strong>+44 7873 933154</strong></span><ArrowUpRight className="af-contact-arrow" size={17} aria-hidden="true"/>
          </a>
        </div>
      </div>

      <div className="af-base">
        <p>© {new Date().getFullYear()} Aurum Project Controls. All rights reserved.</p>
        <nav aria-label="Footer legal">
          {legal.map(([label, href]) => <Link key={href} to={href}>{label}</Link>)}
          <button type="button" onClick={openSettings}><Settings2 size={14} aria-hidden="true"/>Cookie settings</button>
        </nav>
      </div>
    </div>
  </footer>
}
