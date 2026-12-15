import { useLayoutEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

// Adapted from Arlotech's SmoothScroll. Only public pages mount this hook.
// The router owns anchor navigation, and scroll containers and touch remain native.
const nativeFields = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [data-lenis-prevent]'

function hasScrollLock() {
  const root = getComputedStyle(document.documentElement)
  const body = getComputedStyle(document.body)
  if (/^(hidden|clip)$/.test(root.overflowY) || /^(hidden|clip)$/.test(body.overflowY) || body.position === 'fixed') return true
  return Array.from(document.querySelectorAll<HTMLElement>('dialog[open], [role="dialog"][aria-modal="true"]')).some(el => !el.hidden && el.getAttribute('aria-hidden') !== 'true' && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden')
}

export default function useAurumSmoothScroll(pathname: string, menuOpen: boolean) {
  const instance = useRef<Lenis | null>(null)
  useLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let disposed = false
    let frame = 0
    function remove() {
      const current = instance.current
      if (!current) return
      instance.current = null
      current.reset()
      current.destroy()
    }
    function sync() {
      frame = 0
      if (disposed) return
      if (menuOpen || reduced.matches || document.hidden || hasScrollLock()) { remove(); return }
      if (!instance.current) {
        instance.current = new Lenis({
          autoRaf: true,
          autoResize: true,
          smoothWheel: true,
          lerp: 0.12,
          wheelMultiplier: 1,
          syncTouch: false,
          anchors: false,
          allowNestedScroll: true,
          prevent: node => node instanceof HTMLElement && Boolean(node.closest(nativeFields)),
          virtualScroll: ({ event }) => !event.ctrlKey && !event.shiftKey,
        })
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(sync) }
    const reset = () => instance.current?.reset()
    const locks = new MutationObserver(schedule)
    locks.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] })
    locks.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] })
    const modals = new MutationObserver(schedule)
    modals.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['open', 'aria-modal', 'aria-hidden'] })
    reduced.addEventListener('change', schedule)
    document.addEventListener('visibilitychange', schedule)
    window.addEventListener('popstate', reset, true)
    window.addEventListener('pageshow', schedule)
    sync()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      locks.disconnect(); modals.disconnect()
      reduced.removeEventListener('change', schedule)
      document.removeEventListener('visibilitychange', schedule)
      window.removeEventListener('popstate', reset, true)
      window.removeEventListener('pageshow', schedule)
      remove()
    }
  }, [pathname, menuOpen])
  return instance
}
