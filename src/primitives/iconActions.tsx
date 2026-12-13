import { forwardRef } from 'react'
import { cn } from '../cn'
import {
  ArrowDownIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  DownloadIcon,
  MicIcon,
  PaperclipIcon,
  PlayIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  SendIcon,
  StopIcon,
  TrashIcon,
  UndoIcon,
  XIcon,
} from '../icons'
import {
  IconButton,
  IconLink,
  type IconButtonProps,
  type IconLinkProps,
} from './IconButton'

/**
 * The named icon actions.
 *
 * Each is a thin binding of one icon to one meaning, so an app imports the
 * *action* rather than composing an icon with a button and arriving somewhere
 * slightly different in every repo. Adding another — print, refresh, share — is
 * an icon in `../icons` plus a wrapper the size of the ones below.
 *
 * The two removal actions are deliberately distinct, because the difference is
 * not decorative:
 *
 * - {@link RemoveButton} (`×`) takes something out of a list, a selection or a
 *   view. Nothing is destroyed and the user can put it back.
 * - {@link DeleteButton} (trash) destroys stored data. Reserve it for what does
 *   not come back, and pair it with a confirmation.
 *
 * Both tint `danger` on hover; the icon is what says how far the action goes.
 */

type ActionButtonProps = Omit<IconButtonProps, 'icon' | 'tone'>
type ActionLinkProps = Omit<IconLinkProps, 'icon' | 'tone'>

/**
 * Save a file the page builds itself.
 *
 * @param props - `label` names the action; `children` may carry a format.
 * @returns The download button.
 */
export const DownloadButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<DownloadIcon />} {...props} />
))
DownloadButton.displayName = 'DownloadButton'

/**
 * Save a file the server streams. Sets `download` so the browser saves the
 * response instead of navigating to it; pass `download="name.ext"` to name it.
 *
 * @param props - `label` names the action; `href` is the streaming endpoint.
 * @returns The download link.
 */
export const DownloadLink = forwardRef<HTMLAnchorElement, ActionLinkProps>((props, ref) => (
  <IconLink ref={ref} icon={<DownloadIcon />} download {...props} />
))
DownloadLink.displayName = 'DownloadLink'

/**
 * Create a new one of whatever the surrounding list holds.
 *
 * One action rather than an "add" and a "new" split the way the two removals
 * are: those are distinct because their drawings are, and a plus asked to mean
 * two things would look the same either way. It carries no `danger` tint —
 * nothing is being taken away.
 *
 * @param props - `label` names what gets created.
 * @returns The new button.
 */
export const NewButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<PlusIcon />} {...props} />
))
NewButton.displayName = 'NewButton'

/**
 * Take something out of a list, a selection, or a view.
 *
 * @param props - `label` names what is being removed.
 * @returns The remove button.
 */
export const RemoveButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<XIcon />} tone="danger" {...props} />
))
RemoveButton.displayName = 'RemoveButton'

/**
 * Destroy stored data.
 *
 * @param props - `label` names what is being deleted.
 * @returns The delete button.
 */
export const DeleteButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<TrashIcon />} tone="danger" {...props} />
))
DeleteButton.displayName = 'DeleteButton'

/**
 * Move an item one place toward the top of a list.
 *
 * Chevrons rather than full arrows: the pair is the conventional reorder
 * affordance, and it reads as a step within a list rather than navigation away
 * from it. Disable it at the end of the run instead of hiding it, so the row's
 * controls do not shift under the pointer.
 *
 * @param props - `label` names what moves.
 * @returns The move-up button.
 */
export const MoveUpButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<ChevronUpIcon />} {...props} />
))
MoveUpButton.displayName = 'MoveUpButton'

/**
 * Move an item one place toward the bottom of a list.
 *
 * @param props - `label` names what moves.
 * @returns The move-down button.
 */
export const MoveDownButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<ChevronDownIcon />} {...props} />
))
MoveDownButton.displayName = 'MoveDownButton'

/**
 * Send what has been composed — a chat message, a prompt.
 *
 * The one action here that is usually a page's *primary* control rather than
 * quiet chrome, so it is the common case for passing `variant="primary"`. Pass
 * `type="submit"` when it closes a form: `IconButton` writes `type="button"`
 * before spreading the caller's props, so this overrides it.
 *
 * @param props - `label` names the action; `busy` covers the send in flight.
 * @returns The send button.
 */
export const SendButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<SendIcon />} {...props} />
))
SendButton.displayName = 'SendButton'

/**
 * Add a file to what is about to be sent — a chat message, a prompt.
 *
 * It adds; it does not send, which is why it stays quiet chrome beside
 * {@link SendButton} rather than wearing a `danger` tint or `variant="primary"`.
 * What the click opens, a file picker or a drop zone, is the app's.
 *
 * @param props - `label` names the action; `busy` covers a file in flight.
 * @returns The attach button.
 */
export const AttachButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<PaperclipIcon />} {...props} />
))
AttachButton.displayName = 'AttachButton'

