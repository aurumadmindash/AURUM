import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, ShieldCheck, X } from 'lucide-react'
import { useCookieConsentStore } from '../../store/cookieConsentStore'
import './cookie-consent.css'

interface CookieChoiceProps {
  id: string
  enabled: boolean
  hasChoice: boolean
  onChoice: (enabled: boolean) => void
  onReadNotice?: () => void
  onClose?: () => void
}

function CookieChoice({ id, enabled, hasChoice, onChoice, onReadNotice, onClose }: CookieChoiceProps) {
  return <>
    <div className="ac-head">
      <span className="ac-mark" aria-hidden="true"><ShieldCheck size={21}/></span>
      <span className="ac-brand">Aurum Project Controls</span>
      {onClose && <button type="button" className="ac-close" onClick={onClose} aria-label="Close cookie settings"><X size={19} aria-hidden="true"/></button>}
    </div>
    <div className="ac-content">
      <h2 id={id + '-title'}>Your cookie choices</h2>
      <p id={id + '-description'}>We use essential browser storage for account access and to remember your preferences. No optional analytics or advertising cookies are currently used.</p>
      {hasChoice && <p className="ac-saved">Current choice: optional cookies {enabled ? 'accepted' : 'rejected'}.</p>}
      <p className="ac-detail">Either choice lets you use the website and account. This choice is not consent to future tracking. Our locally hosted video is unaffected.</p>
    </div>
    <div className="ac-actions">
      <button type="button" onClick={() => onChoice(false)}>Reject</button>
      <button type="button" onClick={() => onChoice(true)}>Accept</button>
    </div>
    <div className="ac-meta">
      <Link to="/legal/cookies" onClick={onReadNotice}>Read our cookie notice <ArrowUpRight size={14} aria-hidden="true"/></Link>
      <p>Saved for 180 days. Change your choice in Cookie settings.</p>
    </div>
  </>
}

export default function CookieConsentPopup() {
  const { enabled, hasChoice, settingsOpen, setEnabled, closeSettings } = useCookieConsentStore()
  const { pathname } = useLocation()
  const dialog = useRef<HTMLDialogElement>(null)

  // Only explicitly opened settings are modal. The first-visit card does not
  // trap focus, block navigation or suspend the page's native/smooth scrolling.
  useEffect(() => {
    const node = dialog.current
    if (!node) return
    if (settingsOpen && !node.open) node.showModal()
    if (!settingsOpen && node.open) node.close()
  }, [settingsOpen])

  return <>
    {pathname === '/' && !hasChoice && !settingsOpen && <aside
      className="ac-card ac-banner"
      role="dialog"
      aria-labelledby="ac-banner-title"
      aria-describedby="ac-banner-description"
      aria-modal="false"
      data-lenis-prevent
    >
      <CookieChoice id="ac-banner" enabled={enabled} hasChoice={hasChoice} onChoice={setEnabled}/>
    </aside>}
    <dialog
      ref={dialog}
      className="ac-card ac-settings"
      aria-labelledby="ac-settings-title"
      aria-describedby="ac-settings-description"
      data-lenis-prevent
      onCancel={event => { event.preventDefault(); closeSettings() }}
      onClick={event => { if (event.target === event.currentTarget) {
        const box = event.currentTarget.getBoundingClientRect()
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closeSettings()
      } }}
    >
      <CookieChoice id="ac-settings" enabled={enabled} hasChoice={hasChoice} onChoice={setEnabled} onReadNotice={closeSettings} onClose={closeSettings}/>
    </dialog>
  </>
}
