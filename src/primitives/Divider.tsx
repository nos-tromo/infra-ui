import { type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '../cn'

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  /** Words set between the two rules. Omit them for a plain rule. */
  children?: ReactNode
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
export function Divider({ className, children, ...props }: DividerProps) {
  if (children === undefined || children === null || children === false) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn('h-px w-full bg-border', className)}
        {...props}
      />
    )
  }
  return (
    <div
      className={cn('flex w-full items-center gap-3 text-xs text-muted-foreground', className)}
      {...props}
    >
      <span aria-hidden="true" data-part="rule" className="h-px min-w-6 flex-1 bg-border" />
      <div className="min-w-0 text-center">{children}</div>
      <span aria-hidden="true" data-part="rule" className="h-px min-w-6 flex-1 bg-border" />
    </div>
  )
}
