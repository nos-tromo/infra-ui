import { ClassValue } from 'clsx';
import * as react from 'react';
import { ButtonHTMLAttributes, ReactNode, AnchorHTMLAttributes, SVGProps, HTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, Ref, KeyboardEvent, TextareaHTMLAttributes, ReactElement } from 'react';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';

/** Merge conditional Tailwind classes, resolving utility conflicts (last wins). */
declare function cn(...inputs: ClassValue[]): string;

/**
 * The button recipe.
 *
 * Exported for the primitives that must render an `<a>` yet look exactly like a
 * `Button` — a server-streamed download is an anchor, not a button. Deliberately
 * *not* re-exported from the package index: consumers get `IconLink`, so a link
 * dressed as a button stays a decision this package makes once.
 */
declare const button: (props?: ({
    variant?: "primary" | "secondary" | "ghost" | "danger" | null | undefined;
    size?: "sm" | "md" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof button> {
}
declare const Button: react.ForwardRefExoticComponent<ButtonProps & react.RefAttributes<HTMLButtonElement>>;

interface ToggleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, Pick<VariantProps<typeof button>, 'size'> {
    /** Whether the option is on. Controlled — the caller owns the flip. */
    pressed: boolean;
}
/**
 * A labelled option that is on or off, and says which by its colour.
 *
 * A checkbox spends its width on a box and puts the answer in a mark small
 * enough to hunt for; this fills with the app's accent instead, so a row of
 * options reads as a set of lit and unlit panels at a glance. The two states
 * are the `Button` recipe's `primary` and `secondary` variants, so a selected
 * toggle is pixel-identical to the form's submit button and the focus ring,
 * disabled treatment and colour transition all come from the same place.
 *
 * The state is a required prop and the component holds none of its own: what
 * is selected is the caller's data, not this button's business.
 *
 * The label must say what the option *is* — "Summary", not "Add summary" or
 * "Remove summary". `aria-pressed` is what carries on-ness to a screen reader,
 * and a name that swaps with the state would announce the change twice and
 * disagree with the colour. (That is the opposite of `DisclosureButton`, whose
 * label names the next click because a disclosure has no persistent identity.)
 *
 * @param props - Native `<button>` props, plus `pressed` and the `Button` size.
 * @returns A toggle button rendered as a real `<button>` with `aria-pressed`.
 */
declare const ToggleButton: react.ForwardRefExoticComponent<ToggleButtonProps & react.RefAttributes<HTMLButtonElement>>;

/**
 * The always-visible icon action, and the base every named action is built on.
 *
 * `HoverIconAction` is the quiet sibling — it hides at `opacity-0` until its
 * row is hovered. This one is always on screen, so it is `ghost` by default:
 * transparent, taking a background only under the pointer. A permanent border
 * and fill would make a toolbar of these read as a row of loud chips beside the
 * quiet icons they sit with.
 *
 * `label` is required and drives both `aria-label` and `title`, because the
 * icon carries no text of its own. `children` is an optional short adornment
 * beside the icon — a format ("CSV"), a count, a caret — for the case where
 * several of these sit side by side and the icon alone cannot tell them apart.
 */
type IconActionShape = {
    /** The icon to render. A node, so this package stays icon-library-agnostic. */
    icon: ReactNode;
    /** Accessible name — drives both `aria-label` and `title`. Required. */
    label: string;
    /**
     * Tooltip text replacing `label`'s, when there is something extra to say —
     * most often *why* the action is unavailable. The accessible name stays
     * `label`, because a disabled control must still say what it is: swapping the
     * name for the reason leaves a button called "No jobs completed yet".
     */
    hint?: string;
    /** Optional short adornment beside the icon: a format, a count, a caret. */
    children?: ReactNode;
    /** Tint the icon on hover — for actions that take something away. */
    tone?: 'default' | 'danger';
};
interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label' | 'title'>, IconActionShape {
    /** Swaps the icon for a spinner and blocks further clicks while work is in flight. */
    busy?: boolean;
    variant?: ButtonProps['variant'];
    size?: ButtonProps['size'];
}
/**
 * An icon action the page performs itself.
 *
 * @param props - `icon` and `label` are required; `busy` swaps in a spinner.
 * @returns The button.
 */
declare const IconButton: react.ForwardRefExoticComponent<IconButtonProps & react.RefAttributes<HTMLButtonElement>>;
interface IconLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'aria-label' | 'title'>, IconActionShape {
    /** Where the link points. */
    href: string;
    variant?: ButtonProps['variant'];
    size?: ButtonProps['size'];
}
/**
 * An icon action the browser performs — a file the server streams is an anchor,
 * not a button, so it carries the same shell over an `<a>`.
 *
 * @param props - `icon`, `label` and `href` are required.
 * @returns The link, styled as the button it mirrors.
 */
declare const IconLink: react.ForwardRefExoticComponent<IconLinkProps & react.RefAttributes<HTMLAnchorElement>>;

interface CycleButtonOption<V extends string> {
    /** The value this option selects. */
    value: V;
    /** Its drawing. Each option needs its own — the icon is the only visible state. */
    icon: ReactNode;
    /** Names the value; joined to `name` for the accessible name and the tooltip. */
    label: string;
}
interface CycleButtonProps<V extends string> extends Omit<IconButtonProps, 'icon' | 'label' | 'onClick' | 'children' | 'busy' | 'name' | 'value' | 'onChange'> {
    /** The setting's name — the constant half of "Name: Value". */
    name: string;
    /** The values, in the order the button steps through them. */
    options: readonly CycleButtonOption<V>[];
    /** The selected value. Controlled — the caller owns the step. */
    value: V;
    /** Called with the next value in the run, wrapping at the end. */
    onChange: (next: V) => void;
}
/**
 * One icon button that steps through a short run of values.
 *
 * The shape `ThemeToggle` already had, exported so an app stops reaching for a
 * dropdown: for a setting with three or four values that is changed rarely and
 * sits in a row of 32px icons, a labelled `SelectMenu` is a lot of furniture,
 * and it reads as a different *kind* of control than the toggles beside it.
 *
 * Each value draws its own icon, never one icon tinted — a state legible only
 * on hover is a state people leave set wrong — and the accessible name and
 * tooltip read "Name: Value", so what is selected reaches a screen reader and
 * the pointer alike. That is why the name does *not* say what the next click
 * does, unlike `DisclosureButton`: this control has a persistent value.
 *
 * Reach for it only when every value has a drawing someone can tell apart.
 * A binary on/off is `IconButton` with `aria-pressed` and a two-icon state
 * pair; a labelled choice is `ToggleButton`; more than about four values, or a
 * form row, is `SelectMenu`, which can be read without clicking through it.
 *
 * @param props - `name`, `options`, `value` and `onChange`; the rest go to `IconButton`.
 * @returns The button, drawn as the current value.
 */
declare function CycleButton<V extends string>({ name, options, value, onChange, ...props }: CycleButtonProps<V>): react.JSX.Element;

interface HoverIconActionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label' | 'title'> {
    /** The glyph to render. Passed as a node so the design system stays icon-library-agnostic. */
    icon: ReactNode;
    /** Accessible name — drives both `aria-label` and `title`. Required (there is no text child). */
    label: string;
}
/**
 * A ghost, square icon button that stays visually quiet until needed: it is
 * `opacity-0` until an ancestor marked `.group` is hovered or focus-within, or
 * the button itself receives keyboard focus. The consumer owns the `.group`
 * marker and the button's positioning.
 */
declare const HoverIconAction: react.ForwardRefExoticComponent<HoverIconActionProps & react.RefAttributes<HTMLButtonElement>>;

interface DisclosureTextProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-expanded' | 'aria-controls'> {
    /** Whether the section this opens is open. Drives `aria-expanded`. */
    expanded: boolean;
    /** `id` of the element this reveals, wired to `aria-controls`. */
    controls?: string;
    /** The words the user clicks. They are the control's accessible name, so they say what opens. */
    children: ReactNode;
}
/**
 * Show or hide what these words stand for: the steps behind a chat answer,
 * the code one step ran.
 *
 * The words are the button, with no chevron beside them. A line of this kind
 * sits inside running text, where a caret at the far edge would be a second
 * control for one gesture and a second tab stop. It takes the surrounding
 * colour (usually muted), brightens to the foreground on hover, and draws the
 * focus ring around the words. `aria-expanded` carries the state; the name
 * stays the words, which do not swap with it.
 *
 * Use {@link DisclosureButton} instead where the row has a title of its own
 * and the control sits at its far edge: a card, a report section, a search hit.
 *
 * @param props - `expanded` is required; `controls` names the revealed element.
 * @returns The disclosure, drawn as its text.
 */
declare const DisclosureText: react.ForwardRefExoticComponent<DisclosureTextProps & react.RefAttributes<HTMLButtonElement>>;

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
type ActionButtonProps = Omit<IconButtonProps, 'icon' | 'tone'>;
type ActionLinkProps = Omit<IconLinkProps, 'icon' | 'tone'>;
/**
 * Save a file the page builds itself.
 *
 * @param props - `label` names the action; `children` may carry a format.
 * @returns The download button.
 */
declare const DownloadButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
/**
 * Save a file the server streams. Sets `download` so the browser saves the
 * response instead of navigating to it; pass `download="name.ext"` to name it.
 *
 * @param props - `label` names the action; `href` is the streaming endpoint.
 * @returns The download link.
 */
declare const DownloadLink: react.ForwardRefExoticComponent<ActionLinkProps & react.RefAttributes<HTMLAnchorElement>>;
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
declare const NewButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
/**
 * Take something out of a list, a selection, or a view.
 *
 * @param props - `label` names what is being removed.
 * @returns The remove button.
 */
declare const RemoveButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
/**
 * Destroy stored data.
 *
 * @param props - `label` names what is being deleted.
 * @returns The delete button.
 */
