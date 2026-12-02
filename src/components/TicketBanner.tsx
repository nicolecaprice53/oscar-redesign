import { useState, type MouseEvent } from 'react'
import { Icon } from './Icon'

export function TicketBanner({
  registrationActive,
  countdownLabel,
  calendarAdded,
  onAddToCalendar,
  onOpenInformation,
}: {
  registrationActive: boolean
  countdownLabel: string
  calendarAdded: boolean
  onAddToCalendar: () => void
  onOpenInformation: () => void
}) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  const closeButton = (
    <button className="banner-close" type="button" aria-label="Dismiss notification" onClick={() => setDismissed(true)}>
      <Icon name="close" size={16} />
    </button>
  )

  // Clicking anywhere on the banner opens the Information tab, except on its own buttons
  const openInformation = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest('button:not(.ticket-banner-link), a')) return
    onOpenInformation()
  }

  // Keyboard-accessible entry point; the whole banner is the larger mouse target
  const title = (text: string) => (
    <button className="ticket-banner-link" onClick={onOpenInformation} type="button">
      {text}
    </button>
  )

  if (registrationActive) {
    return (
      <section className="ticket-banner ticket-banner-open" aria-label="Registration time ticket" onClick={openInformation}>
        <p className="ticket-copy">
          <strong>{title('Registration is open.')}</strong> Spring 2027 Phase I registration closes Fri, Dec 18, 2026 at 5:00 PM ET.
        </p>
        {closeButton}
      </section>
    )
  }

  return (
    <section className="ticket-banner" aria-label="Registration time ticket" onClick={openInformation}>
      <div className="ticket-copy">
        <strong>{title('Your next registration time ticket: Tue, Nov 24, 2026 at 10:00 AM ET')}</strong>
        <div>Spring 2027 Phase I registration closes Fri, Dec 18, 2026 at 5:00 PM ET.</div>
      </div>
      <div className="ticket-actions">
        <div aria-label={`Registration opens in ${countdownLabel}`} className="countdown">
          Opens in {countdownLabel}
        </div>
        <button className="outline-button calendar-add" onClick={onAddToCalendar} type="button">
          {calendarAdded ? 'Added to Calendar' : 'Add to Calendar'}
        </button>
      </div>
      {closeButton}
    </section>
  )
}
