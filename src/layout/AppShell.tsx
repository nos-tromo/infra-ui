import { useState, type ReactNode } from 'react'
import { cn } from '../cn'
import { ArrowLeftIcon } from '../icons'
import { ThemeToggle, type ThemeToggleLabels } from '../primitives/ThemeToggle'
import { UserMenu } from '../primitives/UserMenu'

export const SIDEBAR_STORAGE_KEY = 'infra-ui-sidebar'

export interface AppShellProps {
  /** App display name in the chrome header. */
  title: string
  version?: string
  /** Signed-in user; UserMenu is omitted entirely when absent. */
  user?: string
  homeHref?: string
  homeLabel?: string
  themeLabels?: ThemeToggleLabels
  signOutHref?: string
  signOutLabel?: string
  /** Sidebar content; omit for header-only apps (Nextext, translator). */
  sidebar?: ReactNode
  /**
   * Controls for the header's right-hand group, placed before the theme
   * toggle — where an app mounts its `PurposeBar`.
   */
  headerActions?: ReactNode
  /**
   * The app's user guide, a `HelpDialog`. A slot of its own, right before the
   * theme toggle, so the question mark is in the same place in every app.
   */
  help?: ReactNode
  sidebarToggleLabel?: string
  children: ReactNode
}

function readCollapsed(): boolean {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function AppShell({
  title,
  version,
  user,
  homeHref = '/',
  homeLabel = 'Apps',
  themeLabels,
  signOutHref,
  signOutLabel,
  sidebar,
  headerActions,
  help,
  sidebarToggleLabel = 'Toggle sidebar',
  children,
}: AppShellProps) {
  const [collapsed, setCollapsed] = useState(readCollapsed)

  const toggleSidebar = () => {
    setCollapsed((v) => {
      const next = !v
      try {
        if (next) localStorage.setItem(SIDEBAR_STORAGE_KEY, '1')
        else localStorage.removeItem(SIDEBAR_STORAGE_KEY)
      } catch {
        /* storage unavailable — in-memory only */
      }
      return next
    })
  }

  // `relative overflow-clip`: an absolutely positioned element that escapes its scroller is cut off
  // here instead of stretching the document, so the page can never scroll below the shell.
  return (
    <div className="relative flex h-screen flex-col overflow-clip bg-chrome text-foreground">
      <header className="flex h-12 items-center gap-3 px-4">
        {sidebar && (
          <button
            type="button"
            aria-label={sidebarToggleLabel}
            aria-expanded={!collapsed}
            onClick={toggleSidebar}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <span aria-hidden>☰</span>
          </button>
        )}
        <a
          href={homeHref}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
        >
          <ArrowLeftIcon className="h-3.5 w-3.5" />
          {homeLabel}
        </a>
        <span className="text-sm font-semibold">{title}</span>
        {version && <span className="text-xs text-muted-foreground">{version}</span>}
        {headerActions ? (
          // In the spacer's place, with no width of its own: the actions get
          // only the room left over, and truncate into it rather than squeeze
          // the chrome beside them.
          <div className="flex min-w-8 flex-1 items-center justify-end gap-2 sm:min-w-0">
            {headerActions}
          </div>
        ) : (
          <span className="flex-1" />
        )}
        {help}
        <ThemeToggle labels={themeLabels} />
        {user && <UserMenu user={user} signOutHref={signOutHref} signOutLabel={signOutLabel} />}
      </header>
      <div className="flex min-h-0 flex-1">
        {sidebar && !collapsed && (
          <aside className="flex w-72 shrink-0 flex-col gap-4 overflow-y-auto p-4">{sidebar}</aside>
        )}
        <main
          className={cn(
            'min-w-0 flex-1 overflow-auto border-t border-border bg-background',
            sidebar && 'rounded-tl-lg border-l',
          )}
        >
          {children}
        </main>
      </div>
    </div>
  )
}

export function SidebarGroup({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <div className="px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
      )}
      {children}
    </div>
  )
}
