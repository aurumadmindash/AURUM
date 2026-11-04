import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { useCookieConsentStore } from '../../store/cookieConsentStore'

export default function CookieConsentPopup() {
  const { enabled, hasChoice, settingsOpen, setEnabled, closeSettings } = useCookieConsentStore()
  const { pathname } = useLocation()
  const dialog = useRef<HTMLDialogElement>(null)
  const show = settingsOpen || (pathname === '/' && !hasChoice)
  useEffect(() => {
    const element = dialog.current
    if (show && !element?.open) element?.show()
    if (!show && element?.open) element.close()
  }, [show])
  return <dialog ref={dialog} aria-labelledby="cookie-choice-title" aria-describedby="cookie-choice-description" onCancel={event => { event.preventDefault(); setEnabled(false) }} className="fixed inset-x-3 bottom-3 z-[80] m-0 max-h-[min(80svh,32rem)] w-auto max-w-lg overflow-y-auto rounded-2xl border-0 bg-white p-0 text-navy-900 shadow-2xl sm:left-1/2 sm:right-auto sm:w-[calc(100%-2rem)] sm:-translate-x-1/2">
    <div className="p-4 sm:p-5">
      <div className="flex items-center gap-2.5"><div className="rounded-lg bg-amber-50 p-2 text-amber-800"><ShieldCheck size={19} /></div><p className="text-xs font-bold uppercase tracking-[.12em] text-slate-500">Cookie choices</p></div>
      <h2 id="cookie-choice-title" className="mt-3 font-display text-xl font-bold">Your cookie choices</h2>
      <p id="cookie-choice-description" className="mt-2 text-sm leading-6 text-slate-600">Essential storage keeps the website and sign-in working. We do not currently use optional analytics or advertising cookies. You can keep browsing without making a choice.</p>
      {hasChoice && <p className="mt-2 text-xs text-slate-500">Current choice: optional cookies {enabled ? 'accepted' : 'rejected'}.</p>}
      <div className="mt-4 grid grid-cols-2 gap-2"><button autoFocus type="button" onClick={() => setEnabled(false)} className="min-h-11 rounded-lg border border-navy-900 bg-white px-3 py-2 text-sm font-bold text-navy-900 hover:bg-slate-50">Reject</button><button type="button" onClick={() => setEnabled(true)} className="min-h-11 rounded-lg border border-navy-900 bg-navy-900 px-3 py-2 text-sm font-bold text-white hover:bg-navy-800">Accept</button></div>
      <Link to="/legal/cookies" onClick={closeSettings} className="mt-2 inline-flex min-h-9 items-center text-sm font-semibold text-amber-800 underline underline-offset-4">Read our cookie notice</Link>
    </div>
  </dialog>
}
