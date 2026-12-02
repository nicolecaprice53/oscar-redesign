import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icon'

type Notification = {
  id: string
  date: string
  unread: boolean
  tone: 'alert' | 'info'
  message: ReactNode
  onSelect?: () => void
}

// Bell button with a dropdown of notifications. Only an uncleared hold counts as unread.
export function Notifications({
  holdCleared,
  onOpenInformation,
}: {
  holdCleared: boolean
  onOpenInformation: () => void
}) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  const notifications: Notification[] = [
    {
      id: 'hold',
      date: holdCleared ? 'Today' : 'Nov 20, 2026',
      unread: !holdCleared,
      tone: 'alert',
      onSelect: onOpenInformation,
      message: holdCleared ? (
        <>Your registration hold has been cleared: Financial Responsibility Agreement. You can now register for classes.</>
      ) : (
        <>
          You have a registration hold: Financial Responsibility Agreement: <strong>Registration is blocked</strong>{' '}
          until this hold is cleared.
        </>
      ),
    },
    {
      id: 'waitlist',
      date: 'Aug 24, 2026',
      unread: false,
      tone: 'info',
      message: (
        <>
          You’re off the waitlist for Course: <strong>CS 6750 O01 Human Computer Interaction</strong>. You have until{' '}
          <strong>Fri, Aug 26, 2026 at 4:30 PM ET</strong> to enroll.
        </>
      ),
    },
  ]
  const unreadCount = notifications.filter((notification) => notification.unread).length

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="notifications" ref={wrapRef}>
      <button
        aria-expanded={open}
        aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'}
        className="notification-button"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        <Icon name="bell" size={20} />
        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
      </button>
      {open && (
        <section aria-label="Notifications" className="notifications-menu">
          <h2>Notifications</h2>
          <ul>
            {notifications.map((notification) => (
              <li
                className={`notification-item ${notification.unread ? 'unread' : 'read'} notification-${notification.tone}`}
                key={notification.id}
              >
                <NotificationBody
                  onSelect={
                    notification.onSelect &&
                    (() => {
                      setOpen(false)
                      notification.onSelect?.()
                    })
                  }
                >
                  <span className="notification-dot">
                    {notification.unread && <span className="sr-only">Unread: </span>}
                  </span>
                  <span className="notification-text">
                    <span className="notification-message">{notification.message}</span>
                    <small>{notification.date}</small>
                  </span>
                </NotificationBody>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

// Notifications with an action render as a button; the rest are plain text
function NotificationBody({ onSelect, children }: { onSelect?: () => void; children: ReactNode }) {
  return onSelect ? (
    <button className="notification-body notification-action" onClick={onSelect} type="button">
      {children}
    </button>
  ) : (
    <div className="notification-body">{children}</div>
  )
}
