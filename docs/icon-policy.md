# Icon policy

Why this package draws its icons instead of typing them, and what each named
icon action is allowed to mean. This is the human-facing canonical copy of the
rule; `CLAUDE.md` states the same constraint in the shorter form agents read.
The props and the icon inventory are in
[components.md](components.md#icon-actions).

## Icons are drawn, never typed

The set lives in `src/icons/` as inline SVG — the inventory is in
[components.md](components.md#the-icon-set), and every icon is exported. A
character like `×`, `▾` or `⤓` renders from whatever font the browser and OS
fall back to, so it differs on
every machine — and in a label-less control the drawing _is_ the affordance.
Adding an action means one icon in `src/icons/` plus a wrapper the size of the
ones in `src/primitives/iconActions.tsx`, never a hand-rolled SVG in an app.

### App icons are not UI icons

An app's favicon is not part of this set and not covered by the sentence
above. It is a coloured tile that names the whole app in a browser tab, never
a glyph inside a control, and it belongs to the app it names: an SVG file in
that app's repository, not a component here. The family's rules, the colours
and where each file lives are in [app-icons.md](app-icons.md).

The rule covers status markers as much as controls, which is what the four added
in `v0.12.0` are for: `CheckIcon` pairs with the control set's existing `XIcon`
as pass/fail and `InfoIcon` with `WarningIcon` as
does-not-interrupt/interrupts, `StopwatchIcon` marks an elapsed duration (a
stopwatch, not a clock — this marks time _taken_, not time of day), and
`ExternalLinkIcon` a link that leaves. `⏱`, `ⓘ` and `↗` are the worst
offenders under the typed-character rule: they carry emoji presentation on some
platforms, so they can arrive full-colour beside otherwise monochrome chrome.

`HelpIcon` (`v0.31.0`) shares `InfoIcon`'s circle and means something else:
`InfoIcon` marks a note the page is already showing, `HelpIcon` is the control
that opens the app's user guide. It belongs to `HelpDialog` in the header; a
hint beside a field stays an `InfoIcon`.

The rule binds this package's own chrome hardest, because a slip here ships to
every app at once: `UserMenu` drew its caret as `▾` and `AppShell`/`AppHeader`
drew the back link as `←` until `v0.14.0`, so four federation headers rendered
their arrows in whatever font each machine fell back to.

`ReportIcon`/`ReportCheckIcon` are a _state_ pair rather than a semantic one:
one page, drawn empty and drawn with a tick, for the "add to report" / "in
report" toggle an app builds over `IconButton`. It stays two icons instead of
one action wrapper because which of them shows is decided by the app's own
state, and the sheet must not move between them — a page that shifted would
read as the icon being swapped, not as the toggle being pressed.

`BrainIcon`/`BrainActiveIcon` (`v0.16.0`) is the second state pair, built the
same way for the same toggle shape: a chat's "reasoning on/off" control, which
an app builds over `IconButton` with `aria-pressed`. The brain is the glyph chat
products have settled on for "think before answering", so it is read without a
label. The outline is identical in both drawings and only the inside changes —
a spark appears where the fissure was — so the head lights up rather than being
replaced.

`Menu` follows the same rule from the other side: it draws no caret of its own,
because its trigger is the caller's control. A menu trigger says it opens a list
by carrying `<ChevronDownIcon className="h-3.5 w-3.5" />` as the named action's
`children` — the adornment slot `IconButton` documents — never a typed `▾`.

`v0.17.0` added three things at once, all replacing text in a job list. `PlayIcon`
and its `PlayButton` are the "open the recording" action: a triangle closed with
`z`, kept distinct from `SendIcon`'s plane, which is the other closed shape and
can sit in the same toolbar. `DisclosureButton` promotes into the package the
show/hide control docint had built in-app over `Button` — one `ChevronDownIcon`
rotated under `aria-expanded`, never an up/down pair, since swapping the drawing
would say the button _moves_ the row (that is `MoveUpButton`). And `StatusIcon`
is the shared vocabulary for a unit of work's state: `StopwatchIcon` queued,
`Spinner` running, `CheckIcon` done, `XIcon` failed or cancelled (tint is the
only difference — an error to look at versus something the user stopped). Status
words are what push a row's controls around as their length changes per
language, so the wording moves to `aria-label` and `title` rather than being
lost. The apps that hand-rolled these — docint's `SearchHit`, `GraphDebugPanel`
and `IngestionStatus` — are expected to migrate onto the exports.

`v0.20.0` adds a *value triple* rather than a state pair: `LayersIcon`,
`DocumentsIcon` and `ImageIcon` are the three sources a retrieval answer can be
made of, and they belong together because `CycleButton` — the same release —
draws exactly one of them at a time. That primitive is `ThemeToggle`'s shape
promoted into the package: one icon button stepping through a short run of
values, each with its own drawing, which is what a row of 32px icon controls
wants where a labelled dropdown would read as a different kind of control
entirely. `DocumentsIcon` is deliberately not `ReportIcon`: a report is one
sheet *with lines*, a document someone is assembling, where this is a page with
a second behind it — the corpus. The second sheet is what keeps them apart at
16px, and an app can show both in one screen.

`v0.21.0` adds `TagIcon` for `PurposeBar`: the purpose a user states, drawn
as a tag tied on, because what it marks is not a document of its own — that
would be `ReportIcon` or `DocumentsIcon` — but something attached to everything
else the user does. The eyelet is what keeps the outline from reading as an
arrow at 16px. In the bar it is lit with `--app-accent` once a purpose is
stated, so below `sm`, where the words are hidden, the drawing alone still
tells the set and empty states apart; the state that needs attention swaps it
for the set's existing `WarningIcon` rather than tinting the tag.

`v0.22.0` adds `UndoIcon` and `StopIcon` with their actions, for the
placement rules in [components.md](components.md#where-actions-go): an undo that
used to be a grey text button under a list moves into the section's header, and
an abort that sat under a job card moves into the card's own header row.
`UndoIcon` is one arrow turning back, so it stays apart from `RefreshIcon`'s
closed pair; `StopIcon` is the filled square of every transport control, filled
so it does not read as an empty checkbox.

`v0.25.0` adds `MoreIcon`, three dots side by side, for a row's own action
menu: a chat in a list offering rename and delete. That trigger had carried
`ChevronDownIcon`, but a chevron alone says the row *unfolds*, which is
`DisclosureButton`'s meaning, and a menu of actions does not unfold anything.
So a `Menu` whose trigger is a bare icon on a row draws `MoreIcon` alone; the
chevron adornment above stays for a trigger that names what it opens with a
label of its own. The dots are circles of radius 1 under the 2px stroke, so
they read as solid at 16px. The same release lets a `MenuItem` carry an icon
before its text, and adds `PencilIcon` for it: a row menu reads `PencilIcon`
rename, `TrashIcon` delete, so the destructive row is told apart by its drawing
as well as by its red.

`v0.26.0` adds `FileIcon`, `VideoIcon` and `AudioIcon`, which with `ImageIcon`
are the four kinds of attachment: a _value set_, like the three sources of
`v0.20.0`, drawn one at a time by `AttachmentTile`. `ImageIcon` is reused as it
is, since it already names a kind of source. `FileIcon` is `ReportIcon`'s sheet
left blank: a report holds lines someone wrote and a file may hold anything, so
the missing lines are what say "any file". `VideoIcon` is a film strip, a frame
with its rails and perforations, kept apart from `PlayIcon`, which is the action
of opening a recording rather than a kind of file. `AudioIcon` is a waveform of
open bars, kept apart from `MicIcon`, which starts dictation rather than naming
a recording already made. The lightbox's Close is `XIcon` on a plain
`IconButton`, not `RemoveButton`, because closing a view removes nothing.

`v0.28.0` adds no icon. `AttachmentTile`'s `warning` draws `WarningIcon`, in the
new warning colour: a caution about a file that works, which is what its
docstring has always said the drawing means. A failed tile keeps the same
drawing in `danger`, with a red border, and the two never show on one tile: a
failed or expired tile drops its warning. The new `ContextMeter`'s ring is a
drawing of a value, not an icon of the set. It has one call site and no
counterpart, so it lives in `ContextMeter.tsx` beside the glyphs kept local
below, `aria-hidden` and in `currentColor`, with no digits and no `%` in it.

`v0.30.0` adds `ArrowDownIcon` for `ScrollToBottomButton`: `ArrowLeftIcon`
turned, shaft included. `ChevronDownIcon` would say that something unfolds; this
travels to what is already there.

An icon with more than one call site is exported **once** from `src/icons/` and
imported everywhere, including by this package's own primitives: `CopyButton`
and `FileList` each drew a private checkmark and cross of their own from before
`src/icons/` existed — a design system holding two different checkmarks is
exactly what that costs — and `v0.12.0` moved both onto the shared `CheckIcon`
and `XIcon`. What stays local is the glyph with a single call site and no
counterpart in the set: `CopyButton`'s copy sheets and `ThemeToggle`'s three
mode marks are still drawn in their own files. They obey the drawn-never-typed
rule the same way — they are simply not part of the shared inventory. Reach for
the export before drawing anything, and move a glyph into `src/icons/` the
moment a second caller wants it.

## What each action means

`RefreshButton` is for a *re*build — something is on screen and this replaces
it. A view with nothing in it yet wants a labelled create button instead, which
can say what it will make; a bare pair of arrows over an empty panel cannot.

`MoveUpButton`/`MoveDownButton` reorder an item within a list. Disable them at
the ends of the run rather than hiding them, so a row's controls do not shift
under the pointer.

`NewButton` (`+`) creates a new one of whatever the surrounding list holds — a
chat, a report, a row — and is the one constructive action in the set, so it
takes no `danger` tint. It stays a single action rather than splitting into an
"add" and a "new": the two removals are distinct because their drawings are,
and a plus asked to mean two things would look the same either way.

The two removal actions differ on purpose: `RemoveButton` (`×`) takes something
out of a list, a selection or a view and nothing is destroyed; `DeleteButton`
(trash) destroys stored data — reserve it for what does not come back, and pair
it with a confirmation. Both tint `danger` on hover.

`UndoButton` returns to the state before the last change — restoring the
original topics, taking back a placement. It is not `RefreshButton`, which
rebuilds what is on screen, and the drawings keep the two apart: one arrow
turning back means *undo*, a closed pair of arcs means *again*. Pair it with a
confirmation when undoing starts work.

`StopButton` aborts a running process — an import, a translation pass. It tints
`danger`, because what the run has done so far is lost; pair it with a
confirmation when that is more than a moment's work. It is not `×`: a running
job is not taken out of a list by stopping it, and once it has stopped the
card's `RemoveButton` dismisses it from the same place.

`AttachButton` adds a file to what is sent. It adds and does not send, so it
takes no `danger` tint and is not the primary control.

`MicButton` starts dictation. A recording is stopped with `StopButton`, not by
this button changing its drawing.

`ScrollToBottomButton` leads back to the latest message of a chat scrolled up.
It floats over the transcript, so it is round, bordered and opaque where the
other actions are quiet chrome, and it is there only while the view is not at
its bottom.

The remaining four actions carry no constraint beyond their name, and the choice
between them is mechanical rather than a judgement about meaning:
`DownloadButton` versus `DownloadLink` is a click handler versus an `<a>` the
server streams, and `SendButton`/`SearchButton` are a form's submit control.
[components.md](components.md#icon-actions) has their call shapes.
