import { useState } from 'react'
import { Icon } from './Icon'

export function TicketBanner({
  registrationActive,
  countdownLabel,
  calendarAdded,
  onAddToCalendar,
}: {
  registrationActive: boolean
  countdownLabel: string
  calendarAdded: boolean
  onAddToCalendar: () => void
}) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  const closeButton = (
    <button className="banner-close" type="button" aria-label="Dismiss notification" onClick={() => setDismissed(true)}>
      <Icon name="close" size={16} />
    </button>
  )

  if (registrationActive) {
    return (
      <section className="ticket-banner ticket-banner-open" aria-label="Registration time ticket">
        <p className="ticket-copy">
          <strong>Registration is open.</strong> Spring 2027 Phase I registration closes Fri, Dec 18, 2026 at 5:00 PM ET.
        </p>
        {closeButton}
      </section>
    )
  }

  return (
    <section className="ticket-banner" aria-label="Registration time ticket">
      <div className="ticket-copy">
        <strong>Your next registration time ticket: Tue, Nov 24, 2026 at 10:00 AM ET</strong>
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