declare const DeleteButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const MoveUpButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
/**
 * Move an item one place toward the bottom of a list.
 *
 * @param props - `label` names what moves.
 * @returns The move-down button.
 */
declare const MoveDownButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const SendButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const AttachButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const MicButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
/**
 * Run the search the neighbouring field describes.
 *
 * @param props - `label` names the action; pass `type="submit"` inside a form.
 * @returns The search button.
 */
declare const SearchButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const RefreshButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const PlayButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const UndoButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const StopButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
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
declare const ScrollToBottomButton: react.ForwardRefExoticComponent<ActionButtonProps & react.RefAttributes<HTMLButtonElement>>;
interface DisclosureButtonProps extends ActionButtonProps {
    /** Whether the section this controls is open. Drives the rotation and `aria-expanded`. */
    expanded: boolean;
    /** `id` of the element this reveals, wired to `aria-controls`. */
    controls?: string;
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
declare const DisclosureButton: react.ForwardRefExoticComponent<DisclosureButtonProps & react.RefAttributes<HTMLButtonElement>>;

type IconProps = SVGProps<SVGSVGElement>;
/**
 * Save a file to the machine.
 *
 * Deliberately the conventional arrow-into-a-tray and nothing cleverer: this is
 * the icon that has to be understood without a label, on first sight, by
 * someone who has never opened the app before.
 */
declare const DownloadIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Bring one more into being: a chat, a report, a row.
 *
 * The same two strokes {@link XIcon} draws on the diagonal, which is why the
 * angle has to stay square — tilted, an invitation to add reads as an offer to
 * take away.
 */
declare const PlusIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/** Take this out of the list, the selection, or the view. Nothing is destroyed. */
declare const XIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/** Destroy stored data. Reserved for what does not come back. */
declare const TrashIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/** Disclosure caret. Rotate it with a class rather than swapping the icon. */
declare const ChevronDownIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/** The up caret — a sort ascending, or a move toward the top of a list. */
declare const ChevronUpIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Sortable, but not currently sorted.
 *
 * Both directions at once, so a column header can advertise that it *can* sort
 * without claiming a direction it does not have.
 */
declare const ChevronsUpDownIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/** Something needs attention but nothing has failed outright. */
declare const WarningIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Context, offered rather than demanded.
 *
 * Deliberately {@link WarningIcon}'s stack inverted — dot above, bar below — so
 * the two read as one family and differ only where it matters: the triangle
 * interrupts, the circle does not.
 */
declare const InfoIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * How this app is used: opens its user guide.
 *
 * {@link InfoIcon}'s circle with a question in it. That one marks a note the
 * page is already showing; this one is a control the user asks with.
 */
declare const HelpIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * It worked, it passed, it is already in.
 *
 * The pass half of a pair whose fail half is {@link XIcon} — the two get read
 * side by side as one status vocabulary, so they must keep the same stroke
 * weight and optical size or a run's outcome starts depending on which marker
 * it drew.
 */
declare const CheckIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * This link leaves — a new tab, or the app entirely.
 *
 * The arrow escaping the frame is the whole message, so it belongs beside the
 * label rather than replacing it: unlike a row action, a link that opens
 * elsewhere still needs to say *where* it goes.
 */
declare const ExternalLinkIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Time *taken*, not time of day.
 *
 * A dial with a crown, deliberately not a clock face: this marks a duration —
 * how long a run has been going, or how long it took — and a clock beside a
 * counter reads as a timestamp instead.
 */
declare const StopwatchIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * A report — a page of written findings.
 *
 * Drawn as a sheet with a folded corner and two lines of text, because a report
 * in these apps is a *document being assembled*, not a chart or a clipboard: the
 * lines say it holds prose someone wrote, and the fold says it is one page of
 * it. It is the only page *with lines*: {@link FileIcon} is the same sheet left
 * blank, so a file of any content cannot be mistaken for a report.
 */
declare const ReportIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * The same report, with this artifact already in it.
 *
 * The pair exists because "add to report" is a *toggle* that carries no text:
 * one drawing pressed and unpressed would leave its two states to be told apart
 * by a background tint alone. So the page stays exactly where it is and only
 * its contents change — the lines become a tick — which reads as the sheet
 * being filled rather than swapped for a different icon.
 *
 * The tick is part of a composite drawing, sized to sit inside the page;
 * {@link CheckIcon} remains the system's one standalone checkmark.
 */
declare const ReportCheckIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Send the message that has been typed.
 *
 * The paper plane every chat composer uses — a triangle with the fold line
 * that turns it from an arrowhead into a sheet in flight. Drawn rather than
 * borrowed from an arrow because the two say different things: an arrow points
 * somewhere, this one leaves.
 */
declare const SendIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Search whatever the surrounding field takes as its query.
 *
 * A magnifier, and deliberately nothing cleverer: like {@link DownloadIcon} it
 * has to be understood on first sight, without a label, by someone who has
 * never opened the app.
 */
declare const SearchIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Rebuild something already on screen.
 *
 * **Two** arcs chasing each other, each with its own arrowhead — not one
 * circular arrow. A single arrow curving back on itself is the undo/revert
 * drawing; the closed pair is what reads as *again*. The gaps between them are
 * what leaves room for the heads, so an arc that swept the full circle would
 * cost the icon its meaning rather than tidy it.
 */
declare const RefreshIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Back to where this page was reached from.
 *
 * A full arrow rather than a chevron: a chevron is a disclosure or a step
 * within a list, and this leaves the page. It sits beside its label — a link
 * that goes back still has to say what it goes back to.
 */
declare const ArrowLeftIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Down to the end of what is on screen: the latest message of a chat.
 *
 * {@link ArrowLeftIcon} turned, with its shaft, rather than
 * {@link ChevronDownIcon}: a chevron says something unfolds, and this only
 * travels to what is already there.
 */
declare const ArrowDownIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Reasoning mode, off.
 *
 * A brain in outline: two lobes meeting at a fissure. It is the glyph chat
 * products have converged on for "let the model think before answering", so it
 * is read without a label — which a label-less toggle needs. Drawn as two
 * mirrored lobes rather than a single blob because the fissure is what stops a
 * rounded outline from reading as a cloud or a thought bubble.
 */
declare const BrainIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * The same brain, with reasoning switched on.
 *
 * The second *state* pair in the set, after {@link ReportIcon} /
 * {@link ReportCheckIcon}, and for the same reason: "reasoning on/off" is a
 * toggle that carries no text, so one drawing pressed and unpressed would leave
 * its two states to a background tint alone. The outline stays exactly where it
 * is and a spark appears inside it — the head lighting up, not a different
 * icon. The idle drawing's fissure gives way to the spark so the two do not
 * fight over the same few pixels.
 */
declare const BrainActiveIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Start or open playback of a recording.
 *
 * A right-pointing triangle, closed with `z` — the one drawing every media
 * surface has agreed on, so it needs no label to be understood. Drawn as a
 * path on the shared stroke like the rest of the set, never the `▶` character,
 * which arrives in whatever font the machine falls back to and carries emoji
 * presentation on some platforms.
 *
 * It is deliberately not a chevron — that is disclosure or a step within a
 * list, see {@link ChevronDownIcon} — and not {@link SendIcon}'s plane, which
 * is the other closed triangle-ish shape in the set and can sit a few pixels
 * away in the same toolbar.
 */
declare const PlayIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Every source at once — the whole corpus, whatever it is made of.
 *
 * Stacked sheets seen edge-on: the drawing says "all of these together", which
 * is what distinguishes it from the two icons it cycles with. It is not a
 * document ({@link DocumentsIcon} is a page with a corner) and not a picture —
 * it is the union, so it must not look like either half.
 */
declare const LayersIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * The written documents — a stack of pages, not one page.
 *
 * Deliberately not {@link ReportIcon}: that is a single sheet *with lines*, one
 * document someone is assembling. This is a page with a second behind it, which
 * reads as the corpus rather than a particular file. The two can appear in the
 * same app, so the second sheet is what keeps them apart at 16px.
 */
declare const DocumentsIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Stored imagery — pictures, keyframes, scanned figures.
 *
 * The framed sun-over-a-hill every file browser and editor draws for an image,
 * so it needs no label. Kept literal on purpose: a camera would say "take a
 * photo" and a gallery grid would say "browse", where this one names a *kind of
 * source*.
 */
declare const ImageIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * One file, whatever is in it.
 *
 * {@link ReportIcon}'s sheet and fold with nothing written on it, because this
 * names a file by being a file: a spreadsheet, a PDF, a note, anything that is
 * not a picture, a clip or a recording. The blank page is what keeps it apart
 * from {@link ReportIcon}, whose lines say someone wrote the contents, and from
 * {@link DocumentsIcon}, whose second sheet says the whole corpus.
 */
declare const FileIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * A clip — a strip of frames.
 *
 * {@link ImageIcon}'s frame with a rail down each side and perforations in the
 * margins outside the rails, which is what film looks like at 16px and what a
 * still does not have. Deliberately not {@link PlayIcon}: that triangle is the
 * *action* of opening a recording, where this names a *kind of file*, and the
 * two can sit in one row.
 */
declare const VideoIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * A recording — a waveform.
 *
 * Five open bars of different heights, the drawing every audio file and voice
 * note wears, so it needs no label. Deliberately not {@link MicIcon}: the
 * capsule on its stand *starts* dictation, where this names a *kind of file*
 * already made. Open strokes with no capsule and no arc are what keep the two
 * apart in the one composer.
 */
declare const AudioIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * A stated purpose — the label every request goes out with.
 *
 * A tag tied on, rather than a note or a clipboard: what it marks is not a
 * document of its own but something attached to everything else the user
 * does, and a tag is the drawing that says "this travels with it". The eyelet
 * is what keeps the outline from reading as an arrow at 16px.
 */
declare const TagIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Go back to the state before the last change.
 *
 * One arrow hooking back on itself, counter-clockwise. {@link RefreshIcon}'s
 * closed pair of arcs means *again*; a single arrow turning back means *undo*,
 * so the two stay distinct even at 16px.
 */
declare const UndoIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Stop what is running.
 *
 * The filled square every transport control draws for stop. Filled rather than
 * outlined so it does not read as an empty checkbox, and drawn as a path so it
 * renders as geometry like the rest of the set.
 */
declare const StopIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Add a file to what is about to be sent.
 *
 * A paperclip, drawn as the one bent wire it is: three bends, two at the head
 * and one at the foot, and nothing closed. That is what keeps it from reading
 * as a page ({@link ReportIcon}) or a tag ({@link TagIcon}) in the same
 * composer row.
 */
declare const PaperclipIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Speak instead of type.
 *
 * The upright capsule on its stand, the drawing every dictation control has
 * agreed on. The closed capsule is the microphone itself; the open arc under
 * it, the stem and the foot are what stop it reading as a pill. It starts
 * dictation and nothing else — a recording is ended with {@link StopIcon}, so
 * this drawing never has to say "recording" or "stop".
 */
declare const MicIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * More actions on the thing this sits on: rename, delete, share.
 *
 * Three dots side by side, the drawing every list row's action menu has agreed
 * on. It says "there is more here", not "this opens": a section that unfolds is
 * {@link ChevronDownIcon} under `DisclosureButton`, and a trigger that names
 * what it opens carries the chevron beside its label. Each dot is a circle of
 * radius 1 under the set's 2px stroke, so it reads as a solid dot at 16px
 * rather than a speck, as `WarningIcon`'s point would.
 */
declare const MoreIcon: ({ className, ...props }: IconProps) => react.JSX.Element;
/**
 * Change this thing in place: rename a chat, edit a title.
 *
 * A pencil laid on the diagonal, tip down-left, with the band that holds the
 * eraser drawn across it. The band is what keeps the outline from reading as a
 * bare slash or as {@link SendIcon}'s plane at 16px.
 */
declare const PencilIcon: ({ className, ...props }: IconProps) => react.JSX.Element;

interface CopyButtonProps extends Omit<ButtonProps, 'children' | 'onClick' | 'aria-label' | 'title'> {
    /** Text written to the clipboard on click. */
    text: string;
    /** Accessible label in the idle state. */
    label?: string;
    /** Accessible label shown briefly after a successful copy. */
    copiedLabel?: string;
    /** How long the copied state persists before reverting, in milliseconds. */
    resetDelayMs?: number;
}
/**
 * Icon-only button that copies `text` to the clipboard and briefly swaps to a
 * check glyph for confirmation. The visible affordance is an icon; the label is
 * exposed to assistive tech via `aria-label`/`title`.
 */
declare const CopyButton: react.ForwardRefExoticComponent<CopyButtonProps & react.RefAttributes<HTMLButtonElement>>;

interface FileLike {
    name: string;
    size?: number;
    /** Path within a dropped/picked directory (browsers set this on `File`);
     *  identity falls back to `name` when absent. */
    webkitRelativePath?: string;
}
/**
 * Append `incoming` to `existing`, skipping any file already present and
 * preserving the existing order. Use in a file-input "add" handler so
 * re-selecting the same file never produces duplicate rows.
 *
 * Identity is `webkitRelativePath || name` plus `size`: folder uploads carry a
 * path, so two genuinely different files that share a name and byte length in
 * different subfolders stay distinct instead of one silently vanishing.
 */
declare function mergeFiles<T extends FileLike>(existing: T[], incoming: T[]): T[];
interface FileListLabels {
    /** Summary count text. Default: `n => `${n} file${n === 1 ? '' : 's'}``. */
    files?: (count: number) => string;
    /** Header "Clear all" action label. Default: `'Clear all'`. */
    clearAll?: string;
    /** Remove verb; used as the row aria-label `${remove} ${name}`. Default: `'Remove'`. */
    remove?: string;
}
interface FileListProps {
    /** Files to display. A `File[]` satisfies `FileLike[]` and may be passed directly. */
    files: FileLike[];
    /** Per-row remove handler. Omit to render read-only rows (no remove control). */
    onRemove?: (index: number) => void;
    /** Header "Clear all" handler. Omit to hide the action. */
    onClear?: () => void;
    /** Localized label overrides; English defaults are used when absent. */
    labels?: FileListLabels;
    /** Extra classes merged onto the outer panel. */
    className?: string;
}
/**
 * A self-contained panel that displays a list of selected files: a pinned
 * summary header (count + total size + optional "Clear all") over a
 * height-capped, internally-scrolling body of numbered rows. Each row shows an
 * index, the (truncated) filename, its humanized size, and — when `onRemove`
 * is provided — a hover/focus-revealed remove control.
 *
 * Renders nothing when `files` is empty, so callers need no length guard.
 * Stable row keys assume `files` is deduped by name+size (see `mergeFiles`).
 */
declare function FileList({ files, onRemove, onClear, labels, className }: FileListProps): react.JSX.Element | null;
declare namespace FileList {
    var displayName: string;
}

interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Tile heading, an accent `h2` (or `h3` via `titleLevel`) on the card's header row. */
    title?: ReactNode;
    /** Muted line under the title. */
    caption?: ReactNode;
    /** Quiet controls on the right of the header row (icon actions). */
    actions?: ReactNode;
    /** `id` on the heading, for a region that names itself with `aria-labelledby`. */
    titleId?: string;
    /** Heading level of `title`; `2` by default. */
    titleLevel?: 2 | 3;
    /** Interactive tiles signal affordance with a hover-accent border. */
    interactive?: boolean;
}
declare const Card: react.ForwardRefExoticComponent<CardProps & react.RefAttributes<HTMLDivElement>>;

