import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ArrowDownIcon, MicIcon, PaperclipIcon } from '../icons'
import {
  AttachButton,
  DeleteButton,
  DisclosureButton,
  DownloadButton,
  DownloadLink,
  MicButton,
  MoveDownButton,
  MoveUpButton,
  NewButton,
  PlayButton,
  RefreshButton,
  RemoveButton,
  ScrollToBottomButton,
  SearchButton,
  SendButton,
  StopButton,
  UndoButton,
} from './iconActions'

test('each action names itself and draws an icon rather than a text character', () => {
  render(
    <>
      <DownloadButton label="Download" />
      <NewButton label="New chat" />
      <RemoveButton label="Remove rule" />
      <DeleteButton label="Delete collection" />
    </>,
  )
  for (const name of ['Download', 'New chat', 'Remove rule', 'Delete collection']) {
    const btn = screen.getByRole('button', { name })
    expect(btn).toHaveAttribute('title', name)
    // The affordance is a drawn SVG. A character like × or ⤓ would render from
    // whatever font the OS falls back to, differently on every machine.
    expect(btn.querySelector('svg')).toBeInTheDocument()
    expect(btn).toHaveTextContent('')
  }
})

test('DownloadLink lets the browser save a server-streamed file', () => {
  render(<DownloadLink label="Export CSV" href="/collections/a/export/documents.csv" />)
  const link = screen.getByRole('link', { name: 'Export CSV' })
  expect(link).toHaveAttribute('href', '/collections/a/export/documents.csv')
  expect(link).toHaveAttribute('download')
})

test('DownloadLink lets the caller name the saved file', () => {
  render(<DownloadLink label="Download sources" href="/s/1/sources.zip" download="sources.zip" />)
  expect(screen.getByRole('link', { name: 'Download sources' })).toHaveAttribute(
    'download',
    'sources.zip',
  )
})

test('an adornment tells side-by-side downloads apart', () => {
  render(
    <>
      <DownloadButton label="Export JSON">JSON</DownloadButton>
      <DownloadButton label="Export GraphML">GraphML</DownloadButton>
    </>,
  )
  expect(screen.getByRole('button', { name: 'Export JSON' })).toHaveTextContent('JSON')
  expect(screen.getByRole('button', { name: 'Export GraphML' })).toHaveTextContent('GraphML')
})

test('both removal actions warn on hover but differ in reach', () => {
  render(
    <>
      <RemoveButton label="Remove" />
      <DeleteButton label="Delete" />
    </>,
  )
  const remove = screen.getByRole('button', { name: 'Remove' })
  const del = screen.getByRole('button', { name: 'Delete' })
  expect(remove).toHaveClass('hover:text-danger')
  expect(del).toHaveClass('hover:text-danger')
  // Different drawings: × takes something out of a view, the trash destroys it.
  expect(remove.innerHTML).not.toBe(del.innerHTML)
})

test('the constructive action carries no danger tint', () => {
  render(
    <>
      <NewButton label="New chat" />
      <RemoveButton label="Remove chat" />
    </>,
  )
  // The hover tint is reserved for actions that take something away; wearing it
  // here would make starting a chat look like losing one.
  expect(screen.getByRole('button', { name: 'New chat' })).not.toHaveClass('hover:text-danger')
  expect(screen.getByRole('button', { name: 'Remove chat' })).toHaveClass('hover:text-danger')
})

test('a busy action blocks the second click that would delete twice', async () => {
  const onClick = vi.fn()
  render(<DeleteButton label="Delete" busy onClick={onClick} />)
  await userEvent.click(screen.getByRole('button', { name: 'Delete' }))
  expect(onClick).not.toHaveBeenCalled()
})

