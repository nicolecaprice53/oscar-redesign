import { Icon } from './Icon'

type SavedClassesProps = {
  code: string
  title: string
  crn: string
  availability: string
  availabilityTone: 'green' | 'orange'
  action: 'Register' | 'Waitlist'
  note?: string
  onAction: () => void
  order: number
  isDragging: boolean
  onDragStart: () => void
  onDragEnd: () => void
  onDragEnter: () => void
  onDrop: () => void
  registrationActive: boolean
}

export function SavedClasses({
  code,
  title,
  crn,
  availability,
  availabilityTone,
  action,
  note,
  onAction,
  order,
  isDragging,
  onDragStart,
  onDragEnd,
  onDragEnter,
  onDrop,
  registrationActive,
}: SavedClassesProps) {
  return (
    <article
      className={`saved-course ${isDragging ? 'is-dragging' : ''}`}
      onDragOver={(event) => {
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
      }}
      onDragEnter={onDragEnter}
      onDrop={(event) => {
        event.preventDefault()
        onDrop()
      }}
      style={{ order }}
    >
      <div
        aria-label={`Drag to reorder ${code}`}
        className="drag-handle"
        draggable
        onDragEnd={(event) => {
          event.currentTarget.blur()
          onDragEnd()
        }}
        onDragStart={(event) => {
          event.dataTransfer.effectAllowed = 'move'
          event.dataTransfer.setData('text/plain', crn)
          const courseCard = event.currentTarget.closest('.saved-course')
          if (courseCard instanceof HTMLElement) {
            const bounds = courseCard.getBoundingClientRect()
            event.dataTransfer.setDragImage(
              courseCard,
              Math.max(0, event.clientX - bounds.left),
              Math.max(0, event.clientY - bounds.top),
            )
          }
          onDragStart()
        }}
        role="button"
        tabIndex={0}
      >
        <Icon name="grip" size={18} />
      </div>
      <div className="course-content">
        <div className="course-topline">
          <div className="saved-course-details">
            <span className="course-code">{code}</span>
            <span> · {title}</span>
            <div className="course-meta">
              CRN {crn} · 3 hours · Online ·{' '}
              <span className={availabilityTone === 'green' ? 'available' : 'waitlisted'}>{availability}</span>
            </div>
          </div>
          <button
            className={`course-action ${action === 'Waitlist' ? 'secondary' : ''}`}
            disabled={!registrationActive}
            onClick={onAction}
            title={!registrationActive ? 'Registration opens when your time ticket begins' : ''}
            type="button"
          >
            {action}
          </button>
          <button className="icon-button compact" type="button" aria-label={`Remove ${code}`}>
            <Icon name="trash" size={16} />
          </button>
        </div>
        <div className={`note-row ${note ? 'has-note' : ''}`}>
          <span>{note || 'Add notes'}</span>
          <Icon name="edit" size={15} />
        </div>
      </div>
    </article>
  )
}
