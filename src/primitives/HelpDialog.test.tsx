import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HelpDialog } from './HelpDialog'

const trigger = () => screen.getByRole('button', { name: 'User guide' })
const guide = () => screen.queryByRole('dialog', { name: 'User guide' })

function setHash(hash: string) {
  history.replaceState(history.state, '', `${location.pathname}${location.search}${hash}`)
}

function go(hash: string) {
  act(() => {
    setHash(hash)
    window.dispatchEvent(new Event('hashchange'))
  })
}

function renderGuide(onKeyDown?: () => void) {
  return render(
    <div onKeyDown={onKeyDown}>
      <HelpDialog>
        <h2>First steps</h2>
        <p>Pick a file.</p>
      </HelpDialog>
    </div>,
  )
}

afterEach(() => {
  setHash('')
  vi.restoreAllMocks()
})

test('the button names the guide and renders nothing of it while closed', () => {
  renderGuide()
  expect(trigger()).toHaveAttribute('aria-haspopup', 'dialog')
  expect(trigger()).toHaveAttribute('title', 'User guide')
  expect(guide()).not.toBeInTheDocument()
  expect(screen.queryByText('Pick a file.')).not.toBeInTheDocument()
})

test('title and closeLabel are the app’s own words', async () => {
  render(
    <HelpDialog title="Anleitung" closeLabel="Schließen">
      x
    </HelpDialog>,
  )
  await userEvent.click(screen.getByRole('button', { name: 'Anleitung' }))
  expect(screen.getByRole('dialog', { name: 'Anleitung' })).toBeInTheDocument()
  expect(screen.getByRole('heading', { level: 1, name: 'Anleitung' })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Schließen' })).toHaveFocus()
})

test('Close closes it and gives focus back to the button', async () => {
  renderGuide()
  await userEvent.click(trigger())
  expect(screen.getByText('Pick a file.')).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Close' }))
  expect(guide()).not.toBeInTheDocument()
  expect(trigger()).toHaveFocus()
})

test('Escape closes it and does not reach the page', async () => {
  const onKeyDown = vi.fn()
  renderGuide(onKeyDown)
  await userEvent.click(trigger())
  await userEvent.keyboard('{Escape}')
  expect(guide()).not.toBeInTheDocument()
  expect(onKeyDown).not.toHaveBeenCalled()
})

describe('a press on the backdrop', () => {
  const inside = { clientX: 200, clientY: 200 }
  const outside = { clientX: 20, clientY: 200 }

  async function open() {
    renderGuide()
    await userEvent.click(trigger())
    const dialog = guide()!
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue(new DOMRect(100, 100, 400, 400))
    return dialog
  }

  test('closes it', async () => {
    const dialog = await open()
    fireEvent.mouseDown(dialog, outside)
    fireEvent.click(dialog, outside)
    expect(guide()).not.toBeInTheDocument()
  })

  test('not when it started inside, as a text selection does', async () => {
    const dialog = await open()
    fireEvent.mouseDown(dialog, inside)
    fireEvent.click(dialog, outside)
    expect(guide()).toBeInTheDocument()
  })

  test('not when it lands on the dialog itself, such as its scrollbar', async () => {
    const dialog = await open()
    fireEvent.mouseDown(dialog, inside)
    fireEvent.click(dialog, inside)
    expect(guide()).toBeInTheDocument()
  })
})

describe('the hash', () => {
  test('opens the guide on load', () => {
    setHash('#help')
    renderGuide()
    expect(guide()).toBeInTheDocument()
  })

  test('closing a guide opened on load leaves focus on the button', async () => {
    setHash('#help')
    renderGuide()
    await userEvent.keyboard('{Escape}')
    expect(location.hash).toBe('')
    expect(trigger()).toHaveFocus()
  })

  test('follows a change in either direction', () => {
    renderGuide()
    go('#help')
    expect(guide()).toBeInTheDocument()
    go('#elsewhere')
    expect(guide()).not.toBeInTheDocument()
  })

  test('is set and removed without a history entry, the rest of the URL kept', async () => {
    history.replaceState({ key: 'router' }, '', '/app/chat/1?q=a')
    const entries = history.length
    renderGuide()
    await userEvent.click(trigger())
    expect(location.pathname + location.search + location.hash).toBe('/app/chat/1?q=a#help')
    await userEvent.keyboard('{Escape}')
    expect(location.href.endsWith('/app/chat/1?q=a')).toBe(true)
    expect(history.length).toBe(entries)
    expect(history.state).toEqual({ key: 'router' })
    history.replaceState(null, '', '/')
  })

  test('can be another one', () => {
    setHash('#guide')
    render(<HelpDialog hash="#guide">x</HelpDialog>)
    expect(guide()).toBeInTheDocument()
  })
})

test('the browser closing the dialog itself closes the guide', async () => {
  renderGuide()
  await userEvent.click(trigger())
  const dialog = guide() as HTMLDialogElement
  act(() => {
    dialog.close()
    dialog.dispatchEvent(new Event('close'))
  })
  expect(guide()).not.toBeInTheDocument()
  expect(location.hash).toBe('')
})

test('stays open through StrictMode’s second mount', async () => {
  setHash('#help')
  render(
    <StrictMode>
      <HelpDialog>x</HelpDialog>
    </StrictMode>,
  )
  await act(() => new Promise((resolve) => setTimeout(resolve)))
  expect(guide()).toBeInTheDocument()
})
