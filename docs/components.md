# Component reference

Props, keyboard maps and worked examples for the things that need more than a
one-line description: `AppShell`, `SelectMenu`, `Menu`, where actions go
(`SectionHeader`, `ActionBar`, `EmptyState`), the icon actions, the chat
composer and user bubble, the way back to a chat's latest message, the divider, the context meter, the attachment tiles and the image
lightbox, the user guide, `ForceGraph` and `PurposeBar`. The other primitives take a prop or two and are listed, with what
each is for, in the top-level [README](../README.md#primitives), which also
carries the install and the Tailwind wiring; this file is the detail behind it.
Why the icons are drawn rather than typed, and what each named action means, is
in [icon-policy.md](icon-policy.md).

## AppShell

The app-wide chrome — collapsible sidebar, home link, theme toggle, and
`UserMenu` — wraps every route's content. Sidebar sections are composed from
`SidebarGroup`; apps without a sidebar (Nextext, translator) omit the `sidebar`
prop entirely for a header-only shell.

```tsx
<AppShell
  title="kitchen-sink"
  version={appVersion}
  user="jane.doe"
  sidebar={
    <SidebarGroup label="Sections">
      <a
        className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted"
        href="#primitives"
      >
        Primitives
      </a>
    </SidebarGroup>
  }
>
  <div className="p-8">
    <PageHeader title="Primitives" caption="Every exported component, both themes" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card title="Documents" interactive>
        1,284
      </Card>
      <Card title="Chunks">48,102</Card>
    </div>
  </div>
</AppShell>
```

`version` is the _consuming app's_ own version string, not `@infra/ui`'s — the
apps read it from their config endpoint and pass it through (see
`frontend/src/layout/Shell.tsx` in docint). Omit the prop and the
chrome renders no version at all.

`headerActions` puts controls of the app's own into the header's right-hand
group, before the theme toggle and the account menu — it is where
[`PurposeBar`](#purposebar) goes. The slot takes the spacer's place and has no
width of its own: it gets only the room the chrome leaves over, so a long
purpose truncates into it instead of squeezing the title or the toggles.
`AppHeader` has the same slot as `actions`.

`help` takes the app's user guide, a [`HelpDialog`](#helpdialog). It is a slot
of its own, right before the theme toggle, so the question mark is in the same
place in every app, whatever `headerActions` holds.

The shell fills the viewport and the page never scrolls past it (v0.28.1): its
root is `relative overflow-clip`, so an absolutely positioned element with no
positioned ancestor (an `sr-only` label, say) is cut off at the shell instead
of stretching the document. Clipped is still lost from view, though, so give a
scroller holding such elements `relative`: they then stay inside it and scroll
with its content.

## SelectMenu

The federation's value picker, and the reason `Select` is deprecated. A native
`<select>`'s popup is OS chrome: it ignores `--app-accent`, it cannot mark the
chosen row in the app's own terms, and it inherits the control's font size — a
`<select>` sized as a page title at `text-2xl` opens a 24px popup that covers
the header. `SelectMenu`'s panel is a sibling of the trigger and declares
`text-sm` on itself. What a native select still has and this does not: a touch
picker, and participation in form submission.

Two shapes. `variant="inline"` (the default) is the bare trigger — transparent
and unboxed, sized by `triggerClassName`, for a page title or a control sitting
in a line of text. `variant="field"` wears `Input`'s box (`h-10`, bordered,
`bg-background`) for a form row, and opens a panel at least as wide as the
field. Everything else is identical.

```tsx
<SelectMenu
  label="Select report"
  options={reports.map((r) => ({ value: String(r.id), label: `${r.title} (${r.item_count})` }))}
  value={activeId != null ? String(activeId) : null}
  onChange={(v) => setActiveId(Number(v))}
  placeholder="Choose a report…"
  emptyLabel="No reports yet."
  className="min-w-0 max-w-[40rem]"
  triggerClassName="text-2xl font-semibold"
/>
```

`className` styles the positioning wrapper (width, margins); `triggerClassName`
styles the button. **Font size belongs on `triggerClassName`** — the panel
restates `text-sm` regardless, so a `text-*` on the wrapper is a lie about what
it does.

`onChange` is called with the `value`, never the label, and never with `null`:
there is no un-choosing, which is what a native `<select>` with a disabled
placeholder option also gives you. An empty `options` renders `emptyLabel` on the
trigger and opens nothing, so "nothing to pick" stays where a native select put
it — the closed control's own text.

Grouped options carry a `group`, which draws an `<optgroup>`-style heading over
the run that shares it:

```tsx
options={[
  { value: 'own:transcripts', label: 'transcripts' },
  { value: 'a:archive', label: 'archive', group: 'a.beispiel' },
  { value: 'a:notes', label: 'field-notes', group: 'a.beispiel' },
]}
```

Options sharing a group must be **adjacent** — nothing is sorted, so a repeated
name after a gap draws a second heading. Headings are not options: they take no
index and no id, so the arrows, `Home`/`End` and the type-ahead step over them
without knowing they exist. Ungrouped options render at the top level, which is
how "mine first, then one heading per owner" falls out.

Keyboard: `↓`/`↑`/`Enter`/`Space` open · `↓`/`↑` move and clamp at the ends ·
`Home`/`End` jump · `Enter` commits · `Esc` closes · `Tab` closes and moves on.
Focus never leaves the trigger (`aria-activedescendant`), so `Tab` behaves like
a native select's rather than stranding focus in the panel.

Type-ahead: printable keys build a word that resets after 500 ms, a repeated
letter steps through the run of options sharing that initial, and an
`Intl.Collator` at base sensitivity folds case and diacritics, so `u` finds
"Übergabe". The scan **wraps** where the arrows **clamp** — the arrows are a
step and have ends, a search is a lookup and has none; that asymmetry is
deliberate and matches a native select. `Space` therefore commits only on an
empty buffer: mid-word it is a space, or the two-word names in these catalogs
would be unreachable. Typing on a _closed_ picker changes the value where it
stands, without opening anything, as a native select does.

## Menu

The action menu: a button that opens a list of things to _do_. `SelectMenu`'s
sibling and its opposite — that one names a value (`role="listbox"`), this one
runs an action (`role="menu"`) — sharing the same panel and rows so a page of
both reads as one control repeated.

```tsx
<Menu trigger={(props) => <DownloadButton {...props} label="Export" className="gap-1 px-2" />}>
  <MenuItem onSelect={runExport}>Combined JSONL</MenuItem>
  <MenuItem href={csvHref} download>
    CSV
  </MenuItem>
  <MenuItem href={htmlHref} target="_blank" rel="noreferrer">
    HTML
  </MenuItem>
</Menu>
```

`trigger` is a render prop rather than an element to clone, so the caller keeps
its own control — an `IconButton` with `busy`, `disabled` and `hint`, or a text
button — and **spreads the props last**: they carry the ref and the
`aria-*`/handler wiring, and a caller's own `id` or `onClick` placed after them
would silently win.

A row's own action menu (rename, delete) opens from a bare `MoreIcon`, often a
`HoverIconAction` that shows on the row's hover; a chevron alone would say the
row unfolds. Why: [icon-policy.md](icon-policy.md#icons-are-drawn-never-typed).

```tsx
<Menu align="end" trigger={(props) => <HoverIconAction icon={<MoreIcon />} label="Options" {...props} />}>
  <MenuItem icon={<PencilIcon />} onSelect={rename}>
    Rename
  </MenuItem>
  <MenuItem icon={<TrashIcon />} tone="danger" onSelect={remove}>
    Delete
  </MenuItem>
</Menu>
```

An item is a `<button>` (`onSelect`) or an `<a>` (`href`), and a link stays a
real link so the browser's own download and new-tab handling applies. `disabled`
is `aria-disabled`, never the attribute, so `hint` still shows the reason.
`tone="danger"` tints a destructive row at rest, before the pointer reaches it.
`closeOnSelect={false}` keeps the panel open for an item that opens a second
step:

```tsx
<Menu
  trigger={(props) => <DeleteButton {...props} label="Clear jobs" />}
  onOpenChange={(open) => !open && setConfirming(false)}
>
  {({ close }) =>
    confirming ? (
      <ConfirmPrompt onCancel={() => setConfirming(false)} onConfirm={close} />
    ) : (
      <MenuItem tone="danger" closeOnSelect={false} onSelect={() => setConfirming(true)}>
        Clear all
      </MenuItem>
    )
  }
</Menu>
```

A row takes an `icon` before its text, from the shared set: `PencilIcon` for
rename, `TrashIcon` for delete. It is `currentColor`, so `tone="danger"` tints
it with the text.

The panel and its rows are drawn from `src/primitives/menuStyles.ts`, which
`SelectMenu` uses too: soft corners on the panel and on each row, a little air
around each row, and a shadow rather than a heavy outline. One place, so the
two lists cannot drift apart. A button in the panel that is not a row, such as
a confirmation's Cancel and Delete, is drawn as a pill to match the panel's
corners; the app passes no class for it.

`children` as a function receives `close`, which is what lets a confirmation
live inside the panel it was asked from. `onOpenChange` fires on every path in
and out — it is where that second step resets, so a menu never reopens
mid-question.

Unlike `SelectMenu`, real focus moves onto the rows: a `role="menu"` is not a
descendant of its trigger, a link must actually be focused for Enter to run the
browser's navigation, and a confirmation's buttons are not addressable by
`aria-activedescendant`. So every close path hands focus back to the trigger.

Keyboard: `↓`/`↑`/`Enter`/`Space` open (Down from the top, Up from the bottom) ·
`↓`/`↑` move and clamp · `Home`/`End` jump · `Enter`/`Space` choose · `Esc`
closes and restores focus · `Tab` closes and moves on. A pointer-open focuses
the panel and marks no row, as chat apps' menus do; from there `↓`/`Home` go to
the first row and `↑`/`End` to the last. A keyboard-open lands on a row at once. Escape is caught on the
menu, never on `document`, so one press dismisses one layer rather than this
menu plus the dialog holding it — an app that listens for Escape on `document`
itself will still see the key.

`UserMenu` is this component with one item; an app that needs a fourth popover
should reach here rather than hand-roll one.

## Where actions go

Every app places a control by what it acts on, not by where there happened to
be room. A button left under whatever it belongs to reads as an afterthought and
breaks the line of a page that otherwise runs edge to edge.

1. **Header row.** Every block — page, card, section — has one header row:
   title and/or caption on the left, the block's quiet actions on the right
   (icon actions; a `ghost` `sm` text button only where no icon fits the verb,
   as `FileList`'s "Clear all"). A filled or large button never goes in a
   header. The actions stay right when the row wraps.
2. **Footer bar.** Actions that commit the block's work — submit, apply,
   discard, start — sit in an `ActionBar` at its foot: full width, equal
   shares, primary last, the rest `secondary` (never `ghost`, which reads as
   plain text in a row of buttons). At most one primary per block; a single
   action takes the full width too. `md` buttons, `sm` in popovers and dialogs.
3. **Row and card actions** are icons at the far right of the row or the
   card's header: `RemoveButton` takes it out of the view, `DeleteButton`
   destroys it, `StopButton` aborts it, `DisclosureButton` opens it. Never a
   text button under a row or a card; where no icon fits, `ghost` `sm` text at
   the right edge.
4. **Empty.** A block with nothing in it shows `EmptyState`, with at most one
   labelled primary action that says what it will make. Only where empty can
   actually happen.
5. **List end.** "Load more" looks the same everywhere: centred, under a
   `border-t`, `secondary` `sm`.
6. **Inputs** sharing a row with buttons match their height — use `Input`.
7. **Live regions.** A status box that announces itself (`aria-live`) keeps
   its actions and any ticking timer outside the live region, or every tick
   and every label swap is read out.

| Kind of action | Where | Component |
|---|---|---|
| Acts on the whole block (export, refresh, add, undo) | header row, right | `SectionHeader` / `Card` `actions` + icon actions |
| Commits the block's work (submit, apply, discard, start) | foot, full width, primary last | `ActionBar` + `Button` |
| Acts on one row or card (dismiss, delete, abort, expand) | row or card header, far right | `RemoveButton`, `DeleteButton`, `StopButton`, `DisclosureButton` |
| Opens what a line of chat text names (steps, a step's code) | the words themselves | `DisclosureText` |
| Creates the first item of an empty block | centred in the block | `EmptyState` `action` |

Headings follow the same structure: one `PageHeader` (`h1`) per route, a card
or section is an `h2` (`SectionHeader`, `Card` `title`), and a subsection inside
one is an `h3` (`level={3}` / `titleLevel={3}`).

```tsx
import { ActionBar, Button, Card, EmptyState, NewButton, SectionHeader, UndoButton } from '@infra/ui'

<Card
  title="Data extracts"
  caption="Full transcripts and document texts as files"
  actions={extracts.length > 0 && <NewButton label="Build extract" onClick={build} />}
>
  {extracts.length === 0 ? (
    <EmptyState action={<Button onClick={build}>Build extract</Button>}>No extracts yet.</EmptyState>
  ) : (
    <ExtractList extracts={extracts} />
  )}
</Card>

<SectionHeader
  level={3}
  title="Merge topics"
  caption="Draws similar topics together into fewer, broader ones."
  actions={<UndoButton label="Restore the original topics" onClick={restore} />}
/>
<ActionBar>
  <Button variant="secondary" disabled={!dirty} onClick={discard}>Discard</Button>
  <Button disabled={!dirty} onClick={apply}>Apply</Button>
</ActionBar>
```

`SectionHeader` takes `title`, `caption`, `actions`, `level` (`2` by default)
and `titleId` — the heading's `id`, for a region that names itself with
`aria-labelledby`. Leave out `title` for a caption-only row such as a list's
count; a slot given `false` renders nothing, so `cond && <X/>` is safe, and a
header with every slot empty renders nothing at all. It is a `<div>`, never a
`<header>`, which outside `<main>` would become a second banner landmark.
`Card` passes `title`, `caption`, `actions`, `titleId` and `titleLevel` through
to the same row. `ActionBar` sizes its *direct* children, so each must be the
button itself or a fragment of buttons; a label too long for its share wraps
the bar instead of being squeezed.

## Icon actions

`IconButton` is the always-visible icon control (`HoverIconAction` is the
sibling that hides until its row is hovered). It is `ghost` by default —
transparent at rest, taking a background only under the pointer — and requires
a `label`, which drives both `aria-label` and `title` since the icon carries no
text of its own. Pass `children` for a short adornment beside the icon (a
format, a count, a caret) where several sit side by side; pass `busy` to swap in
a `Spinner` and block the second click. `IconLink` is the same shell over an
`<a>`, for a file the server streams.

Import the _action_, not the icon plus a button — that is what keeps three apps
looking alike:

```tsx
import {
  DownloadButton, DownloadLink, NewButton, RemoveButton, DeleteButton,
  MoveUpButton, MoveDownButton, SendButton, AttachButton, MicButton, SearchButton,
  RefreshButton, PlayButton, UndoButton, StopButton, ScrollToBottomButton,
  DisclosureButton,
} from '@infra/ui'

<DownloadButton label="Download transcript" onClick={save} />
<DownloadLink label="Export CSV" href="/export/documents.csv" />
<DownloadButton label="Export GraphML" onClick={save}>GraphML</DownloadButton>
<NewButton label="New chat" onClick={start} />
<RemoveButton label="Remove filter rule" onClick={drop} />
<DeleteButton label="Delete collection" busy={pending} onClick={destroy} />
<MoveUpButton label="Move up" disabled={first} onClick={() => move(-1)} />
<MoveDownButton label="Move down" disabled={last} onClick={() => move(1)} />
<SendButton label="Send" type="submit" variant="primary" busy={inflight} />
<AttachButton label="Attach a file" onClick={pick} />
<MicButton label="Dictate" onClick={dictate} />
<SearchButton label="Search" type="submit" />
<RefreshButton label="Refresh summary" busy={rebuilding} onClick={rebuild} />
<PlayButton label="Open player" onClick={play} />
<UndoButton label="Undo placement" onClick={undo} />
<StopButton label="Abort import" disabled={stopping} onClick={abort} />
<ScrollToBottomButton label="Scroll to the latest message" onClick={() => scrollToBottom()} />
<DisclosureButton
  expanded={open}
  controls={panelId}
  label={open ? 'Hide results' : 'Show results'}
  onClick={() => setOpen((v) => !v)}
/>
```

`DisclosureButton` is the one action carrying state: pass `expanded` and it
writes `aria-expanded` and turns the caret over — one chevron rotated, never a
swapped pair. Give the revealed element an `id` and pass it as `controls`, and
swap `label` with the state so the name always says what the next click does.

`DisclosureText` is the same disclosure drawn as its own words, with no
chevron: the lines inside a chat answer whose words say what opens, such as the
steps behind it and the code one step ran. The words are the button, so the
pointer, the keyboard and a screen reader reach one control. It takes the
surrounding colour, brightens to the foreground on hover, and draws the focus
ring around the words. Its name is the words and does not swap with the state;
`aria-expanded` says whether it is open. A row with a title of its own (a card,
a report section, a search hit) keeps `DisclosureButton` at its far edge.

```tsx
<DisclosureText expanded={open} controls={listId} onClick={() => setOpen((v) => !v)}>
  2 steps
</DisclosureText>
```

`SendButton` is the one action here that is usually a page's _primary_ control
rather than quiet chrome, so it is the common case for `variant="primary"`. It
and `SearchButton` normally close a form: pass `type="submit"` — `IconButton`
writes `type="button"` before spreading your props, so the override lands.

What each named action means — and why `RemoveButton` and `DeleteButton` are two
actions rather than one — is in [icon-policy.md](icon-policy.md#what-each-action-means).

### The icon set

The set lives in `src/icons/`, all exported: `DownloadIcon`, `PlusIcon`,
`XIcon`, `TrashIcon`, `ChevronDownIcon`, `ChevronUpIcon`, `ChevronsUpDownIcon`,
`WarningIcon`, `InfoIcon`, `HelpIcon`, `CheckIcon`, `StopwatchIcon`, `ExternalLinkIcon`,
`ReportIcon`/`ReportCheckIcon`, `SendIcon`, `SearchIcon`, `RefreshIcon`,
`ArrowLeftIcon`, `ArrowDownIcon`, `BrainIcon`/`BrainActiveIcon`, `PlayIcon`, `LayersIcon`,
`DocumentsIcon`, `ImageIcon`, `FileIcon`, `VideoIcon`, `AudioIcon`, `TagIcon`, `UndoIcon`, `StopIcon`, `PaperclipIcon`, `MicIcon`, `MoreIcon`, `PencilIcon`. They are inline SVG, `currentColor`, `aria-hidden`, sized by
the caller. Adding one is covered by
[icon-policy.md](icon-policy.md#icons-are-drawn-never-typed).

### Status icon

`StatusIcon` draws the state of one job, task or upload instead of spelling it
out, so a list of them is read down a column at a glance and the row's controls
stop shifting as translated words change length:

```tsx
<StatusIcon status="running" label={t('jobs.status_running')} />
```

`status` is one of `idle | running | done | failed | cancelled` — map the app's
own union onto it. `label` is required and is the whole accessible name: the
marker carries no text, so the wording reaches a screen reader and a hovering
pointer through `aria-label` and `title`. `running` renders the `Spinner` (its
`role="status"` announces it as ongoing); the rest are the set's existing
pass/fail/duration drawings, with `failed` and `cancelled` sharing the cross and
differing only in tint.

All styling uses semantic design tokens only (`bg-primary`, `text-muted-foreground`,
`border-border`, `bg-chrome` (the `AppShell` frame background), …), so an app
re-themes everything by setting `--app-accent`.

### Toggle button

`ToggleButton` is one option that is on or off, saying which by its colour. A
checkbox spends its width on a box and hides the answer in a mark you have to
hunt for; a row of these reads as lit and unlit panels instead:

```tsx
<ToggleButton pressed={summary} onClick={() => setSummary((v) => !v)} className="flex-1">
  {t('options.summary')}
</ToggleButton>
```

`pressed` is required and the component holds no state of its own — what is
selected is the caller's data. The two states are the `Button` recipe's
`primary` and `secondary` variants, so a selected toggle is pixel-identical to
the form's submit button, and the focus ring, disabled treatment and colour
transition all come from one place. `size` takes the same `sm`/`md`; anything
else is a native `<button>` prop, and `type` defaults to `button` so a toggle
inside a form never submits it.

Label it with what the option **is** — "Summary", not "Add summary". On-ness
travels to a screen reader through `aria-pressed`, and a name that swapped with
the state would announce the change twice and contradict the colour. (That is
the opposite of `DisclosureButton`, whose label names the next click because a
disclosure has no persistent identity of its own.)

Stretch a set of them across a form with `className="flex-1"` inside a
`flex flex-wrap` row; give them a `min-w-*` so they wrap rather than crush.

### Cycle button

`CycleButton` is one 32px icon button that steps through a short run of values —
the shape `ThemeToggle` already had, exported so an app stops reaching for a
dropdown:

```tsx
<CycleButton
  name={t('chat.retrieval_target')}
  options={RETRIEVAL_TARGETS.map((value) => ({
    value,
    icon: TARGET_ICON[value],
    label: t(`chat.retrieval_target.${value}`),
  }))}
  value={target}
  onChange={setTarget}
/>
```

Every option carries its own drawing, and the accessible name and tooltip read
`"Name: Value"` — so what is selected reaches a screen reader and the pointer
alike. One icon merely tinted would leave the state to a background colour, and
a state legible only on hover is a state people leave set wrong. Note the name
says what the value *is*, not what the next click does: the opposite of
`DisclosureButton`, which has no persistent value to report.

Controlled, like `ToggleButton` — the caller owns the step, and `onChange`
receives the next value in the run, wrapping at the end. A `value` outside
`options` renders the first option rather than nothing. Everything else is an
`IconButton` prop (`disabled`, `className`, `hint`), so it sits at the same
height as the icon actions beside it.

Reach for it only where every value has a drawing someone can tell apart, and
where the setting is changed rarely enough that stepping is no burden. A binary
on/off is `IconButton` with `aria-pressed` and a two-icon state pair; a labelled
choice is `ToggleButton`; more than about four values, or a form row, is
`SelectMenu` — which can be read without clicking through it.

## Chat composer and user bubble

A chat page has two pieces every app draws alike: the box the user writes in,
and what they wrote, set apart from the answers.

`ChatComposer` is the box: one rounded pill with the actions before the text
(`start`: attach, dictate) and after it (`end`: options, then send or stop).
The text starts on one line and grows upward as it is written, up to
`max-h-48`, then scrolls; the actions stay on the bottom line, and buttons
inside the pill are drawn round. The ref and every textarea prop go to the
textarea; `className` styles it and `boxClassName` the pill. The form, the
chips of attached files above it and any note or error below it stay the
app's.

```tsx
<form onSubmit={send} className="mx-auto w-full max-w-3xl px-4 py-2">
  <ChatComposer
    ref={textRef}
    aria-label={t('composer.placeholder')}
    placeholder={t('composer.placeholder')}
    value={text}
    onChange={(event) => setText(event.target.value)}
    onKeyDown={sendOnEnter}
    start={<AttachButton label={t('composer.attach')} onClick={pick} />}
    end={<SendButton type="submit" variant="primary" label={t('composer.send')} disabled={!text.trim()} />}
  />
</form>
```

Give the form the message column's width, so the pill lines up with the
messages above it.

`UserBubble` is one message the user wrote: right-aligned, as wide as its text
up to 85% of the column, white text on `bg-bubble`. The content and any data
attributes are the caller's; something drawn inside it, such as a chip of an
attached file, reads on the accent with `bubble-foreground` at low opacity
(`border-bubble-foreground/30 bg-bubble-foreground/15`). The answers stay
unboxed, full width.

```tsx
<UserBubble data-role="user">
  <p className="whitespace-pre-wrap">{message.content}</p>
</UserBubble>
```

`--color-bubble` is the app's accent unless the app sets `--app-bubble`.
White text needs 4.5:1 on it, and a dark theme's accent is usually lighter
than the light one's: set `--app-bubble` once, in `:root` only, to a shade that
holds in both themes (often the light theme's accent).

```css
:root {
  --app-accent: hsl(217 91% 45%);
  --app-bubble: hsl(217 91% 45%); /* white is ~6:1 here, ~3.6:1 on the dark accent (60%) */
}
```

## Back to the latest message

A chat follows the answer being written only while the user is at its bottom;
who scrolls up to read is left there. `useStickToBottom` keeps that rule, and
`ScrollToBottomButton` is the way back: a round arrow over the transcript, shown
only while the view is not at its bottom.

```tsx
const { ref, onScroll, atBottom, scrollToBottom } = useStickToBottom<HTMLDivElement>(turns)

<div ref={ref} onScroll={onScroll} className="min-h-0 flex-1 overflow-y-auto">
  {/* the messages */}
</div>
<div className="relative">
  {!atBottom && (
    <ScrollToBottomButton
      label={t('chat.scroll_to_bottom')}
      onClick={() => scrollToBottom()}
      className="absolute bottom-3 left-1/2 -translate-x-1/2"
    />
  )}
</div>
{/* the composer */}
```

The wrapper after the transcript has no height: it only anchors the button
above whatever follows, so the button neither scrolls with the messages nor
moves the composer.

`useStickToBottom(dep)` takes the value that changes whenever content is
appended, and returns:

| Field            | What it is                                                                                    |
| ---------------- | --------------------------------------------------------------------------------------------- |
| `ref`            | For the scrollable element                                                                    |
| `onScroll`       | Its scroll handler                                                                            |
| `atBottom`       | Whether the view is within 40px of the bottom, or on its way there; `true` at first           |
| `scrollToBottom` | Goes to the bottom and follows again: `()` glides, `('instant')` jumps                        |

- **A click glides.** `atBottom` is true at once, so the button leaves, and an
  answer streamed meanwhile is followed. A glide the user stops or turns back
  leaves the view where it is, and the button returns. It jumps under
  `prefers-reduced-motion: reduce`.
- **Sending jumps.** A message sent while scrolled up should be seen: call
  `scrollToBottom('instant')` when a turn starts.
- **So does another chat.** Where one mounted transcript shows chat after chat,
  call `scrollToBottom('instant')` on the switch too; a transcript keyed by its
  chat starts at the bottom by itself.
- Content that grows without a new `dep`, such as an opened disclosure, is
  noticed at the next scroll.

## Context meter

`ContextMeter` shows how much of a budget is used, such as a chat's context
window, as a small ring (18px) that fills clockwise from the top. It sits in
`ChatComposer`'s `end`, before Send, so the number is beside the box it is
about. The app renders it only when it has a number, and passes as `warnAt` its
own constant, the same one that decides its own note ("nearly full"), so the
ring and the note turn together.

```tsx
<ChatComposer
  …
  end={
    <>
      {usage && (
        <ContextMeter
          value={usage.used / usage.budget}
          label={t('composer.contextUsed', { percent: Math.round(Math.min(1, usage.used / usage.budget) * 100) })}
          warnAt={NEARLY_FULL}
        />
      )}
      <SendButton type="submit" variant="primary" label={t('composer.send')} disabled={!text.trim()} />
    </>
  }
/>
```

| Prop        | Type     | Default  | What it does                                                                                                   |
| ----------- | -------- | -------- | -------------------------------------------------------------------------------------------------------------- |
| `value`     | `number` | required | How much is used, as a fraction from 0 to 1; clamped to [0, 1], and `NaN` is 0                                 |
| `label`     | `string` | required | The accessible name, the value's text and the tooltip, in the app's language: "about 62 % of the context used" |
| `warnAt`    | `number` | `0.8`    | The fraction from which the meter warns                                                                        |
| `className` | `string` | none     | Merged onto the root, last                                                                                     |

What it draws:

- A ring on a track of `border` colour; the arc is `text-muted-foreground`, and
  from `warnAt` it is `text-warning`. The root carries `data-level`, `normal` or
  `warn`.
- No arc at 0: a value that rounds to 0 draws nothing but the track, never a
  round-capped dot.
- No digits and no `%`. The number is in `label` only, where the app words and
  rounds it in its own language.
- No transition and no animation: the ring is read, not watched, so
  `prefers-reduced-motion` has nothing to turn off.

Accessibility: the root is `role="meter"` with `aria-valuemin` 0,
`aria-valuemax` 100 and `aria-valuenow` the whole percent. `label` is its name
(`aria-label`) and its tooltip (`title`). A screen reader reads the label as the
meter's name, then the whole percent as its value: "about 62 % of the context
used, meter, 62". There is no `aria-valuetext`, since a second copy of the label
as the value would be spoken twice. The ring is `aria-hidden`.

Three rules:

- **The level is decided on the value, not on the rounded percent.** `0.799`
  reads as 80 and is still `normal`, so the ring agrees with an app that compares
  the same value with the same `warnAt`.
- **Out-of-range values are clamped.** An estimate over its budget (`1.4`, or
  `Infinity`) draws a full ring, says 100 and warns; below 0 is 0; `NaN` says 0
  and stays `normal`.
- **No number, no meter.** An app that has no figure renders no meter at all,
  rather than a ring that says 0.

## Divider

`Divider` marks a boundary in a thread or a list that the user should notice:
where a summary of earlier messages ends and the live messages begin, or where
new entries start. It is one thin rule, or the words you give it set between two
rules. For a section of a page, use a `Card` or a heading instead.

```tsx
<Divider>
  <DisclosureText expanded={open} controls="summary-text" onClick={() => setOpen(!open)}>
    Earlier messages summarised · 8 Dec 2026
  </DisclosureText>
</Divider>
{open && <div id="summary-text">The summary of the earlier messages.</div>}

<Divider />
```

| Prop                | Type        | Default | What it does                                                    |
| ------------------- | ----------- | ------- | --------------------------------------------------------------- |
| `children`          | `ReactNode` | none    | The words set between the two rules; omit them for a plain rule |
| `className`         | `string`    | none    | Merged onto the root, last                                      |
| any `div` attribute |             |         | Passed to the root                                              |

What it draws:

- Without `children`, one 1px rule in the `border` colour, full width.
- With them, the words centred in `text-xs text-muted-foreground` between two
  rules. Each rule keeps at least 24px, so a long label wraps and never pushes
  the rules out.

Accessibility: the two forms differ on purpose.

- **No label:** the root is `role="separator"` with `aria-orientation="horizontal"`.
- **A label:** the root has no role. A separator may hold no control, and the
  label may be one (a `DisclosureText` is a button), so the label's own words
  carry the meaning. The rules are `aria-hidden`.

Two rules:

- **The label carries real words.** For a plain rule, pass no `children`. A
  label that is empty still renders the labelled form: `''` and an empty
  fragment (`<></>`) give two rules around nothing and no role.
- **`null`, `undefined` and booleans count as no label**, also inside an array
  (React's `Children.toArray` drops them), so `<Divider>{cond && words}</Divider>`
  and `{a && x}{b && y}` with both false fall back to the plain separator.

## Attachment tiles and the image lightbox

A file attached to a chat is shown as itself: its picture when it is an image,
its drawn kind when it is not, with where it stands (uploading, processing,
failed, expired) and a way to take it out.

### AttachmentTile

An image is a square cover (`size-14` at `sm`, `size-28` at `md`). A document,
a video or an audio file is a row (`w-56` / `w-64`): the kind's drawing, the
name over a detail line such as "2.4 MB", "24 slides" or "01:12". A
`thumbnailUrl` is for images only and is ignored on every other kind. With no
URL, a URL that fails to load, or `status="expired"`, an image falls back to
its drawing too, except that while it is uploading, processing or failed the
status marker takes the drawing's place (there is no picture to veil). An
expired image at `sm` is drawn as a row, like every other kind: a 56px square
leaves the badge 46px, too narrow for "Expired" (it would read "Ex..."), and
there is no picture left to show. At `md` it keeps the square. The face is
opaque (`bg-background`), so the tile reads on the page and on `UserBubble`'s
accent alike.

With `onRemove`, a small cross (20px drawn, a 12px `×`, a 24px target) sits on
the tile's corner. Where a pointer can hover it shows only while the pointer is
over the tile or the keyboard's focus is in it (the face's, or the cross's
own): a row of files reads as files, not as a row of crosses. A touch screen
cannot hover, so there it always shows. It is its own stop in the tab order
either way.

The composer's row: `sm` tiles above the pill.

```tsx
<div className="flex flex-wrap gap-3 pt-2">
  {attachments.map((file) => (
    <AttachmentTile
      key={file.id}
      name={file.name}
      kind={file.kind}
      status={file.status}
      thumbnailUrl={file.previewUrl}
      detail={file.detail}
      onOpen={file.status === 'ready' ? () => open(file) : undefined}
      onRemove={() => remove(file)}
      removeLabel={t('composer.removeFile', { name: file.name })}
    />
  ))}
</div>
```

A message's grid: `md` tiles inside the bubble.

```tsx
<UserBubble>
  <p className="whitespace-pre-wrap">{message.content}</p>
  <div className="flex flex-wrap gap-2">
    {message.images.map((image) => (
      <AttachmentTile
        key={image.id}
        name={image.name}
        kind="image"
        status={image.status}
        thumbnailUrl={image.url}
        size="md"
        onOpen={() => open(image)}
      />
    ))}
  </div>
</UserBubble>
```

| Prop           | Type                                                              | Default           | What it does                                                                                                                                                               |
| -------------- | ----------------------------------------------------------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`         | `string`                                                          | required          | The file's name: the tile's accessible name and its tooltip                                                                                                                |
| `kind`         | `'image' \| 'document' \| 'video' \| 'audio'`                     | required          | The shape and the drawing                                                                                                                                                  |
| `status`       | `'uploading' \| 'processing' \| 'ready' \| 'failed' \| 'expired'` | required          | Where the file stands; `ready` shows no marker                                                                                                                             |
| `thumbnailUrl` | `string`                                                          | none              | The picture, drawn only when `kind` is `image` and `status` is not `expired`                                                                                               |
| `detail`       | `string`                                                          | none              | Under the name on a non-image tile                                                                                                                                         |
| `statusLabel`  | `string`                                                          | per status, below | The marker's text, in the app's language                                                                                                                                   |
| `warning`      | `string`                                                          | none              | A caution about a ready file: a line under the detail on a row, the drawing alone in a square's corner with the text as its tooltip. Shown only while `status` is `ready`. |
| `onOpen`       | `() => void`                                                      | none              | Makes the face a `<button>`; without it the face is a `<div>`                                                                                                              |
| `onRemove`     | `() => void`                                                      | none              | Renders the remove button                                                                                                                                                  |
| `removeLabel`  | `string`                                                          | `Remove ${name}`  | The remove button's label                                                                                                                                                  |
| `size`         | `'sm' \| 'md'`                                                    | `'sm'`            | `sm` for a composer's row, `md` for a message's grid                                                                                                                       |
| `className`    | `string`                                                          | none              | Merged onto the root, last                                                                                                                                                 |

The status marker, by status:

| `status`     | Marker                                                                                                                                                                                        | Visible text                     | Accessible text                                                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- | ---------------------------------------------------------------- |
| `uploading`  | A spinner, centred over the picture on a veil; on other kinds, and on an image with no picture, it takes the drawing's place                                                                  | none                             | `statusLabel`, default "Uploading" (`role="status"`)             |
| `processing` | The same spinner                                                                                                                                                                              | none                             | `statusLabel`, default "Processing" (`role="status"`)            |
| `ready`      | none; a `warning`, if given                                                                                                                                                                   | the `warning` on a row, if given | the `warning`, in the description, if given                      |
| `failed`     | The warning drawing in `text-danger`: over the picture on a veil, in the drawing's place on an image with no picture, at the row's end on other kinds; the face's border goes `border-danger` | none                             | `statusLabel`, default "Failed" (`role="img"`, also the tooltip) |
| `expired`    | A `Badge`; the drawing's square goes muted. At `sm` an image is a row (square, name, then the badge at the row's end); at `md` the badge sits under the drawing in the square                 | `statusLabel`, default "Expired" | The same text                                                    |

A failure is drawn with the warning and not a cross. The cross in the tile's
corner is the remove action, and two crosses on one tile would mean two things.

A `warning` (v0.28.0) is a caution, not a failure: "Very long: read only in
parts" is about a file that works. It is drawn with `WarningIcon` in
`text-warning`, and the face's border stays as it was. It shows only while the
tile is `ready`, and a blank string counts as none. On a row it is a third line
under the detail, cut with an ellipsis, and its whole text is in its tooltip; the
row keeps its size. On an image's square, where there is no room for a line and
the picture must stay clear, it is the drawing alone in the bottom-left corner,
away from the remove cross, with the text as its tooltip. Where the face is a
button, the text is part of its description.

Keep a warning short: about 20 characters fit an `sm` row, and the rest is cut
with an ellipsis, whole only in the tooltip, which a touch screen cannot show.
A square's warning is hover-only for a sighted user, so it must not carry
anything essential.

Where the face is a button, it is named by the file (`aria-label`) and
described by the detail, the marker and the warning (`aria-describedby`); its picture then
has an empty `alt`, because the button carries the name. Where it is a `div`,
the picture's `alt` is the name.

The face and the remove button are siblings, never nested: a button inside a
button is invalid, and removing must be its own stop in the tab order that
never opens the file. The remove button sits on the tile's top-right corner
and is shown on hover or keyboard focus where a pointer can hover, always on a
touch screen.

The app makes, owns and revokes the thumbnail object URLs; the tile fetches
nothing, and a data URL or an object URL is all it needs. When `thumbnailUrl`
changes, a load failure of the old one is forgotten and the new one is tried.

Put tiles _above_ `ChatComposer`'s pill, not inside it. The pill's
`[&_button]:rounded-full` would round the face. Leave room above a row of tiles
for the remove button, which reaches 8px past the tile's top edge (`pt-2`).

Keyboard: `Tab` reaches the face (only when it opens) and then the remove
button · `Enter`/`Space` on the face open · `Enter`/`Space` on the remove button
remove, and never open. The face of a tile without `onOpen` is not focusable
(the remove button still is).

### ImageLightbox

One picture at full view, in a native modal `<dialog>` portalled to the body. A
ready image tile's `onOpen` sets state; the lightbox's `onClose` clears it.

```tsx
const [viewing, setViewing] = useState<Attachment | null>(null)

<AttachmentTile
  name={file.name}
  kind="image"
  status="ready"
  thumbnailUrl={file.url}
  onOpen={() => setViewing(file)}
/>

<ImageLightbox
  open={viewing !== null}
  src={viewing?.url ?? ''}
  alt={viewing?.name ?? ''}
  onClose={() => setViewing(null)}
  closeLabel={t('lightbox.close')}
  downloadHref={viewing?.url}
  downloadName={viewing?.name}
  downloadLabel={t('lightbox.download')}
/>
```

| Prop            | Type         | Default      | What it does                                                                                           |
| --------------- | ------------ | ------------ | ------------------------------------------------------------------------------------------------------ |
| `open`          | `boolean`    | required     | Whether the picture is shown; while `false` nothing is rendered                                        |
| `src`           | `string`     | required     | The picture: an object URL or a data URL                                                               |
| `alt`           | `string`     | required     | The image's `alt` and the dialog's accessible name                                                     |
| `onClose`       | `() => void` | required     | Called for every request to close: Close, `Esc`, a click beside the picture, the browser's own request |
| `closeLabel`    | `string`     | required     | The Close button's label, in the app's language                                                        |
| `downloadHref`  | `string`     | none         | Renders a download link to this address                                                                |
| `downloadName`  | `string`     | none         | The link's `download` attribute: an object URL would save under a random name, so give the file's own  |
| `downloadLabel` | `string`     | `'Download'` | The download control's label                                                                           |
| `onDownload`    | `() => void` | none         | Renders a download button, for a file the page builds itself; ignored when `downloadHref` is set       |

`src` is an object URL the app owns and revokes; the lightbox fetches nothing.
Keep it alive while the lightbox is open, and revoke it only when the file goes.

The dialog fills the viewport on `bg-background/95`, so the light and dark
themes follow the token, and the picture is contained: it shrinks to fit and
never crops. It is a native modal dialog, so the browser makes the page behind
it inert and puts it in the top layer. Escape, focus and the Tab trap are handled
by hand, since a browser's own Tab can leave a dialog for its chrome. The
toolbar holds the download control first and Close last. Close is `XIcon` on a
plain `IconButton`, not `RemoveButton`: closing a view takes nothing away, so it
has no danger tint.

Keyboard: focus starts on Close · `Tab`/`Shift+Tab` cycle Download and Close and
never leave · `Enter` runs the focused control (`Space` too on a button) · `Esc`
closes and returns focus to the control that opened it. A click beside the
picture closes; a click on it does not. Escape, clicks and the browser's own
close request stop at the dialog, so one press closes one layer, as in `Menu`
and `PurposeBar`.

## HelpDialog

An app's user guide: a question mark in the header and the modal dialog it
opens. The app brings the text in its own language, the dialog brings the look.

```tsx
<AppShell
  title="docint"
  help={
    <HelpDialog title={t('help.title')} closeLabel={t('help.close')}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{guide}</ReactMarkdown>
    </HelpDialog>
  }
>
  {children}
</AppShell>
```

| Prop         | Type        | Default        | What it does                                                          |
| ------------ | ----------- | -------------- | --------------------------------------------------------------------- |
| `title`      | `string`    | `'User guide'` | The button's label and tooltip, the dialog's name and its heading     |
| `closeLabel` | `string`    | `'Close'`      | The Close button's label                                              |
| `hash`       | `string`    | `'#help'`      | The location hash that stands for the open guide, `#` included        |
| `children`   | `ReactNode` | required       | The guide; rendered only while it is open                             |

The guide is open exactly while the location's hash is `hash`, so
`/docint/#help` links to it. The button and Close set and remove the hash with
`history.replaceState` and keep `history.state`: no extra step for the Back
button, and a router keeps its position. A link to another hash inside the
guide therefore closes it.

`children` are bare elements, as a Markdown renderer makes them. The dialog
styles `h2`, `h3`, paragraphs, lists, tables, links and inline code with the
tokens, so the app needs no typography plugin. Start at `h2`: the dialog's
`title` is the `h1`. Import the text into the main bundle rather than loading
it lazily, or a tab left open over an update asks for a file that is gone.

The dialog lies over the app and unmounts nothing. Keyboard: focus starts on
Close, inside the scroller, so the arrow keys scroll the text · `Esc` closes
and returns focus to what held it, or to the question mark. A press on the
backdrop closes too, unlike in `PurposeBar`: there is nothing typed to lose. A
text selection let go beside the dialog does not.

## ForceGraph

Interactive SVG force-directed graph with zoom, pan, drag, multi-node selection, and incremental merge support. Nodes and edges are token-themed, and the simulation layout is preserved across updates so expanding the graph with new nodes maintains the existing visual structure.

```tsx
<ForceGraph
  nodes={[{ id: 'a', label: 'Alpha', kind: 'author' }]}
  edges={[]}
  nodeStyles={{ author: { color: '#7c3aed' } }}
  selectedIds={selected}
  onSelectionChange={setSelected}
/>
```

The `nodes` prop accepts new nodes that merge into the existing layout without resetting. The `labels` prop provides translated UI control captions for pan/zoom/select modes. Per-kind styles accept an optional `labelColor` for label text distinct from the node fill.

Selection is a set (`selectedIds`/`onSelectionChange`), not a single id: a plain click replaces the selection with one node, shift+click toggles a node in/out of the set, shift+drag on the background draws a dashed marquee and selects every node inside it (unioned with whatever was already selected), and a plain click on empty canvas clears the selection. The Expand button (and double-click-to-expand) only appears when exactly one node is selected. An optional `onDeleteNodes` prop adds a Remove button — singular ("Remove node") at one selection, or the `removeSelectedMany` label (default "Remove {n} nodes") above that — plus Backspace/Delete support for the whole selected set. Supply multiple expand actions per node kind via `expandActions` and `onExpandAction` callbacks — double-click fires the first action.

Graph exporters (JSON/GraphML/self-contained interactive HTML) ship with the package (`toGraphJson`, `toGraphML`, `toGraphHtml`, `downloadText`).

## PurposeBar

A backend that keeps an audit trail records the purpose each request states,
and can be configured to refuse a request that states none with
`428 Precondition Required`. `PurposeBar` is where the user states it once — a
case reference, a short reason, or both — and the purpose store beside it is
how every request of the app then carries it.

```tsx
<AppShell
  title="docint"
  user={user}
  headerActions={<PurposeBar scope="docint" required={purposeRequired} labels={purposeLabels} />}
>
  {children}
</AppShell>
```

| Prop | |
|---|---|
| `scope` | The app's name — `"docint"`, `"nextext"`, … It keys the stored purpose and routes `requestPurpose`, so the fetch wrapper passes the same string. |
| `required` | The backend refuses some of this app's requests without a purpose: the empty bar becomes a warning, and saving a blank purpose is refused. Default `false`. |
| `labels` | `Partial<PurposeBarLabels>`; English defaults fill any not given (table below). |
| `className` | Classes for the bar's button. |

The bar is one button in three states, also exposed as `data-state`: `set`
shows the purpose (`Purpose AZ-12 · Prüfung des Hinweises`, truncated, with
both fields whole in the tooltip), `empty` is a dashed "No purpose stated", and
`required` is the same slot as a warning — `Banner`'s danger recipe and the
`WarningIcon`. Its accessible name is `"Purpose: …"`, the federation's
`"Name: Value"`, or the state's own words. Below `sm` it is a 32px icon button
like its neighbours, the tag lit with `--app-accent` once a purpose is stated.

It opens a native modal `<dialog>`, portalled to `<body>`: the browser makes
the page behind it inert and lifts it above any stacking context, and it is not
announced as part of the header's banner landmark. Focus moves to the first
field, and goes back on close to whatever held it — the bar, or the control
whose request asked. Both fields are validated as they are typed, against the
same rules `validatePurpose` applies, and Save moves focus to the field to fix.
**Clear** removes the stated purpose and is offered only while there is one;
saving both fields blank clears it too, unless `required` is set or a request
is waiting, where it is refused with `errorEmpty`. The scrim does not dismiss
the dialog, so a stray click never loses what was typed.

Keyboard: `Enter`/`Space` on the bar opens · `Tab` moves through the fields and
buttons · `Enter` in a field saves · `Esc` cancels. Escape is handled on the
dialog and stops there, so one press closes one layer — the same rule as
`Menu`.

| Label | Default |
|---|---|
| `purpose` | Purpose |
| `empty` | No purpose stated |
| `required` | Purpose required |
| `title` | Purpose |
| `description` | Sent with each request you make in this app until you change or clear it, or the session ends. |
| `requested` | This action needs a stated purpose. (shown while a request waits) |
| `caseRef` / `reason` | Case reference / Reason |
| `save` / `cancel` / `clear` | Save / Cancel / Clear |
| `errorLength` | At most {max} characters. (`{max}` is replaced with the limit) |
| `errorControl` | Remove line breaks, tabs and other control characters. |
| `errorHeader` | Too long to send together. Shorten one of the fields. |
| `errorEmpty` | Enter a case reference or a reason. |

### The wire contract

The backend half is `parse_purpose_header` in the shared audit runtime
(`nos-tromo/.github`, `configs/audit/audit_runtime.py`); this package is the
client half, and the two must change together.

- The `X-Audit-Purpose` header (`PURPOSE_HEADER`) carries
  `new URLSearchParams([['case_ref', …], ['reason', …]]).toString()`: each
  field trimmed, a blank one left out, and no header at all when both are
  blank. `encodePurpose` produces it — `case_ref=AZ-12&reason=Pr%C3%BCfung+des+Hinweises`.
- Each field holds at most `MAX_PURPOSE_FIELD` (256) characters, counted in
  code points as the backend counts them — an emoji is one — and no control
  characters: C0, C1, U+2028 and U+2029. Trimming follows the backend's, which
  also strips `\x1c`–`\x1f` and NEL from the ends.
- The encoded header holds at most `MAX_PURPOSE_HEADER` (4096) characters. Two
  fields each within their limit can still exceed it: percent-encoding turns a
  CJK character into nine and an emoji into twelve.
- `428` (`PURPOSE_REQUIRED_STATUS`) means the request needs a stated purpose.
  `400` means the header was malformed — `setPurpose` refuses anything that
  would cause one, so it can only come from a header written outside this
  package.

`validatePurpose(input)` returns `null` when a purpose can be sent, or the
problems per field: `caseRef` and `reason` are `'length'` or `'control'`, and
`header: 'length'` is reported once neither field has an error of its own. A
blank purpose is valid; `isPurposeStated` says whether one is given.

### The store

The purpose lives in a store keyed by `scope`, with no React in it, so a plain
fetch wrapper reads the same value the bar shows:

| Function | |
|---|---|
| `getPurpose(scope)` | The stated purpose (`{ caseRef, reason }`, trimmed, frozen), or `null`. The same object until it changes. |
| `setPurpose(scope, input)` | Validates, stores and tells subscribers; blank clears. Throws `PurposeError` (with `.errors`) for what the backend would reject, leaving the stored purpose as it was. |
| `clearPurpose(scope)` | Clears it. |
| `clearAllPurposes()` | Clears every scope in the tab — what signing out through `UserMenu` does. |
| `subscribePurpose(scope, listener)` | Called with each new purpose; returns the unsubscribe. |
| `purposeHeaders(scope)` | `{ 'X-Audit-Purpose': … }`, or `{}` — spread into `fetch`'s headers. |
| `requestPurpose(scope)` | Opens the mounted bar's dialog; resolves with the saved purpose, or `null`. |
| `withPurpose(scope, send)` | Sends with the purpose, and on a `428` asks and sends once more. |
| `usePurpose(scope)` | The React view: `{ purpose, setPurpose, clearPurpose }`, re-rendering on every change. |

It persists in `sessionStorage` under `infra-ui-purpose:<scope>`, so a purpose
lasts as long as the browser tab — across reloads, but not into another tab —
and every access is guarded: with storage blocked it lives in memory for the
page instead. It is scoped because the apps share one origin behind the
gateway, so they share one `sessionStorage`: an unscoped purpose stated in one
app would follow the user into the next. Signing out through `UserMenu` clears
every scope, so the next person to sign in to the tab starts with none.

### Wiring a fetch wrapper

`withPurpose` is the whole of it for most requests:

```ts
import { withPurpose } from '@infra/ui'

const PURPOSE_SCOPE = 'docint'

export async function apiPost<T>(path: string, body?: unknown, signal?: AbortSignal): Promise<T> {
  const res = await withPurpose(PURPOSE_SCOPE, (purpose) =>
    fetch(url(path), {
      method: 'POST',
      headers: { 'content-type': 'application/json', ...purpose },
      body: JSON.stringify(body),
      signal,
    }),
  )
  return handle<T>(res)
}
```

It sends the request with the purpose stated now. On a `428` it asks through
`requestPurpose`, which opens the bar's dialog with the `requested` note; when
the user saves, it sends the request once more with the new header, and when
they cancel it hands back the `428`, so the wrapper's usual error handling
reports it. A purpose stated while the request was in flight — say, by the
prompt of a parallel request — is used without asking again, and a burst of
`428`s opens one dialog, not one each. `send` may run twice, so build the body
inside it; a string or `FormData` can be sent again, an already-consumed stream
cannot.

Where a wrapper cannot hand its request over that way, the two halves are
there to use directly:

```ts
const send = () => fetch(url(path), { headers: { ...purposeHeaders(PURPOSE_SCOPE) } })
let res = await send()
if (res.status === PURPOSE_REQUIRED_STATUS && (await requestPurpose(PURPOSE_SCOPE))) {
  res = await send()
}
```

`requestPurpose` resolves with `null` at once when no `PurposeBar` is mounted
for the scope, so a request is never left waiting on a dialog that cannot open.
`EventSource` cannot send headers at all: a stream that needs a purpose has to
be read through `fetch`, as the apps' streaming helpers already are.