test('the reorder pair names each direction and disables at the ends', () => {
  render(
    <>
      <MoveUpButton label="Move up" disabled />
      <MoveDownButton label="Move down" />
    </>,
  )
  // Disabled rather than hidden at the end of the run, so the row's controls
  // do not shift under the pointer.
  expect(screen.getByRole('button', { name: 'Move up' })).toBeDisabled()
  expect(screen.getByRole('button', { name: 'Move down' })).toBeEnabled()
})

test('the composer trio draw distinct icons and name themselves', () => {
  render(
    <>
      <SendButton label="Send" />
      <SearchButton label="Search" />
      <RefreshButton label="Refresh" />
    </>,
  )
  const drawings = ['Send', 'Search', 'Refresh'].map((name) => {
    const btn = screen.getByRole('button', { name })
    // The label is the whole affordance in a control with no text of its own,
    // so it has to reach both the accessibility tree and the tooltip.
    expect(btn).toHaveAttribute('title', name)
    return btn.querySelector('svg')!.innerHTML
  })
  expect(new Set(drawings).size).toBe(3)
})

test('a submit action can close the form it sits in', () => {
  const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault())
  render(
    <form onSubmit={onSubmit}>
      <SendButton label="Send" type="submit" />
    </form>,
  )
  // IconButton writes type="button" before spreading the caller's props, so
  // this override is what lets Enter and the click submit rather than no-op.
  expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute('type', 'submit')
})

test('a busy send blocks the double-send', async () => {
  const onClick = vi.fn()
  render(<SendButton label="Send" busy onClick={onClick} />)
  await userEvent.click(screen.getByRole('button', { name: 'Send' }))
  expect(onClick).not.toHaveBeenCalled()
})

test('play names itself and draws its own triangle', () => {
  render(
    <>
      <PlayButton label="Open player" />
      <SendButton label="Send" />
    </>,
  )
  const play = screen.getByRole('button', { name: 'Open player' })
  expect(play).toHaveAttribute('title', 'Open player')
  // The two closed shapes in the set sit in the same kind of toolbar, so the
  // action must not inherit the plane by copy-paste.
  expect(play.querySelector('svg')!.innerHTML).not.toBe(
    screen.getByRole('button', { name: 'Send' }).querySelector('svg')!.innerHTML,
  )
})

test('the disclosure reports its state and turns its caret over', () => {
  const { rerender } = render(<DisclosureButton expanded={false} label="Show results" />)
  const closed = screen.getByRole('button', { name: 'Show results' })
  expect(closed).toHaveAttribute('aria-expanded', 'false')
  expect(closed.querySelector('svg')).not.toHaveClass('rotate-180')

  // The label swaps with the state so the name always says what the next
  // click does; the drawing stays the one caret, rotated.
  rerender(<DisclosureButton expanded label="Hide results" />)
  const open = screen.getByRole('button', { name: 'Hide results' })
  expect(open).toHaveAttribute('aria-expanded', 'true')
  expect(open.querySelector('svg')).toHaveClass('rotate-180')
  expect(screen.queryByRole('button', { name: 'Show results' })).toBeNull()
})

test('the disclosure points at the section it reveals', () => {
  render(<DisclosureButton expanded controls="results-panel" label="Hide results" />)
  expect(screen.getByRole('button', { name: 'Hide results' })).toHaveAttribute(
    'aria-controls',
    'results-panel',
  )
})

test('the disclosure draws one caret, never a swapped pair', () => {
  const { rerender } = render(<DisclosureButton expanded={false} label="Show" />)
  const closed = screen.getByRole('button', { name: 'Show' }).querySelector('path')!.getAttribute('d')
  rerender(<DisclosureButton expanded label="Hide" />)
  const open = screen.getByRole('button', { name: 'Hide' }).querySelector('path')!.getAttribute('d')
  // Swapping down-caret for up-caret would say the button moves the row —
  // that is MoveUpButton's meaning. Same geometry, rotated by CSS.
  expect(open).toBe(closed)
  expect(open).toBe(
    screen.getByRole('button', { name: 'Hide' }).querySelector('path')!.getAttribute('d'),
  )
})