declare const Input: react.ForwardRefExoticComponent<InputHTMLAttributes<HTMLInputElement> & react.RefAttributes<HTMLInputElement>>;

/**
 * A native `<select>` in the package's box.
 *
 * @deprecated Prefer `<SelectMenu variant="field" />`, which wears this same
 * box and adds the things a native popup cannot be given: rows that follow the
 * app's accent, headings for grouped options, and a popup that is not sized by
 * the trigger's font. Kept for the one case it still wins — a real form
 * control that submits with the form around it.
 */
declare const Select: react.ForwardRefExoticComponent<SelectHTMLAttributes<HTMLSelectElement> & react.RefAttributes<HTMLSelectElement>>;

interface SelectMenuOption {
    /** Handed back to `onChange`. Unique within `options`. */
    value: string;
    /**
     * The only text the user reads — on the closed trigger and on the row.
     *
     * Deliberately one string rather than a label plus a hint slot: a second slot
     * needs its own alignment, truncation and reading order, and the counts and
     * owners callers want there are part of what the operator reads as the *name*
     * of the thing. Compose it: `` `${title} (${count})` ``.
     */
    label: string;
    /** Rendered and announced, but not choosable. The arrows step over it. */
    disabled?: boolean;
    /**
     * Puts this option under a named heading — the `<optgroup>` a native
     * `<select>` would give you.
     *
     * Purely a rendering concern: headings are not options, so they take no
     * index, no id and no place in the keyboard's world. Options sharing a group
     * must be **adjacent** — this never sorts, so a repeated name after a gap
     * draws a second heading, which is the caller's ordering shown faithfully.
     * Empty is no group at all.
     */
    group?: string;
}
interface SelectMenuProps {
    /** The list to choose from. Empty renders {@link SelectMenuProps.emptyLabel}. */
    options: SelectMenuOption[];
    /** The chosen `value`, or `null` for "nothing chosen yet". */
    value: string | null;
    /**
     * Called with the chosen `value` — never the label, and never `null`. There
     * is no un-choosing: a placeholder is a state you leave, not one you return
     * to, matching a native `<select>` whose placeholder option is disabled.
     */
    onChange: (value: string) => void;
    /**
     * Accessible name for the trigger and the list. Required: the trigger's
     * visible text is a data value, so it cannot serve as a stable name.
     */
    label: string;
    /** Trigger text while `value` matches nothing. */
    placeholder?: string;
    /** Trigger text while `options` is empty. Falls back to `placeholder`. */
    emptyLabel?: string;
    /** Which edge the panel hangs from. `'start'` = left, `'end'` = right. */
    align?: 'start' | 'end';
    /** Classes for the positioning wrapper — width and margins. Never `text-*`. */
    className?: string;
    /** Classes for the trigger. This is where a `text-2xl font-semibold` goes. */
    triggerClassName?: string;
    /** Blocks the control entirely — distinct from having nothing to offer. */
    disabled?: boolean;
    /**
     * `'inline'` (the default) is the bare trigger: transparent, unboxed, sized
     * by whatever `triggerClassName` says. `'field'` wears `Input`'s box, for a
     * picker standing in a form row beside real inputs.
     */
    variant?: 'inline' | 'field';
}
/**
 * Pick one item from a list, with the trigger showing the current choice.
 *
 * **The federation's picker.** `Select` — a bare native `<select>` — is
 * deprecated in its favour, because a native popup is OS chrome: it ignores the
 * app's accent, cannot show a chosen row as chosen in the app's own terms, and
 * inherits the trigger's font size, so a `<select>` styled as a page title at
 * `text-2xl` opens a 24px list that covers the header it sits in. Here the
 * panel is a *sibling* of the trigger and declares `text-sm` on itself, so the
 * caller sizes the trigger text freely and the list is unaffected.
 * `variant="field"` puts that same picker in `Input`'s box for a form row.
 *
 * What a native select still has that this does not: a touch picker, and
 * participation in form submission. Reach past this only for those.
 *
 * Options are data rather than `children`: this component owns the active
 * index, the option ids, `aria-selected` and the empty state, all of which need
 * the list itself — and a `children` API would let a caller drop a `<div>`
 * inside `role="listbox"`, a break it could not police.
 *
 * Keyboard, all of it landing on the trigger because focus never leaves it:
 * `ArrowDown`/`ArrowUp`/`Enter`/`Space` open (Down from the top, Up from the
 * bottom, both preferring the current value); the arrows then move the active
 * row and **clamp** at the ends rather than wrapping, so holding a key lands
 * somewhere deterministic and `Home`/`End` still mean something;
 * `Enter`/`Space` commit; `Escape` closes without committing; `Tab` closes and
 * moves on.
 *
 * Focus stays on the trigger via `aria-activedescendant` rather than roving
 * `tabIndex`. Moving real focus into the panel would make every close path
 * responsible for putting it back, and each missed path strands focus on the
 * body; it also breaks `Tab`, which from a focused row would skip past the
 * trigger. The price is that the browser scrolls nothing for us, so the active
 * row is scrolled into view by hand below.
 *
 * Type-ahead is implemented: printable keys build a word that resets after half
 * a second, a repeated letter steps through the run of options sharing it, and
 * an `Intl.Collator` at base sensitivity means `u` finds "Übergabe" in a German
 * catalog. The scan wraps where the arrows clamp — the arrows are a step and
 * have ends, a search is a lookup and has none. `Space` therefore commits only
 * on an empty buffer; mid-word it is a space, because half these catalogs are
 * two-word names. Typing on a *closed* picker changes the value where it
 * stands, as a native select does.
 */