/**
 * Start dictation — speak what would otherwise be typed.
 *
 * It starts and nothing else: a recording in progress is ended with
 * {@link StopButton}, which tints `danger` because what has been said so far
 * is lost. Swap the two as the state changes, and swap `label` with them, so
 * the name always says what the next click does.
 *
 * @param props - `label` names the action; `busy` covers a recording being set up.
 * @returns The microphone button.
 */
export const MicButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<MicIcon />} {...props} />
))
MicButton.displayName = 'MicButton'

/**
 * Run the search the neighbouring field describes.
 *
 * @param props - `label` names the action; pass `type="submit"` inside a form.
 * @returns The search button.
 */
export const SearchButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<SearchIcon />} {...props} />
))
SearchButton.displayName = 'SearchButton'

/**
 * Rebuild what is already on screen.
 *
 * Reserve it for a *re*build — something is displayed and this replaces it.
 * A view with nothing in it yet wants a labelled create button instead, which
 * can say what it will make; a bare pair of arrows over an empty panel cannot.
 *
 * @param props - `label` names what gets rebuilt; `busy` covers the rebuild.
 * @returns The refresh button.
 */
export const RefreshButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<RefreshIcon />} {...props} />
))
RefreshButton.displayName = 'RefreshButton'

/**
 * Open or start playback of a recording.
 *
 * The action beside a transcript, a job, or a row that has audio or video
 * behind it. It says "play this", not "play/pause" — a transport control that
 * flips between two drawings is a different component, and this one keeps its
 * triangle whatever the player is doing.
 *
 * @param props - `label` names what plays.
 * @returns The play button.
 */
export const PlayButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<PlayIcon />} {...props} />
))
PlayButton.displayName = 'PlayButton'

/**
 * Return to the state before the last change.
 *
 * Distinct from {@link RefreshButton}, which rebuilds what is on screen, and
 * from {@link RemoveButton}, which takes something out of a view: this puts an
 * earlier state back. Pair it with a confirmation when undoing starts work.
 *
 * @param props - `label` names what gets undone.
 * @returns The undo button.
 */
export const UndoButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<UndoIcon />} {...props} />
))
UndoButton.displayName = 'UndoButton'

/**
 * Abort a running process — an import, a translation pass, a job.
 *
 * Tints `danger` because what the run has done so far is lost; pair it with a
 * confirmation when that is more than a moment's work. Not `×`: that takes
 * something out of a list, and a running job is not removed by stopping it.
 *
 * @param props - `label` names what gets stopped.
 * @returns The stop button.
 */
export const StopButton = forwardRef<HTMLButtonElement, ActionButtonProps>((props, ref) => (
  <IconButton ref={ref} icon={<StopIcon />} tone="danger" {...props} />
))
StopButton.displayName = 'StopButton'

/**
 * Back down to the latest message of a chat scrolled up.
 *
 * Shown only while the view is not at its bottom, floating over the transcript:
 * round, bordered and opaque, so the text behind it does not show through. The
 * page places it (`className`), and `useStickToBottom` says when it is due.
 *
 * @param props - `label` names where it leads.
 * @returns The scroll button.
 */
export const ScrollToBottomButton = forwardRef<HTMLButtonElement, ActionButtonProps>(
  ({ className, ...props }, ref) => (
    <IconButton
      ref={ref}
      icon={<ArrowDownIcon />}
      variant="secondary"
      className={cn('rounded-full bg-background shadow-sm', className)}
      {...props}
    />
  ),
)
ScrollToBottomButton.displayName = 'ScrollToBottomButton'

export interface DisclosureButtonProps extends ActionButtonProps {
  /** Whether the section this controls is open. Drives the rotation and `aria-expanded`. */
  expanded: boolean
  /** `id` of the element this reveals, wired to `aria-controls`. */
  controls?: string
}

/**
 * Show or hide the section this sits on.
 *
 * One chevron rotated, never a pair: `aria-expanded` carries the state, and
 * swapping the drawing for an up-chevron would say the button *moves* the
 * thing — that is {@link MoveUpButton}'s meaning, a step within a list. The
 * caret points down when closed and turns over when open, so the rotation
 * animates rather than the icon changing under the pointer.
 *
 * `label` is the whole affordance and swaps with the state — pass the "show"
 * wording while closed and the "hide" wording while open, so the accessible
 * name and the tooltip both say what the next click does.
 *
 * @param props - `expanded` is required; `controls` names the revealed element.
 * @returns The disclosure button.
 */
export const DisclosureButton = forwardRef<HTMLButtonElement, DisclosureButtonProps>(
  ({ expanded, controls, ...props }, ref) => (
    <IconButton
      ref={ref}
      aria-expanded={expanded}
      aria-controls={controls}
      icon={
        <ChevronDownIcon className={cn('h-4 w-4 transition-transform', expanded && 'rotate-180')} />
      }
      {...props}
    />
  ),
)
DisclosureButton.displayName = 'DisclosureButton'
