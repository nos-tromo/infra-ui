import { render, screen, fireEvent, within } from '@testing-library/react'
import { AppShell, SidebarGroup, SIDEBAR_STORAGE_KEY } from './AppShell'
import { __resetStoreForTesting } from '../theme/useTheme'

afterEach(() => {
  localStorage.clear()
  delete document.documentElement.dataset.theme
  __resetStoreForTesting()
})

test('renders header chrome: home link, title, version, theme toggle', () => {
  render(
    <AppShell title="docint" version="v0.9.0">
      body
    </AppShell>,
  )
  expect(screen.getByRole('link', { name: /apps/i })).toHaveAttribute('href', '/')
  expect(screen.getByText('docint')).toBeInTheDocument()
  expect(screen.getByText('v0.9.0')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /theme/i })).toBeInTheDocument()
})

test('renders UserMenu when user is set, nothing when absent', () => {
  const { rerender } = render(<AppShell title="t">x</AppShell>)
  expect(screen.queryByRole('button', { name: /account/i })).not.toBeInTheDocument()
  rerender(
    <AppShell title="t" user="jane.doe">
      x
    </AppShell>,
  )
  expect(screen.getByRole('button', { name: /jane\.doe/ })).toBeInTheDocument()
})

test('children render inside the canvas main landmark', () => {
  render(<AppShell title="t">canvas-content</AppShell>)
  expect(screen.getByRole('main')).toHaveTextContent('canvas-content')
})

test('the shell clips whatever escapes the canvas, so the page itself never scrolls', () => {
  render(<AppShell title="t">x</AppShell>)
  const main = screen.getByRole('main')
  const shell = main.closest('.h-screen')
  // `relative` makes the shell the containing block of an escaped absolute element, `overflow-clip`
  // cuts it off and leaves the shell unscrollable even by script; either alone lets the page scroll.
  expect(shell).toHaveClass('relative', 'overflow-clip')
  // A positioned `main` would only move the leak: `main` itself would then scroll past its content.
  expect(main).not.toHaveClass('relative')
})

test('sidebar renders with a working collapse toggle that persists', () => {
  render(
    <AppShell title="t" sidebar={<nav>side-nav</nav>}>
      x
    </AppShell>,
  )
  expect(screen.getByText('side-nav')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: /toggle sidebar/i }))
  expect(screen.queryByText('side-nav')).not.toBeInTheDocument()
  expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe('1')
})

test('canvas corner treatment persists after sidebar collapse (driven by the sidebar prop, not visibility)', () => {
  render(
    <AppShell title="t" sidebar={<nav>side-nav</nav>}>
      x
    </AppShell>,
  )
  fireEvent.click(screen.getByRole('button', { name: /toggle sidebar/i }))
  expect(screen.queryByText('side-nav')).not.toBeInTheDocument()
  expect(screen.getByRole('main')).toHaveClass('rounded-tl-lg', 'border-l')
})

test('no sidebar toggle for header-only apps', () => {
  render(<AppShell title="t">x</AppShell>)
  expect(screen.queryByRole('button', { name: /toggle sidebar/i })).not.toBeInTheDocument()
})

test('SidebarGroup renders an uppercase section label', () => {
  render(<SidebarGroup label="Entities">items</SidebarGroup>)
  expect(screen.getByText('Entities')).toHaveClass('uppercase')
})

test('headerActions sit in the header, before the theme toggle and the account menu', () => {
  render(
    <AppShell title="t" user="jane.doe" headerActions={<button type="button">Purpose</button>}>
      x
    </AppShell>,
  )
  const action = screen.getByRole('button', { name: 'Purpose' })
  expect(screen.getByRole('banner')).toContainElement(action)
  const follows = (a: Element, b: Element) =>
    Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)
  // Those two stay the header's fixed far-right pair in every app.
  expect(follows(action, screen.getByRole('button', { name: /theme/i }))).toBe(true)
  expect(follows(action, screen.getByRole('button', { name: /jane\.doe/ }))).toBe(true)
})

test('the back link draws its arrow', () => {
  render(<AppShell title="docint">body</AppShell>)
  const link = screen.getByRole('link', { name: 'Apps' })
  const svg = link.querySelector('svg')
  // Same fix as AppHeader's: a typed `←` differs on every machine, and this
  // one sits in the header of every app in the federation.
  expect(svg).not.toBeNull()
  expect(svg).toHaveAttribute('aria-hidden', 'true')
  expect(link.textContent).toBe('Apps')
})

test('help sits between the header actions and the theme toggle, with or without actions', () => {
  const help = <button type="button">guide</button>
  const order = () =>
    within(screen.getByRole('banner'))
      .getAllByRole('button')
      .map((b) => b.textContent || b.getAttribute('aria-label'))
  const { rerender } = render(
    <AppShell title="t" headerActions={<button type="button">purpose</button>} help={help}>
      x
    </AppShell>,
  )
  expect(order()).toEqual(['purpose', 'guide', 'Theme: system'])
  rerender(
    <AppShell title="t" help={help}>
      x
    </AppShell>,
  )
  expect(order()).toEqual(['guide', 'Theme: system'])
})
