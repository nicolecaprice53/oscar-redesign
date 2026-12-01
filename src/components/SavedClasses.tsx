import { useState } from 'react'
import { courseResults } from '../data/courses'
import { CourseDetails } from './CourseDetails'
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
  onRemove: () => void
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
  onRemove,
  order,
  isDragging,
  onDragStart,
  onDragEnd,
  onDragEnter,
  onDrop,
  registrationActive,
}: SavedClassesProps) {
  const [expanded, setExpanded] = useState(false)
  const course = courseResults.find((result) => result.crn === crn)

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
          <button
            aria-expanded={expanded}
            className="saved-course-details"
            onClick={() => setExpanded((current) => !current)}
            type="button"
          >
            <span className="saved-course-title">
              <span className={`saved-course-chevron ${expanded ? 'expanded' : ''}`}>
                <Icon name="chevron" size={14} />
              </span>
              <span>
                <span className="course-code">{code}</span>
                <span> · {title}</span>
              </span>
            </span>
            <span className="course-meta">
              CRN {crn} · 3 hours ·{' '}
              <span className={availabilityTone === 'green' ? 'available' : 'waitlisted'}>{availability}</span>
            </span>
          </button>
          <button
            className={`course-action ${action === 'Waitlist' ? 'secondary' : ''}`}
            disabled={!registrationActive}
            onClick={onAction}
            title={!registrationActive ? 'Registration opens when your time ticket begins' : ''}
            type="button"
          >
            {action}
          </button>
          <button className="icon-button compact" onClick={onRemove} type="button" aria-label={`Remove ${code}`}>
            <Icon name="trash" size={16} />
          </button>
        </div>
        {expanded && course && <CourseDetails className="saved-course-info" course={course} />}
        <div className={`note-row ${note ? 'has-note' : ''}`}>
          <span>{note || 'Add notes'}</span>
          <Icon name="edit" size={15} />
        </div>
      </div>
    </article>
  )
}