declare function SelectMenu({ options, value, onChange, label, placeholder, emptyLabel, align, className, triggerClassName, disabled, variant, }: SelectMenuProps): react.JSX.Element;
declare namespace SelectMenu {
    var displayName: string;
}

/** What {@link MenuProps.trigger} must spread onto its button. */
interface MenuTriggerProps {
    ref: Ref<HTMLButtonElement>;
    id: string;
    'aria-haspopup': 'menu';
    'aria-expanded': boolean;
    'aria-controls': string | undefined;
    onClick: () => void;
    onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}
/** Handed to a render-prop body so it can dismiss the menu itself. */
interface MenuRenderContext {
    /** Close the panel and return focus to the trigger. */
    close: () => void;
}
interface MenuProps {
    /**
     * Renders the button that opens the menu. **Spread the props last** — they
     * carry the ref and the `aria-*`/handler wiring, and a caller's own `id` or
     * `onClick` placed after them would silently win.
     */
    trigger: (props: MenuTriggerProps) => ReactNode;
    /**
     * The `MenuItem`s, or a function when the body needs to dismiss the menu on
     * its own — a confirmation step that replaces the items with a question.
     */
    children: ReactNode | ((context: MenuRenderContext) => ReactNode);
    /** Accessible name for the panel. Defaults to the trigger's own name. */
    label?: string;
    /** Which edge the panel hangs from. `'start'` = left, `'end'` = right. */
    align?: 'start' | 'end';
    /** Classes for the positioning wrapper. */
    className?: string;
    /** Classes for the panel — width overrides. */
    panelClassName?: string;
    /**
     * Fires on every open and close, whatever caused it. This is where a body
     * with its own state resets it, so a menu never reopens mid-confirmation.
     */
    onOpenChange?: (open: boolean) => void;
}
interface MenuItemBase {
    children: ReactNode;
    /**
     * A glyph before the text, from the shared set (`PencilIcon` for rename,
     * `TrashIcon` for delete). It is `currentColor`, so a `danger` row's icon is
     * tinted with it.
     */
    icon?: ReactNode;
    /**
     * Rendered and announced, but not choosable — `aria-disabled`, never the
     * `disabled` attribute, because a disabled button shows no tooltip and
     * {@link MenuItemBase.hint} is usually the reason it is unavailable.
     */
    disabled?: boolean;
    /** `'danger'` tints the row at rest: destructive rows are told apart before the pointer arrives. */
    tone?: 'default' | 'danger';
    /** Tooltip — most often why the item is unavailable. */
    hint?: string;
    /** Default `true`. `false` keeps the panel open, for an item that opens a second step. */
    closeOnSelect?: boolean;
    className?: string;
}
type MenuItemProps = (MenuItemBase & {
    onSelect: () => void;
    href?: never;
    download?: never;
    target?: never;
    rel?: never;
}) | (MenuItemBase & {
    /** Renders an `<a>`, so the browser's own download and popup handling applies. */
    href: string;
    download?: boolean | string;
    target?: '_blank';
    rel?: string;
    onSelect?: () => void;
});
/**
 * One row of a {@link Menu} — a button that does something, or a link the
 * browser follows.
 *
 * @param props - `onSelect` or `href`; `disabled`, `tone`, `hint` and
 *   `closeOnSelect` adjust the row.
 * @returns The menu item.
 */
declare function MenuItem({ children, icon, disabled, tone, hint, closeOnSelect, className, ...rest }: MenuItemProps): react.JSX.Element;
declare namespace MenuItem {
    var displayName: string;
}
/**
 * A button that opens a list of actions.
 *
 * The action-menu companion to `SelectMenu`: same panel, same rows, but the
 * items *do* things rather than name a value, so this is the WAI-ARIA
 * menu-button pattern — `role="menu"` with real focus roving between
 * `role="menuitem"` rows, not `SelectMenu`'s `aria-activedescendant`. Three
 * things force real focus here: a `role="menu"` is not a descendant of the
 * trigger, so it cannot be an active descendant of it; a link item must be a
 * genuinely focused `<a>` for Enter to run the browser's own download and
 * popup handling; and a confirmation body holds arbitrary buttons that
 * `aria-activedescendant` cannot address. The price is that every close path
 * owes the trigger its focus back, which is what `close(restoreFocus)` is.
 *
 * Keyboard: `↓`/`↑`/`Enter`/`Space` open (Down from the top, Up from the
 * bottom) · `↓`/`↑` move and **clamp** at the ends, matching `SelectMenu` ·
 * `Home`/`End` jump · `Enter`/`Space` choose · `Esc` closes and restores focus
 * · `Tab` closes and moves on.
 *
 * A pointer-open focuses the panel itself and marks no row, as the menus of
 * chat apps do; from there `↓`/`Home` go to the first row and `↑`/`End` to the
 * last. A keyboard-open lands on a row straight away.
 *
 * Escape is handled here rather than on `document`, so one press dismisses one
 * layer — this menu, not also the dialog holding it. An app that listens for
 * Escape on `document` itself will still see it.
 *
 * @param props - `trigger` renders the button; `children` are the items.
 * @returns The menu.
 */
declare function Menu({ trigger, children, label, align, className, panelClassName, onOpenChange, }: MenuProps): react.JSX.Element;
declare namespace Menu {
    var displayName: string;
}

