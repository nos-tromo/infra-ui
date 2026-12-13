import { act, renderHook } from '@testing-library/react'
import { useStickToBottom } from './useStickToBottom'

/**
 * Build a fake scroll container. The test DOM does no layout, so the metrics are
 * plain defined properties; `scrollTop` is a stored number, and `scrollTo` only
 * records its call, as a smooth scroll moves nothing at once.
 */
function makeScrollEl(opts: { scrollHeight: number; clientHeight: number; scrollTop: number }) {
  const el = document.createElement('div')
  const scrollTo = vi.fn()
  Object.defineProperties(el, {
    scrollHeight: { value: opts.scrollHeight, configurable: true },
    clientHeight: { value: opts.clientHeight, configurable: true },
    scrollTop: { value: opts.scrollTop, configurable: true, writable: true },
    scrollTo: { value: scrollTo, configurable: true },
  })
  return { el, scrollTo }
}

/** The hook on a 1000px transcript in a 300px view, so its bottom is at 700. */
function setup(scrollTop: number) {
  const { el, scrollTo } = makeScrollEl({ scrollHeight: 1000, clientHeight: 300, scrollTop })
  const hook = renderHook(({ dep }) => useStickToBottom<HTMLDivElement>(dep), {
    initialProps: { dep: 0 },
  })
  hook.result.current.ref.current = el
  const scrolledTo = (top: number) =>
    act(() => {
      el.scrollTop = top
      hook.result.current.onScroll()
    })
  return { ...hook, el, scrollTo, scrolledTo }
}

function reduceMotion(matches: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({ matches, media: query }))
}

beforeEach(() => reduceMotion(false))
afterEach(() => vi.unstubAllGlobals())

describe('following new content', () => {
  test('scrolls to the bottom on a dep change while pinned (initial state)', () => {
    const { el, rerender } = setup(0)
    rerender({ dep: 1 })
    expect(el.scrollTop).toBe(1000)
  })

  test('stays put when the user has scrolled up past the threshold', () => {
    const { el, rerender, scrolledTo } = setup(700)
    scrolledTo(200)
    rerender({ dep: 1 })
    expect(el.scrollTop).toBe(200)
  })

  test('re-pins once the user scrolls back within the threshold of the bottom', () => {
    const { el, rerender, scrolledTo } = setup(700)
    scrolledTo(200)
    scrolledTo(680)
    rerender({ dep: 1 })
    expect(el.scrollTop).toBe(1000)
  })

  test('does nothing when no element is attached', () => {
    const { result, rerender } = renderHook(({ dep }) => useStickToBottom<HTMLDivElement>(dep), {
      initialProps: { dep: 0 },
    })
    expect(() => {
      rerender({ dep: 1 })
      act(() => {
        result.current.onScroll()
        result.current.scrollToBottom()
        result.current.scrollToBottom('instant')
      })
    }).not.toThrow()
  })
})

test('atBottom says whether the user is at the bottom', () => {
  const { result, scrolledTo } = setup(700)
  expect(result.current.atBottom).toBe(true)
  scrolledTo(200)
  expect(result.current.atBottom).toBe(false)
  scrolledTo(680)
  expect(result.current.atBottom).toBe(true)
})

test('an instant scroll jumps to the bottom and follows again', () => {
  const { el, result, rerender, scrollTo, scrolledTo } = setup(700)
  scrolledTo(200)

  act(() => result.current.scrollToBottom('instant'))
  expect(el.scrollTop).toBe(1000)
  expect(scrollTo).not.toHaveBeenCalled()
  // Without waiting for a scroll event: an emptied transcript read at its very
  // top has nowhere to move, so none would come.
  expect(result.current.atBottom).toBe(true)

  el.scrollTop = 0
  rerender({ dep: 1 })
  expect(el.scrollTop).toBe(1000)
})

describe('a smooth scroll, the default', () => {
  test('travels to the bottom, and atBottom holds from the click on', () => {
    const { el, result, scrollTo, scrolledTo } = setup(700)
    scrolledTo(200)

    act(() => result.current.scrollToBottom())

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({ top: 1000, behavior: 'smooth' })
    expect(el.scrollTop).toBe(200)
    expect(result.current.atBottom).toBe(true)
  })

  test('is not given up by the positions it passes, so new content is followed', () => {
    const { el, result, rerender, scrolledTo } = setup(700)
    scrolledTo(200)
    act(() => result.current.scrollToBottom())

    scrolledTo(300)
    scrolledTo(450)
    expect(result.current.atBottom).toBe(true)

    rerender({ dep: 1 })
    expect(el.scrollTop).toBe(1000)
  })

  test('ends when the user scrolls up meanwhile', () => {
    const { el, result, rerender, scrolledTo } = setup(700)
    scrolledTo(200)
    act(() => result.current.scrollToBottom())

    scrolledTo(450)
    scrolledTo(400)
    expect(result.current.atBottom).toBe(false)

    rerender({ dep: 1 })
    expect(el.scrollTop).toBe(400)
  })

  test('ends at the bottom: scrolling up afterwards detaches as before', () => {
    const { result, scrolledTo } = setup(700)
    scrolledTo(200)
    act(() => result.current.scrollToBottom())
    scrolledTo(700)
    expect(result.current.atBottom).toBe(true)
    scrolledTo(500)
    expect(result.current.atBottom).toBe(false)
  })

  test('stopped halfway, it says so once the scrolling has ended', () => {
    const { el, result, scrolledTo } = setup(700)
    scrolledTo(200)
    act(() => result.current.scrollToBottom())
    scrolledTo(450)

    act(() => {
      el.dispatchEvent(new Event('scrollend'))
    })

    expect(result.current.atBottom).toBe(false)
  })

  test('jumps where the user asked for reduced motion', () => {
    reduceMotion(true)
    const { el, result, scrollTo, scrolledTo } = setup(700)
    scrolledTo(200)

    act(() => result.current.scrollToBottom())

    expect(scrollTo).not.toHaveBeenCalled()
    expect(el.scrollTop).toBe(1000)
    expect(result.current.atBottom).toBe(true)
  })

  test('jumps where the DOM has no scrollTo or matchMedia, as in jsdom', () => {
    vi.stubGlobal('matchMedia', undefined)
    const { el, result, scrolledTo } = setup(700)
    Object.defineProperty(el, 'scrollTo', { value: undefined })
    scrolledTo(200)

    act(() => result.current.scrollToBottom())

    expect(el.scrollTop).toBe(1000)
    expect(result.current.atBottom).toBe(true)
  })
})