test('undo and stop name themselves; only stop warns', () => {
  render(
    <>
      <UndoButton label="Undo placement" />
      <StopButton label="Abort" />
    </>,
  )
  for (const name of ['Undo placement', 'Abort']) {
    const btn = screen.getByRole('button', { name })
    expect(btn).toHaveAttribute('title', name)
    expect(btn.querySelector('svg')).toBeInTheDocument()
    expect(btn).toHaveTextContent('')
  }
  // Stopping a run loses its progress; returning to an earlier state loses nothing.
  expect(screen.getByRole('button', { name: 'Abort' })).toHaveClass('hover:text-danger')
  expect(screen.getByRole('button', { name: 'Undo placement' })).not.toHaveClass(
    'hover:text-danger',
  )
})

test('attach and dictate name themselves and draw their own icons', () => {
  render(
    <>
      <AttachButton label="Attach a file" />
      <MicButton label="Dictate" />
      <SendButton label="Send" />
    </>,
  )
  const attach = screen.getByRole('button', { name: 'Attach a file' })
  const mic = screen.getByRole('button', { name: 'Dictate' })
  // The label is the whole affordance in a control with no text of its own.
  expect(attach).toHaveAttribute('title', 'Attach a file')
  expect(mic).toHaveAttribute('title', 'Dictate')
  expect(attach).toHaveTextContent('')
  expect(mic).toHaveTextContent('')
  const attachDrawing = attach.querySelector('svg')!.innerHTML
  const micDrawing = mic.querySelector('svg')!.innerHTML
  // Each action is its icon, byte for byte, not a lookalike drawn afresh.
  expect(attachDrawing).toBe(render(<PaperclipIcon />).container.querySelector('svg')!.innerHTML)
  expect(micDrawing).toBe(render(<MicIcon />).container.querySelector('svg')!.innerHTML)
  const sendDrawing = screen.getByRole('button', { name: 'Send' }).querySelector('svg')!.innerHTML
  expect(new Set([attachDrawing, micDrawing, sendDrawing]).size).toBe(3)
})

test('attach and dictate are constructive: no danger tint, and a busy one blocks the second click', async () => {
  const onAttach = vi.fn()
  const onMic = vi.fn()
  render(
    <>
      <AttachButton label="Attach a file" busy onClick={onAttach} />
      <MicButton label="Dictate" busy onClick={onMic} />
    </>,
  )
  // Adding a file or starting a recording takes nothing away; the recording is
  // stopped with StopButton, which is the one that warns.
  for (const name of ['Attach a file', 'Dictate']) {
    expect(screen.getByRole('button', { name })).not.toHaveClass('hover:text-danger')
    await userEvent.click(screen.getByRole('button', { name }))
  }
  expect(onAttach).not.toHaveBeenCalled()
  expect(onMic).not.toHaveBeenCalled()
})

test('scroll to bottom is a round button that covers the text it floats over', async () => {
  const onClick = vi.fn()
  render(
    <ScrollToBottomButton
      label="Scroll to the latest message"
      className="absolute bottom-3"
      onClick={onClick}
    />,
  )
  const button = screen.getByRole('button', { name: 'Scroll to the latest message' })
  expect(button).toHaveAttribute('title', 'Scroll to the latest message')
  expect(button.querySelector('svg')!.innerHTML).toBe(
    render(<ArrowDownIcon />).container.querySelector('svg')!.innerHTML,
  )
  // It lies on the transcript, so a see-through background would leave the
  // arrow unreadable on the words behind it.
  expect(button).toHaveClass('rounded-full', 'bg-background', 'border')
  expect(button).not.toHaveClass('bg-muted')
  // Where it floats is the page's.
  expect(button).toHaveClass('absolute', 'bottom-3')
  await userEvent.click(button)
  expect(onClick).toHaveBeenCalledOnce()
})
