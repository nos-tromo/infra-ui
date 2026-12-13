import { useCallback, useLayoutEffect, useRef, useState } from 'react'

/** Within this many pixels of the bottom still counts as "at the bottom":
 * fractional scroll positions and sub-pixel rounding mean a user who never
 * scrolled can sit a pixel or two short of `scrollHeight - clientHeight`. */
const PIN_THRESHOLD_PX = 40

/** Whether a smooth scroll can be made here: the DOM has it (jsdom does not),
 * and the user has not asked for reduced motion. */
function canGlide(el: HTMLElement): boolean {
  return (
    typeof el.scrollTo === 'function' &&
    typeof window.matchMedia === 'function' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Keep a scroll container pinned to its bottom edge while content grows, and
 * say when it is not there, for a button that leads back.
 *
 * The container follows new content (streamed chat tokens) only while the user
 * is at the bottom: scrolling up to read detaches it, scrolling back down or
 * `scrollToBottom` re-attaches it. Put `ref` and `onScroll` on the scrollable
 * element, and pass as `dep` the value whose changes should be followed.
 *
 * `scrollToBottom()` glides, for a click: `atBottom` is true from that moment,
 * so the button leaves at once, and the positions passed on the way do not
 * detach. A glide that ends short of the bottom, stopped or turned back by the
 * user, leaves the view detached. (Chrome finishes a glide over a mouse wheel.)
 * It jumps where the user asked for reduced motion.
 * `scrollToBottom('instant')` jumps, for what the app does itself, such as a
 * message sent while scrolled up. It sets no state, so an effect may call it;
 * the scroll event it causes updates `atBottom`.
 *
 * @param dep - Changes whenever content is appended (the turns array, say).
 * @returns `ref` and `onScroll` for the scrollable element, `atBottom`, and
 *   `scrollToBottom`.
 */
export function useStickToBottom<T extends HTMLElement>(dep: unknown) {
  const ref = useRef<T | null>(null)
  // Pinned by default so a freshly opened transcript starts at the bottom.
  const pinnedRef = useRef(true)
  // A smooth scroll to the bottom is on its way, and the position it last passed.
  const glidingRef = useRef(false)
  const lastTopRef = useRef(0)
  const [atBottom, setAtBottom] = useState(true)

  const onScroll = useCallback(() => {
    const el = ref.current
    if (!el) return
    const near = el.scrollHeight - el.scrollTop - el.clientHeight <= PIN_THRESHOLD_PX
    if (glidingRef.current) {
      const turnedBack = el.scrollTop < lastTopRef.current
      lastTopRef.current = el.scrollTop
      if (!near && !turnedBack) return
      glidingRef.current = false
    }
    pinnedRef.current = near
    setAtBottom(near)
  }, [])

  const scrollToBottom = useCallback(
    (behavior: 'smooth' | 'instant' = 'smooth') => {
      const el = ref.current
      if (!el) return
      pinnedRef.current = true
      if (behavior === 'smooth') setAtBottom(true)
      if (behavior === 'instant' || !canGlide(el)) {
        glidingRef.current = false
        el.scrollTop = el.scrollHeight
        return
      }
      glidingRef.current = true
      lastTopRef.current = el.scrollTop
      // A touch can stop the glide without turning back, and no scroll event follows it.
      el.addEventListener(
        'scrollend',
        () => {
          glidingRef.current = false
          onScroll()
        },
        { once: true },
      )
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
    },
    [onScroll],
  )

  useLayoutEffect(() => {
    const el = ref.current
    if (el && pinnedRef.current) el.scrollTop = el.scrollHeight
  }, [dep])

  return { ref, onScroll, atBottom, scrollToBottom }
}
