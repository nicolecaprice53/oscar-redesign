import { cloneElement, useId, type ReactElement } from 'react'

// Shows why a button is disabled the instant it's hovered. The browser's own `title` tooltip waits a second or two.
// Renders the button unchanged when there's no reason to show.
export function DisabledReason({
  reason,
  children,
}: {
  reason: string
  children: ReactElement<{ 'aria-describedby'?: string }>
}) {
  const id = useId()
  if (!reason) return children
  return (
    <span className="disabled-reason" data-reason={reason}>
      {cloneElement(children, { 'aria-describedby': id })}
      {/* Same text for screen readers, which don't see the CSS tooltip */}
      <span className="sr-only" id={id}>
        {reason}
      </span>
    </span>
  )
}
