import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
  type SyntheticEvent,
} from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../cn'
import { HelpIcon, XIcon } from '../icons'
import { IconButton } from './IconButton'

export interface HelpDialogProps {
  /** The guide's name: the button's label and tooltip, and the dialog's heading. */
  title?: string
  /** The Close button's label. */
  closeLabel?: string
  /** The location hash that stands for the open guide, `#` included. */
  hash?: string
  /** The guide: plain headings (from `h2`), paragraphs, lists and tables. The dialog styles them. */
  children: ReactNode
}

// The guide arrives as bare elements, rendered from Markdown, so the dialog
// dresses them: every app's guide reads the same, with no typography plugin.
const PROSE = cn(
  'text-sm leading-relaxed [overflow-wrap:anywhere]',
  '[&>:first-child]:mt-0 [&>:last-child]:mb-0',
  '[&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-semibold',
  '[&_h3]:mb-1 [&_h3]:mt-5 [&_h3]:text-base [&_h3]:font-semibold',
  '[&_p]:my-3',
  '[&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6',
  '[&_li]:my-1 [&_li>p]:my-1 [&_li>ol]:my-1 [&_li>ul]:my-1',
  '[&_strong]:font-semibold',
  '[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2',
  '[&_code]:rounded-md [&_code]:bg-muted [&_code]:px-1 [&_code]:font-mono [&_code]:text-xs',
  '[&_table]:my-4 [&_table]:block [&_table]:overflow-x-auto [&_table]:[overflow-wrap:normal]',
  '[&_th]:border [&_th]:border-border [&_th]:bg-muted [&_th]:px-3 [&_th]:py-1.5 [&_th]:text-left [&_th]:font-semibold',
  '[&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-1.5 [&_td]:align-top',
  '[&_hr]:my-6 [&_hr]:border-border',
)

/**
 * Put `hash` on the current address, or take the hash off it.
 *
 * Replaces the entry, so reading the guide adds no step to the Back button, and
 * keeps `history.state`, which a router stores its position in.
 *
 * @param hash - The hash to set, or an empty string.
 */
function replaceHash(hash: string) {
  const { pathname, search } = window.location
  window.history.replaceState(window.history.state, '', `${pathname}${search}${hash}`)
}

interface OpenHelpDialogProps {
  title: string
  closeLabel: string
  onClose: () => void
  triggerRef: RefObject<HTMLButtonElement | null>
  children: ReactNode
}

/**
 * The open guide. It exists only while the guide is open, so its mount and
 * unmount are the dialog's open and close.
 *
 * @param props - The guide's words, and `triggerRef`, the button focus falls
 *   back to when nothing held it.
 * @returns The dialog, portalled to the body.
 */
function OpenHelpDialog({ title, closeLabel, onClose, triggerRef, children }: OpenHelpDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const pressedOutside = useRef(false)
  const unmounting = useRef(false)

  useLayoutEffect(() => {
    unmounting.current = false
    const active = document.activeElement
    const held = active instanceof HTMLElement && active !== document.body ? active : null
    const trigger = triggerRef.current
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      if (typeof dialog.showModal === 'function') dialog.showModal()
      else dialog.setAttribute('open', '')
    }
    closeRef.current?.focus()
    return () => {
      unmounting.current = true
      // Closed natively first: while the dialog is modal the rest of the page
      // is inert, and focus could not go back to it.
      if (dialog?.open) dialog.close()
      const target = held?.isConnected ? held : trigger
      target?.focus()
    }
  }, [triggerRef])

  // The backdrop is the dialog's own, so a press on it lands on the dialog, as
  // one on its scrollbar does: only the position tells them apart.
  const isOutside = (event: ReactMouseEvent<HTMLDialogElement>) => {
    if (event.target !== event.currentTarget) return false
    const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
    const { clientX: x, clientY: y } = event
    return x < left || x > right || y < top || y > bottom
  }

  const onMouseDown = (event: ReactMouseEvent<HTMLDialogElement>) => {
    event.stopPropagation()
    pressedOutside.current = isOutside(event)
  }

  const onClick = (event: ReactMouseEvent<HTMLDialogElement>) => {
    event.stopPropagation()
    // Both ends of the press: selecting text and letting go beside the dialog
    // is also a click on it.
    if (pressedOutside.current && isOutside(event)) onClose()
  }

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDialogElement>) => {
    // The dialog is portalled, but React still bubbles its events through the
    // button's ancestors, whose shortcuts must not run behind an open guide.
    event.stopPropagation()
    if (event.key !== 'Escape' || event.nativeEvent.isComposing) return
    event.preventDefault()
    onClose()
  }

  const onCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.stopPropagation()
    event.preventDefault()
    onClose()
  }

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-label={title}
      onMouseDown={onMouseDown}
      onClick={onClick}
      onKeyDown={onKeyDown}
      onCancel={onCancel}
      onClose={() => {
        // Only when the browser closed it. Our own cleanup closes it too, and
        // under StrictMode the dialog is open again when that event arrives.
        if (!unmounting.current && !dialogRef.current?.open) onClose()
      }}
      className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-lg border border-border bg-background p-0 text-foreground shadow-lg backdrop:bg-background/80"
    >
      {/* The dialog is the scroller, with Close inside it: the arrow keys then
          scroll the text from the focus the dialog opens with. */}
      <div className="sticky top-0 flex items-center justify-between gap-3 border-b border-border bg-background py-2 pl-6 pr-3">
        <h1 className="text-lg font-semibold">{title}</h1>
        {/* Not RemoveButton: closing a view takes nothing away, so no danger tint. */}
        <IconButton ref={closeRef} icon={<XIcon />} label={closeLabel} onClick={onClose} />
      </div>
      <div className={cn('px-6 py-5', PROSE)}>{children}</div>
    </dialog>,
    document.body,
  )
}

/**
 * An app's user guide: the question mark in the header and the dialog it opens.
 *
 * Sized for `AppShell`'s `help` slot. The guide lies over the app in a native
 * modal `<dialog>`, so nothing behind it unmounts and a running job or a
 * streaming answer goes on. Unlike `PurposeBar`'s dialog, a press on the
 * backdrop closes it: there is nothing typed to lose.
 *
 * It is open exactly while the location's hash is `hash`, so `/<app>/#help` is
 * a link to the guide. The button and Close set and remove the hash without a
 * history entry.
 *
 * @param props - `children` is the guide; `title`, `closeLabel` and `hash`
 *   default to English and `#help`.
 * @returns The button, plus the dialog while it is open.
 */
export function HelpDialog({
  title = 'User guide',
  closeLabel = 'Close',
  hash = '#help',
  children,
}: HelpDialogProps) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(() => window.location.hash === hash)

  useEffect(() => {
    const follow = () => setOpen(window.location.hash === hash)
    window.addEventListener('hashchange', follow)
    return () => window.removeEventListener('hashchange', follow)
  }, [hash])

  const show = () => {
    replaceHash(hash)
    setOpen(true)
  }

  const close = () => {
    if (window.location.hash === hash) replaceHash('')
    setOpen(false)
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        aria-label={title}
        title={title}
        onClick={show}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <HelpIcon />
      </button>
      {open && (
        <OpenHelpDialog
          title={title}
          closeLabel={closeLabel}
          onClose={close}
          triggerRef={triggerRef}
        >
          {children}
        </OpenHelpDialog>
      )}
    </>
  )
}
HelpDialog.displayName = 'HelpDialog'