declare const badge: (props?: ({
    variant?: "danger" | "accent" | "neutral" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BadgeProps extends HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badge> {
}
declare function Badge({ className, variant, ...props }: BadgeProps): react.JSX.Element;

interface SpinnerProps {
    className?: string;
    label?: string;
}
declare function Spinner({ className, label }: SpinnerProps): react.JSX.Element;

/**
 * The states a queued unit of work can be in.
 *
 * Deliberately five and no more: apps name their statuses differently
 * (`queued`/`pending`, `completed`/`complete`/`done`), so callers map their own
 * union onto this one and the drawing stays the same across the federation.
 */
type StatusIconStatus = 'idle' | 'running' | 'done' | 'failed' | 'cancelled';
interface StatusIconProps {
    /** Which state to draw. */
    status: StatusIconStatus;
    /**
     * Accessible name and tooltip — the caller's own translated wording
     * ("Queued", "Läuft", "Abgeschlossen"). Required: the marker carries no text,
     * so this is the only thing a screen reader or a hovering pointer gets.
     */
    label: string;
    /** Sizing and colour overrides, applied last. */
    className?: string;
}
/**
 * The state of one job, task or upload, drawn rather than spelled out.
 *
 * A row of these is read down a list at a glance, which a column of words is
 * not — and the words are the part that changes length per language, pushing
 * the controls beside them around. The label is not lost: it becomes the
 * accessible name and the tooltip, so the wording still reaches a screen reader
 * and a hovering pointer.
 *
 * The vocabulary is the set's existing status pair plus the stopwatch —
 * `CheckIcon` and `XIcon` are already read as pass/fail, and `StopwatchIcon`
 * already means time taken, so nothing new is invented here. `failed` and
 * `cancelled` share the cross and differ by tint: one is an error the user
 * should look at, the other is a thing they themselves stopped.
 *
 * `running` is the `Spinner`, not an icon — motion is what says "still going",
 * and a static drawing for it would be indistinguishable from `idle` at a
 * glance. It keeps the spinner's own `role="status"`, so assistive tech
 * announces it as live rather than as an image.
 *
 * @param props - `status` picks the drawing; `label` names it.
 * @returns The status marker.
 */
declare function StatusIcon({ status, label, className }: StatusIconProps): react.JSX.Element;

declare const banner: (props?: ({
    variant?: "danger" | "info" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BannerProps extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof banner> {
}
declare function Banner({ className, variant, ...props }: BannerProps): react.JSX.Element;

interface DividerProps extends HTMLAttributes<HTMLDivElement> {
    /** Words set between the two rules. Omit them for a plain rule. */
    children?: ReactNode;
}
/**
 * A boundary within a list or a thread that the user should notice, with or
 * without words: where a summary of earlier messages ends, where new entries
 * begin.
 *
 * Without `children` it is one thin rule and a horizontal `separator`. With
 * them it is the words between two rules, and it carries no role of its own:
 * the rules are decoration, and the words (or a control placed in them) say
 * what the boundary is. The rules keep at least 24px, so a long label wraps
 * rather than pushing them out.
 *
 * Use a {@link Card} or a heading for a section of a page, not for a boundary.
 *
 * @param props - Any `div` attribute; `className` is merged last.
 * @returns The rule, or the labelled rule.
 */
declare function Divider({ className, children, ...props }: DividerProps): react.JSX.Element;

interface ChatComposerProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    /** Actions before the text: attach, dictate. */
    start?: ReactNode;
    /** Actions after the text: options, then send or stop. */
    end?: ReactNode;
    /** Classes for the pill around the text and the actions; `className` styles the textarea. */
    boxClassName?: string;
}
/**
 * A chat's message box: one rounded pill holding the actions and the text.
 *
 * The text starts on one line and grows upward as it is written, up to a cap,
 * then scrolls; the actions stay on the bottom line. Buttons inside the pill
 * are drawn round. The ref is the textarea's, and every textarea prop
 * (`value`, `onChange`, `onKeyDown`, `aria-label`, `placeholder`, …) goes to it.
 * Wrap it in the `<form>` that sends, and keep what sits above or below it
 * (chips of attached files, notes, errors) outside.
 */
declare const ChatComposer: react.ForwardRefExoticComponent<ChatComposerProps & react.RefAttributes<HTMLTextAreaElement>>;

type UserBubbleProps = HTMLAttributes<HTMLDivElement>;
/**
 * One message the user wrote, set apart from the answers: right-aligned, in the
 * app's accent with white text (`bg-bubble`, `text-bubble-foreground`).
 *
 * The bubble is as wide as its text, up to 85% of the column. What goes in it
 * (the text, chips of attached files) and any data attributes are the caller's;
 * something drawn inside reads on the accent with `bubble-foreground` at low
 * opacity, e.g. `border-bubble-foreground/30 bg-bubble-foreground/15`.
 */
declare function UserBubble({ className, ...props }: UserBubbleProps): react.JSX.Element;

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
 * `scrollToBottom('instant')` jumps, for what the app does itself: a message
 * sent while scrolled up, or another chat shown in the same element.
 *
 * @param dep - Changes whenever content is appended (the turns array, say).
 * @returns `ref` and `onScroll` for the scrollable element, `atBottom`, and
 *   `scrollToBottom`.
 */
declare function useStickToBottom<T extends HTMLElement>(dep: unknown): {
    ref: react.RefObject<T | null>;
    onScroll: () => void;
    atBottom: boolean;
    scrollToBottom: (behavior?: "smooth" | "instant") => void;
};

type AttachmentKind = 'image' | 'document' | 'video' | 'audio';
type AttachmentTileStatus = 'uploading' | 'processing' | 'ready' | 'failed' | 'expired';
interface AttachmentTileProps {
    /** The file's name: the tile's accessible name, and its tooltip. */
    name: string;
    /** What the file is. Decides the tile's shape and its drawing. */
    kind: AttachmentKind;
    /** Where the file is in its life. `ready` shows no marker. */
    status: AttachmentTileStatus;
    /** A picture of the file, drawn only when `kind` is `image` and `status` is not `expired`. */
    thumbnailUrl?: string;
    /** What to say under the name on a non-image tile: "2.4 MB", "24 slides", "01:12". */
    detail?: string;
    /** A short caution about a ready file ("Very long: read only in parts"). Shown only while `status` is `ready`. */
    warning?: string;
    /** The status marker's text. Defaults to Uploading, Processing, Failed or Expired. */
    statusLabel?: string;
    /** Opens the file. The face is a `<button>` only when this is set. */
    onOpen?: () => void;
    /** Takes the file out. Renders the remove button. */
    onRemove?: () => void;
    /** The remove button's label. Defaults to `Remove ${name}`. */
    removeLabel?: string;
    /** `sm` for a composer's row, `md` for a message's grid. Defaults to `sm`. */
    size?: 'sm' | 'md';
    /** Merged onto the root, last. */
    className?: string;
}
/**
 * An attached file in a chat: its picture, or its drawn kind, and where it is.
 *
 * An image shows its `thumbnailUrl` as a square cover. Every other kind is a
 * row of its drawing, the name and a `detail`, and ignores the URL. While a file
 * is `uploading` or `processing` a spinner marks it; `failed` is drawn with the
 * warning sign and a red border, and `expired` shows the drawing with a badge in
 * place of the picture, which is gone by then. Without a URL, or when the
 * picture does not load, an image falls back to its drawing. At `sm` an expired
 * image is drawn as a row, like every other kind, so its badge reads whole; at
 * `md` it keeps the square.
 *
 * The face and the remove button are siblings, never nested: a button inside a
 * button is invalid, and the remove action must be its own stop in the tab
 * order that never opens the file. The face is a `<button>` only when `onOpen`
 * is set, so the face of a tile that opens nothing is not focusable (its remove
 * button still is).
 *
 * A failure is drawn with the warning sign, not the cross. The cross in the corner is
 * the remove action, and two crosses on one tile would mean two things. It is
 * small (20px drawn, a 12px cross, a 24px target) and, where a pointer can hover,
 * shows only while the pointer is over the tile or the keyboard's focus is in it,
 * so a row of files reads as files; on a touch screen, which cannot hover, it
 * always shows. It stays its own stop in the tab order, and shows as soon as the
 * keyboard reaches it.
 *
 * A `warning` is a caution about a file that works: "Very long: read only in
 * parts". It shows only while the tile is `ready`: a failed or expired tile has
 * its own marker, and a busy tile's warning waits until it is ready, so the two
 * never stack. A blank warning counts as none. It is tinted `warning`, not
 * `danger`, and the border stays as it was, since nothing has failed. A row
 * gives it a third line under the detail, cut with an ellipsis and whole in its
 * tooltip, so keep it short: about 20 characters fit an `sm` row. A square has
 * no room for a line and the picture must stay clear, so it draws the sign alone
 * in the bottom-left corner, away from the remove cross. Its text is the tooltip
 * and, for a screen reader, part of the description; a sighted user sees it only
 * on hover, so it must carry nothing essential.
 *
 * The caller makes, owns and revokes the thumbnail's object URL; the tile
 * fetches nothing. Put tiles above `ChatComposer`'s pill, not inside it: its
 * `[&_button]:rounded-full` would round the face.
 *
 * @param props - `name`, `kind` and `status` are required.
 * @returns The tile.
 */
declare function AttachmentTile({ name, kind, status, thumbnailUrl, detail, warning, statusLabel, onOpen, onRemove, removeLabel, size, className, }: AttachmentTileProps): ReactElement;
declare namespace AttachmentTile {
    var displayName: string;
}

interface ImageLightboxProps {
    /** Whether the picture is shown. While false the component renders nothing. */
    open: boolean;
    /** The picture: an object URL or a data URL. The caller makes, owns and revokes it. */
    src: string;
    /** What the picture is: the image's `alt` and the dialog's accessible name. */
    alt: string;
    /** Called for every request to close: Close, Escape, a click beside the picture. */
    onClose: () => void;
    /** The Close button's label, in the app's language. */
    closeLabel: string;
    /** Renders a download link to this address, in place of the download button. */
    downloadHref?: string;
    /**
     * The link's `download` attribute. An object URL would save under a random
     * name, so say the file's own. Without it the link still downloads.
     */
    downloadName?: string;
    /** The download control's label. Defaults to `Download`. */
    downloadLabel?: string;
    /** Renders a download button, for a file the page builds itself. Ignored with `downloadHref`. */
    onDownload?: () => void;
}
/**
 * One picture at full view, in a modal dialog.
 *
 * A native modal `<dialog>` rather than a hand-rolled overlay: the browser makes
 * the rest of the page inert and puts the dialog in the top layer, above any
 * stacking context the page sits in. It fills the viewport on the page's own
 * tokens, so the light and dark themes follow, and the picture is contained: it
 * shrinks to fit and never crops or upscales past its size.
 *
 * Focus starts on Close and goes back to whatever held it, the tile that opened
 * the picture, when the dialog closes or unmounts. Escape, focus and the Tab
 * trap are handled here by hand and not left to the browser: happy-dom does not
 * implement them, and a browser's Tab can leave a dialog for its own chrome.
 * Escape and a click beside the picture close it; a click on the picture does not.
 *
 * Its events stop at the dialog. It is portalled to the body, but React still
 * bubbles its events through the caller's ancestors, so without this an Escape
 * or a click would also reach the menu, row or panel around the lightbox. One
 * press closes one layer, as in `Menu` and `PurposeBar`.
 *
 * `src` is an object URL (or a data URL) the caller makes, owns and revokes; the
 * lightbox fetches nothing. The caller owns `open`: it is false until a tile's
 * `onOpen` sets it, and `onClose` should clear it.
 *
 * @param props - `open`, `src`, `alt`, `onClose` and `closeLabel` are required;
 *   `downloadHref` with `downloadName` adds a download link, `onDownload` a button.
 * @returns The dialog while `open`, otherwise nothing.
 */
declare function ImageLightbox({ open, ...props }: ImageLightboxProps): ReactElement | null;
declare namespace ImageLightbox {
    var displayName: string;
}

interface HelpDialogProps {
    /** The guide's name: the button's label and tooltip, and the dialog's heading. */
    title?: string;
    /** The Close button's label. */
    closeLabel?: string;
    /** The location hash that stands for the open guide, `#` included. */
    hash?: string;
    /** The guide: plain headings (from `h2`), paragraphs, lists and tables. The dialog styles them. */
    children: ReactNode;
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
declare function HelpDialog({ title, closeLabel, hash, children, }: HelpDialogProps): react.JSX.Element;
declare namespace HelpDialog {
    var displayName: string;
}

interface ContextMeterProps {
    /** How much is used, as a fraction from 0 to 1. Clamped to [0, 1]; NaN is 0. */
    value: number;
    /** The accessible name and the tooltip, in the app's language: "about 62 % of the context used". */
    label: string;
    /** The fraction from which the meter warns. Defaults to 0.8. */
    warnAt?: number;
    /** Merged onto the root, last. */
    className?: string;
}
/**
 * How much of a budget is used, such as a chat's context, as a small ring that
 * fills clockwise from the top.
 *
 * The number lives only in `label`, never in the drawing: the app words it and
 * rounds it in its own language, with its own "about", and the ring holds no
 * text that a translation or a font could change. The normal arc is muted, not
 * the accent, because the ring is a reading and not a control; from `warnAt` it
 * turns to the warning colour.
 *
 * A screen reader reads `label` as the meter's name, then the whole percent as
 * its value: "about 62 % of the context used, meter, 62". There is no
 * `aria-valuetext`, because a second copy of the label as the value would be
 * spoken twice.
 *
 * The level is decided on the value, not on the rounded percent, so an app that
 * shows a note from the same value and the same threshold agrees with the ring:
 * 0.799 reads as 80 and is still below 0.8. A value above 1 (an estimate over
 * its budget) draws a full ring, and a missing number (`NaN`) is 0. Nothing
 * that rounds to 0 draws an arc, so a round-capped dot never shows for an empty
 * budget.
 *
 * It has no transition and no animation: the ring is read, not watched, so
 * `prefers-reduced-motion` has nothing to turn off.
 */
declare function ContextMeter({ value, label, warnAt, className, }: ContextMeterProps): ReactElement;
declare namespace ContextMeter {
    var displayName: string;
}

interface PageHeaderProps extends HTMLAttributes<HTMLElement> {
    /** Route title — exactly one PageHeader (one h1) per route. */
    title: string;
    /** One-line muted subtitle under the title. */
    caption?: string;
    /**
     * Quiet icon actions on the title row, right-aligned — never a filled
     * button (see components.md § Where actions go).
     */
    actions?: ReactNode;
}
declare function PageHeader({ title, caption, actions, className, ...props }: PageHeaderProps): react.JSX.Element;

interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Section heading. Omit for a caption-only row, e.g. a list's count. */
    title?: ReactNode;
    /** Muted line under the title, or the row's only text when there is no title. */
    caption?: ReactNode;
    /** Quiet controls on the right: icon actions, or a `ghost sm` button where no icon fits. */
    actions?: ReactNode;
    /** `2` (default) for a card or section, `3` for a subsection inside one. */
    level?: 2 | 3;
    /** `id` on the heading, so a region can name itself with `aria-labelledby`. */
    titleId?: string;
}
/**
 * The one header row every block uses: title and caption on the left, the
 * block's actions on the right.
 *
 * Actions stay right-aligned when the row wraps on a narrow screen (`ml-auto`).
 * Filled buttons do not belong here — a block's commit actions go in an
 * `ActionBar` at its foot. Renders a `<div>`, never `<header>`: outside `<main>`
 * a `<header>` becomes a banner landmark, which the app chrome already owns.
 *
 * @param props - `title`, `caption`, `actions`, `level` and `titleId`, plus div props.
 * @returns The header row, or nothing when every slot is empty.
 */
declare function SectionHeader({ title, caption, actions, level, titleId, className, ...props }: SectionHeaderProps): react.JSX.Element | null;

/**
 * The foot of a block: the actions that commit its work — submit, apply,
 * discard, start.
 *
 * Runs the block's full width and shares it evenly, so the buttons line up
 * with the edges of what they act on instead of trailing off to one side.
 * Order the children with the primary last; the rest are `secondary`, never
 * `ghost`, which reads as plain text in a row of buttons. A label too long for
 * its share wraps the bar rather than being squeezed. Each child must be the
 * button itself (or a fragment of them), since the sizing applies to direct
 * children.
 *
 * @param props - The buttons, plus div props.
 * @returns The action bar.
 */
declare const ActionBar: react.ForwardRefExoticComponent<HTMLAttributes<HTMLDivElement> & react.RefAttributes<HTMLDivElement>>;

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
    /** The one labelled primary action that creates the block's first item. */
    action?: ReactNode;
}
/**
 * What a block shows while it has nothing in it: a short message, centred in
 * a dashed box, and at most one labelled action that says what it will make.
 *
 * Use it only where empty can actually happen; a view that is never empty
 * needs no placeholder.
 *
 * @param props - `children` is the message; `action` the call to action.
 * @returns The empty state.
 */
declare function EmptyState({ action, className, children, ...props }: EmptyStateProps): react.JSX.Element;

interface AppHeaderProps extends HTMLAttributes<HTMLElement> {
    /** App display name, rendered next to the home link. */
    title: string;
    /** Signed-in user; block is omitted entirely when absent (e.g. standalone dev). */
    user?: string;
    /** App version, rendered muted next to the title; omitted entirely when absent. */
    version?: string;
    /** Portal URL; the gateway serves the portal at the origin root. */
    homeHref?: string;
    /** i18n hook for the home link text. */
    homeLabel?: string;
    /** i18n hook for the toggle's accessible names, keyed by mode. */
    themeLabels?: {
        system: string;
        light: string;
        dark: string;
    };
    /** Controls for the right-hand group, placed first in it — where a `PurposeBar` goes. */
    actions?: ReactNode;
}
declare function AppHeader({ title, user, version, homeHref, homeLabel, themeLabels, actions, className, ...props }: AppHeaderProps): react.JSX.Element;

interface ThemeToggleLabels {
    system: string;
    light: string;
    dark: string;
}

interface UserMenuProps {
    /** Signed-in user name (from the trusted X-Auth-User header). */
    user: string;
    /** Gateway logout endpoint. */
    signOutHref?: string;
    /** i18n hooks. */
    signOutLabel?: string;
    menuLabel?: string;
}
/**
 * Identity and sign-out, in the app chrome's top right.
 *
 * A thin arrangement of {@link Menu}: the keyboard map, the focus handling and
 * the dismissal all live there, so the header's menu and an app's own action
 * menus cannot drift apart. Signing out also clears every purpose stated in
 * this tab (`clearAllPurposes`).
 *
 * @param props - `user` names the signed-in account.
 * @returns The account menu.
 */
declare function UserMenu({ user, signOutHref, signOutLabel, menuLabel, }: UserMenuProps): react.JSX.Element;

declare const SIDEBAR_STORAGE_KEY = "infra-ui-sidebar";
interface AppShellProps {
    /** App display name in the chrome header. */
    title: string;
    version?: string;
    /** Signed-in user; UserMenu is omitted entirely when absent. */
    user?: string;
    homeHref?: string;
    homeLabel?: string;
    themeLabels?: ThemeToggleLabels;
    signOutHref?: string;
    signOutLabel?: string;
    /** Sidebar content; omit for header-only apps (Nextext, translator). */
    sidebar?: ReactNode;
    /**
     * Controls for the header's right-hand group, placed before the theme
     * toggle — where an app mounts its `PurposeBar`.
     */
    headerActions?: ReactNode;
    /**
     * The app's user guide, a `HelpDialog`. A slot of its own, right before the
     * theme toggle, so the question mark is in the same place in every app.
     */
    help?: ReactNode;
    sidebarToggleLabel?: string;
    children: ReactNode;
}
declare function AppShell({ title, version, user, homeHref, homeLabel, themeLabels, signOutHref, signOutLabel, sidebar, headerActions, help, sidebarToggleLabel, children, }: AppShellProps): react.JSX.Element;
declare function SidebarGroup({ label, children }: {
    label?: string;
    children: ReactNode;
}): react.JSX.Element;

interface ForceGraphNode {
    id: string;
    label: string;
    /** Style-map key; also shown in the legend. */
    kind: string;
    /** Relative size weight (≥1); mapped to radius by sqrt scale. */
    size?: number;
}
interface ForceGraphEdge {
    source: string;
    target: string;
    kind: string;
    /** Draw an arrowhead source → target. */
    directed?: boolean;
    /** Stroke-width weight (≥1). */
    weight?: number;
}
interface ForceGraphNodeStyle {
    /** SVG fill for the node circle (hex/rgb — consumer-supplied palette). */
    color: string;
    /** SVG fill for the node label text; defaults to `color`. Pick a lighter
     *  variant when `color` is too dark to read as text. */
    labelColor?: string;
}
interface ForceGraphEdgeStyle {
    dashed?: boolean;
    /** 0–1 stroke opacity when not dimmed (default 0.6). */
    opacity?: number;
}
interface ForceGraphExpandAction {
    id: string;
    label: string;
}
interface ForceGraphHandle {
    /** Live layout snapshot (id → x/y) of every currently-visible node, e.g. for baking a layout into an export. */
    getPositions(): Record<string, {
        x: number;
        y: number;
    }>;
}
interface ForceGraphLabels {
    minEdges: string;
    edgeLength: string;
    zoom: string;
    reset: string;
    fit: string;
    expandSelected: string;
    removeSelected: string;
    /** Rendered when >1 node is selected; the literal `{n}` is replaced with the count. */
    removeSelectedMany: string;
    maximize: string;
    minimize: string;
}
interface ForceGraphProps {
    nodes: ForceGraphNode[];
    edges: ForceGraphEdge[];
    nodeStyles: Record<string, ForceGraphNodeStyle>;
    edgeStyles?: Record<string, ForceGraphEdgeStyle>;
    /** Controlled selection set. */
    selectedIds?: string[];
    /** Called with the full new selection set on every selection mutation:
     *  click ([id]), shift+click toggle, marquee (union with previous), or
     *  background click ([]). */
    onSelectionChange?: (ids: string[]) => void;
    /** When set and exactly one node is selected, shows an Expand button and
     *  double-click expands. Superseded by `expandActions` when that prop is
     *  also supplied with `onExpandAction` (see below) — `expandActions` wins. */
    onExpandNode?: (id: string) => void;
    /** Node id currently being expanded (renders its Expand button, or all
     *  action chips, disabled). */
    expandingId?: string | null;
    /** Multiple named expand choices for the single selected node. When
     *  non-empty AND `onExpandAction` is set AND exactly one node is selected,
     *  renders one chip per action instead of the single `onExpandNode` Expand
     *  button — `onExpandNode`'s button is not rendered even if also supplied.
     *  Double-click also fires the FIRST action instead of `onExpandNode`. */
    expandActions?: ForceGraphExpandAction[];
    /** Fired when an expand-action chip is clicked, or on double-click (with
     *  the first action) when `expandActions` is active: `(actionId, nodeId)`. */
    onExpandAction?: (actionId: string, nodeId: string) => void;
    /** When set, selection shows a Remove button and Backspace/Delete removes
     *  the whole selected set (ignored while focus is in a text input). */
    onDeleteNodes?: (ids: string[]) => void;
    /** Status line above the canvas; consumer formats counts + hints. */
    statusText?: string;
    /** Legend entries; omit to hide the legend. */
    legend?: Array<{
        kind: string;
        label: string;
    }>;
    /** Control captions — consumer passes translated strings; en defaults built in. */
    labels?: Partial<ForceGraphLabels>;
    /** Canvas height class when not maximized (default 'h-[60vh]'). */
    heightClassName?: string;
    className?: string;
    /** Imperative access to the live layout, e.g. for exports. */
    apiRef?: React.Ref<ForceGraphHandle>;
}
/**
 * Interactive, force-directed graph primitive. Nodes are draggable (with
 * collision), the canvas zooms (wheel) and pans (background drag), a click
 * replaces the selection with a single node, shift+click toggles a node
 * in/out of a multi-node selection, shift+drag on the background marquee-
 * selects every node inside the drawn rectangle, a double-click (or the
 * Expand button, shown only for a single selected node) requests expansion,
 * and layouts merge incrementally — nodes already on screen keep their
 * position when the data set grows, instead of the whole graph re-seeding.
 * Rendering is plain SVG over the dependency-free {@link createForceSimulation}
 * layout.
 *
 * `nodes`/`edges` feed the simulation-building `useMemo` directly, so callers
 * must pass referentially stable arrays per logical data change (memoize the
 * mapper output on the API payload) — a fresh array identity every render
 * rebuilds and reseeds the simulation on every frame.
 */
declare function ForceGraph({ nodes, edges, nodeStyles, edgeStyles, selectedIds, onSelectionChange, onExpandNode, expandingId, expandActions, onExpandAction, onDeleteNodes, statusText, legend, labels, heightClassName, className, apiRef }: ForceGraphProps): react.JSX.Element;

/**
 * Client-side export of a `ForceGraph`-shaped graph — JSON, GraphML, and a
 * self-contained interactive HTML snapshot.
 *
 * Pure, no React, no network calls. Feed these directly with the
 * `{nodes, edges}` shape `ForceGraph` consumes — id/label/kind (nodes) and
 * source/target/kind/weight/directed (edges) — so this module needs no
 * per-app knowledge of node/edge shape.
 */

/**
 * Pretty-printed (2-space) JSON passthrough of `{nodes, edges}`.
 */
declare function toGraphJson(nodes: ForceGraphNode[], edges: ForceGraphEdge[]): string;
/**
 * Serialize a `{nodes, edges}` graph as GraphML (Gephi/yEd-compatible).
 *
 * Declares `<key>` attrs for node `label`/`kind` (string) and edge `kind`
 * (string) / `weight` (double). `edgedefault` is `"undirected"`; individual
 * edges carry `directed="true"` when the source edge does. All attribute
 * and text values are XML-escaped since labels are user-derived data.
 */
declare function toGraphML(nodes: ForceGraphNode[], edges: ForceGraphEdge[]): string;
interface Point {
    x: number;
    y: number;
}
interface GraphHtmlExportOptions {
    title: string;
    nodes: ForceGraphNode[];
    edges: ForceGraphEdge[];
    positions: Record<string, Point>;
    nodeStyles: Record<string, {
        color: string;
    }>;
    edgeStyles?: Record<string, {
        dashed?: boolean;
        opacity?: number;
    }>;
    legend?: {
        kind: string;
        label: string;
    }[];
}
/**
 * Render a single self-contained, "interactive-lite" HTML document: a dark
 * page embedding an inline SVG snapshot of the graph with the layout baked
 * from `positions`, plus a small vanilla-JS pan/zoom script.
 *
 * No external requests of any kind — everything (CSS, JS, graph data) is
 * inlined. No physics, no fetch, no node expansion: this is a static export
 * of what the user was already looking at, not a live client.
 */
declare function toGraphHtml(opts: GraphHtmlExportOptions): string;
/**
 * Trigger a client-side download of `text` as `filename` via a transient
 * Blob object URL — no backend round-trip.
 *
 * Defers URL.revokeObjectURL() via setTimeout(..., 0) to ensure the download
 * dispatch completes before the URL is revoked (older browsers may drop the
 * download if the URL is revoked too eagerly).
 */
declare function downloadText(filename: string, text: string, mimeType: string): void;

declare const THEME_STORAGE_KEY = "infra-ui-theme";
type ThemeMode = 'light' | 'dark' | 'system';
/**
 * Owns the federation theme contract: localStorage `infra-ui-theme`
 * ('light' | 'dark'; absent = follow the OS), mirrored to `data-theme`
 * on <html>. Nothing else may touch the key or the attribute.
 *
 * Uses a shared module-level store so all instances within a tab sync immediately.
 */
declare function useTheme(): {
    mode: ThemeMode;
    resolved: "light" | "dark";
    cycle: () => void;
};

/**
 * The stated purpose: a case reference and/or a short reason that a user
 * states once and every API request of an app then carries, so a backend that
 * keeps an audit trail can record why data was looked at.
 *
 * Framework-agnostic on purpose: a plain fetch wrapper reads it with
 * {@link purposeHeaders} or {@link withPurpose}, React reads it with
 * `usePurpose`, and `PurposeBar` is where the user states it.
 *
 * The wire format is the backend's — `parse_purpose_header` in the shared
 * audit runtime (`nos-tromo/.github`, `configs/audit/audit_runtime.py`): the
 * `application/x-www-form-urlencoded` serialization of up to two fields,
 * `case_ref` and `reason`, in the {@link PURPOSE_HEADER} request header. This
 * module produces exactly that and refuses anything the parser would reject,
 * so a stored purpose can never turn a request into a `400`.
 */
/** Request header carrying the caller's stated purpose. */
declare const PURPOSE_HEADER = "X-Audit-Purpose";
/** Response status for "this request needs a stated purpose" (428 Precondition Required). */
declare const PURPOSE_REQUIRED_STATUS = 428;
/** Longest accepted field once trimmed, in characters — Unicode code points, as the backend counts. */
declare const MAX_PURPOSE_FIELD = 256;
/** Longest accepted header value, in characters. */
declare const MAX_PURPOSE_HEADER = 4096;
/** A stated purpose. Both fields are trimmed, and at least one is non-empty. */
interface Purpose {
    /** A case or file reference; empty when not given. */
    readonly caseRef: string;
    /** A short justification; empty when not given. */
    readonly reason: string;
}
/** A purpose as a caller hands it in: either field may be missing, blank or untrimmed. */
interface PurposeInput {
    caseRef?: string | null;
    reason?: string | null;
}
/** Why one field cannot be sent: it is too long, or it holds control characters. */
type PurposeFieldError = 'length' | 'control';
/**
 * What is wrong with a purpose, per field. `header` means both fields are
 * acceptable on their own but encode to a header longer than
 * {@link MAX_PURPOSE_HEADER}; it is reported only once neither field has an
 * error of its own.
 */
interface PurposeErrors {
    caseRef?: PurposeFieldError;
    reason?: PurposeFieldError;
    header?: 'length';
}
/** Thrown by {@link setPurpose} for a purpose the backend would reject. */
declare class PurposeError extends Error {
    /** The problems {@link validatePurpose} found. */
    readonly errors: PurposeErrors;
    constructor(errors: PurposeErrors);
}
/**
 * Whether a purpose is stated: at least one field is non-blank.
 *
 * @param input - The purpose to check; `null` is not stated.
 * @returns `true` when a case reference or a reason is given.
 */
declare function isPurposeStated(input: PurposeInput | null | undefined): boolean;
/**
 * Encode a purpose as the {@link PURPOSE_HEADER} value.
 *
 * Each field is trimmed and a blank one is left out, so a purpose with neither
 * field yields `''` — send no header at all then. The result is what
 * `new URLSearchParams([['case_ref', …], ['reason', …]]).toString()` produces:
 * pure ASCII, with spaces as `+` and everything else outside `*-._` and the
 * alphanumerics percent-encoded as UTF-8.
 *
 * @param input - The purpose to encode.
 * @returns The header value, e.g. `case_ref=AZ-12&reason=Pr%C3%BCfung+des+Hinweises`.
 */
declare function encodePurpose(input: PurposeInput): string;
/**
 * Check a purpose against the backend's rules, so the dialog and an app's own
 * code share one rule set.
 *
 * A blank purpose is valid — it is simply not stated ({@link isPurposeStated}).
 *
 * @param input - The purpose to check, before or after trimming.
 * @returns The problems found, or `null` when the purpose can be sent.
 */
declare function validatePurpose(input: PurposeInput): PurposeErrors | null;
/**
 * The purpose stated in this app.
 *
 * The same object is returned until the purpose changes, so it can serve as a
 * snapshot for `useSyncExternalStore`.
 *
 * @param scope - The app's scope, e.g. `"chorus"`.
 * @returns The stated purpose, or `null` when none is stated.
 */
declare function getPurpose(scope: string): Purpose | null;
/**
 * State the purpose for an app, persist it for the browser tab's session and
 * tell every subscriber. A blank purpose clears it.
 *
 * Also answers a pending {@link requestPurpose}: whatever is stated now is
 * what the waiting request is retried with.
 *
 * @param scope - The app's scope, e.g. `"chorus"`.
 * @param input - The new purpose; `null` or blank clears it.
 * @returns The purpose now stated, trimmed, or `null` when it was cleared.
 * @throws {PurposeError} If the purpose breaks the backend's rules
 *   ({@link validatePurpose}); the stored purpose is then left as it was.
 */
declare function setPurpose(scope: string, input: PurposeInput | null): Purpose | null;
/**
 * Clear the purpose stated for an app. A pending {@link requestPurpose}
 * resolves with `null`.
 *
 * @param scope - The app's scope.
 */
declare function clearPurpose(scope: string): void;
/**
 * Clear the purpose of every app in this browser tab — what signing out does.
 *
 * The apps share one origin behind the gateway, so their stored purposes sit
 * side by side in the same `sessionStorage`; this removes all of them, not
 * only the scopes this page has read.
 */
declare function clearAllPurposes(): void;
/**
 * Be told whenever an app's purpose changes.
 *
 * @param scope - The app's scope.
 * @param listener - Called with the new purpose, or `null` once cleared.
 * @returns A function that unsubscribes.
 */
declare function subscribePurpose(scope: string, listener: (purpose: Purpose | null) => void): () => void;
/**
 * The headers a request needs for the purpose stated in this app — spread
 * them into a `fetch` call's `headers`.
 *
 * @param scope - The app's scope.
 * @returns `{ 'X-Audit-Purpose': … }`, or `{}` when no purpose is stated.
 */
declare function purposeHeaders(scope: string): Record<string, string>;
/**
 * Ask the user for a purpose — what a fetch wrapper does after a
 * {@link PURPOSE_REQUIRED_STATUS} response.
 *
 * Opens the editor of the `PurposeBar` mounted for this scope. Requests made
 * while one is pending share it, so a burst of `428`s opens one dialog, not
 * several.
 *
 * @param scope - The app's scope.
 * @returns A promise of the purpose the user saved — retry the request with it
 *   — or of `null` when they cancelled or no `PurposeBar` is mounted to ask
 *   with, in which case the request should fail as it is.
 */
declare function requestPurpose(scope: string): Promise<Purpose | null>;
/**
 * Send a request with the purpose stated in this app; on a `428`, ask for a
 * purpose and send it once more.
 *
 * `send` performs the request with the given headers merged into its own, and
 * may run twice — so it must build its body afresh each time (a string or
 * `FormData`, never an already-consumed stream).
 *
 * @param scope - The app's scope.
 * @param send - Performs the request with these headers added.
 * @returns The response — the original `428` when the user declined to state
 *   a purpose, so the caller's usual error handling applies.
 */
declare function withPurpose<R extends {
    status: number;
}>(scope: string, send: (headers: Record<string, string>) => Promise<R>): Promise<R>;

interface UsePurposeResult {
    /** The stated purpose, or `null` when none is stated. */
    purpose: Purpose | null;
    /** {@link setPurpose} for this scope: validates, stores and broadcasts; blank clears. */
    setPurpose: (input: PurposeInput | null) => Purpose | null;
    /** {@link clearPurpose} for this scope. */
    clearPurpose: () => void;
}
/**
 * The purpose stated in this app, kept current.
 *
 * A view over the module store, so a purpose set from a plain fetch wrapper,
 * a `PurposeBar` or another component re-renders every reader of the scope.
 *
 * @param scope - The app's scope, e.g. `"chorus"`.
 * @returns The current purpose and the two scope-bound setters.
 */
declare function usePurpose(scope: string): UsePurposeResult;

interface PurposeBarLabels {
    /** Names the purpose in the bar and its accessible name ("Purpose: …"). */
    purpose: string;
    /** The bar when no purpose is stated. */
    empty: string;
    /** The bar when no purpose is stated and the app requires one. */
    required: string;
    /** The dialog's title. */
    title: string;
    /** The dialog's line on what a stated purpose does. */
    description: string;
    /** The dialog's note when a request is waiting for a purpose. */
    requested: string;
    /** The case-reference field. */
    caseRef: string;
    /** The reason field. */
    reason: string;
    save: string;
    cancel: string;
    /** Removes the stated purpose; shown only while one is stated. */
    clear: string;
    /** A field is too long. The literal `{max}` is replaced with the limit. */
    errorLength: string;
    /** A field holds a line break, tab or other control character. */
    errorControl: string;
    /** Both fields are within their limit but too long to send together. */
    errorHeader: string;
    /** Saving no purpose where one is needed. */
    errorEmpty: string;
}
interface PurposeBarProps {
    /**
     * The app this purpose belongs to — `"chorus"`, `"docint"`, … It keys the
     * stored purpose and routes {@link requestPurpose}, so pass the same string
     * the app's fetch wrapper uses.
     */
    scope: string;
    /**
     * The app's backend refuses some requests without a stated purpose: the
     * empty bar becomes a warning, and saving a blank purpose is refused.
     */
    required?: boolean;
    /** Localized strings; English defaults fill any not given. */
    labels?: Partial<PurposeBarLabels>;
    /** Classes for the bar's button — margins, width. */
    className?: string;
}
/**
 * The purpose stated in this app, shown in the header, and the dialog that
 * states it.
 *
 * The bar is one compact button sized for `AppShell`'s `headerActions` slot:
 * the purpose when one is stated, a dashed "No purpose stated" when not, and a
 * warning when the app `required`s one. It opens a modal `<dialog>` with the
 * two fields, validated inline against the backend's rules. The dialog is
 * also what {@link requestPurpose} opens after a `428`, so a request that
 * needs a purpose can wait for the user to state one and then be retried.
 *
 * A native modal dialog rather than a hand-rolled overlay: the browser makes
 * the rest of the page inert and puts the dialog in the top layer, above any
 * stacking context the header sits in. Focus moves to the first field on
 * open and back to whatever held it on close — the bar, or the control whose
 * request asked. Escape and Cancel discard the edit; Enter in a field saves.
 * The scrim does not dismiss it, so a stray click never loses what was typed.
 *
 * @param props - `scope` names the app; `required`, `labels` and `className`
 *   adjust it.
 * @returns The bar, plus the dialog while it is open.
 */
declare function PurposeBar({ scope, required, labels, className }: PurposeBarProps): react.JSX.Element;
declare namespace PurposeBar {
    var displayName: string;
}

export { ActionBar, AppHeader, type AppHeaderProps, AppShell, type AppShellProps, ArrowDownIcon, ArrowLeftIcon, AttachButton, type AttachmentKind, AttachmentTile, type AttachmentTileProps, type AttachmentTileStatus, AudioIcon, Badge, type BadgeProps, Banner, type BannerProps, BrainActiveIcon, BrainIcon, Button, type ButtonProps, Card, type CardProps, ChatComposer, type ChatComposerProps, CheckIcon, ChevronDownIcon, ChevronUpIcon, ChevronsUpDownIcon, ContextMeter, type ContextMeterProps, CopyButton, type CopyButtonProps, CycleButton, type CycleButtonOption, type CycleButtonProps, DeleteButton, DisclosureButton, type DisclosureButtonProps, DisclosureText, type DisclosureTextProps, Divider, type DividerProps, DocumentsIcon, DownloadButton, DownloadIcon, DownloadLink, EmptyState, type EmptyStateProps, ExternalLinkIcon, FileIcon, type FileLike, FileList, type FileListLabels, type FileListProps, ForceGraph, type ForceGraphEdge, type ForceGraphEdgeStyle, type ForceGraphExpandAction, type ForceGraphHandle, type ForceGraphLabels, type ForceGraphNode, type ForceGraphNodeStyle, type ForceGraphProps, type GraphHtmlExportOptions, HelpDialog, type HelpDialogProps, HelpIcon, HoverIconAction, type HoverIconActionProps, IconButton, type IconButtonProps, IconLink, type IconLinkProps, type IconProps, ImageIcon, ImageLightbox, type ImageLightboxProps, InfoIcon, Input, LayersIcon, MAX_PURPOSE_FIELD, MAX_PURPOSE_HEADER, Menu, MenuItem, type MenuItemProps, type MenuProps, type MenuRenderContext, type MenuTriggerProps, MicButton, MicIcon, MoreIcon, MoveDownButton, MoveUpButton, NewButton, PURPOSE_HEADER, PURPOSE_REQUIRED_STATUS, PageHeader, type PageHeaderProps, PaperclipIcon, PencilIcon, PlayButton, PlayIcon, PlusIcon, type Purpose, PurposeBar, type PurposeBarLabels, type PurposeBarProps, PurposeError, type PurposeErrors, type PurposeFieldError, type PurposeInput, RefreshButton, RefreshIcon, RemoveButton, ReportCheckIcon, ReportIcon, SIDEBAR_STORAGE_KEY, ScrollToBottomButton, SearchButton, SearchIcon, SectionHeader, type SectionHeaderProps, Select, SelectMenu, type SelectMenuOption, type SelectMenuProps, SendButton, SendIcon, SidebarGroup, Spinner, type SpinnerProps, StatusIcon, type StatusIconProps, type StatusIconStatus, StopButton, StopIcon, StopwatchIcon, THEME_STORAGE_KEY, TagIcon, type ThemeMode, type ThemeToggleLabels, ToggleButton, type ToggleButtonProps, TrashIcon, UndoButton, UndoIcon, type UsePurposeResult, UserBubble, type UserBubbleProps, UserMenu, type UserMenuProps, VideoIcon, WarningIcon, XIcon, clearAllPurposes, clearPurpose, cn, downloadText, encodePurpose, getPurpose, isPurposeStated, mergeFiles, purposeHeaders, requestPurpose, setPurpose, subscribePurpose, toGraphHtml, toGraphJson, toGraphML, usePurpose, useStickToBottom, useTheme, validatePurpose, withPurpose };
