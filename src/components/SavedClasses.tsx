import { useState } from 'react'
import { capacityShort, courseResults } from '../data/courses'
import { CourseDetails } from './CourseDetails'
import { DisabledReason } from './DisabledReason'
import { Icon } from './Icon'

type SavedClassesProps = {
  code: string
  title: string
  crn: string
  action: 'Register' | 'Waitlist'
  note?: string
  onNoteChange: (note: string) => void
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
  action,
  note,
  onNoteChange,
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
            {course && (
              <span className="course-meta">
                <span className={course.open ? 'available' : course.waitlistFull ? 'closed' : 'waitlisted'}>{capacityShort(course)}</span>
              </span>
            )}
          </button>
          <DisabledReason
            reason={
              course?.waitlistFull
                ? 'The waitlist for this section is full'
                : !registrationActive
                  ? 'Registration opens when your time ticket begins'
                  : ''
            }
          >
            <button
              className={`course-action ${action === 'Waitlist' ? 'secondary' : ''}`}
              disabled={!registrationActive || course?.waitlistFull}
              onClick={onAction}
              type="button"
            >
              {action}
            </button>
          </DisabledReason>
          <button className="icon-button compact" onClick={onRemove} type="button" aria-label={`Remove ${code}`}>
            <Icon name="trash" size={16} />
          </button>
        </div>
        {expanded && course && <CourseDetails className="saved-course-info" course={course} showHours />}
        <NoteEditor code={code} note={note ?? ''} onSave={onNoteChange} />
      </div>
    </article>
  )
}

function NoteEditor({ code, note, onSave }: { code: string; note: string; onSave: (note: string) => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(note)

  const startEditing = () => {
    setDraft(note)
    setEditing(true)
  }
  const save = () => {
    onSave(draft.trim())
    setEditing(false)
  }

  if (!editing) {
    return (
      <button
        aria-label={note ? `Edit note for ${code}` : `Add a note for ${code}`}
        className={`note-row ${note ? 'has-note' : ''}`}
        onClick={startEditing}
        type="button"
      >
        <span>{note || 'Add notes'}</span>
        <Icon name="edit" size={15} />
      </button>
    )
  }

  return (
    <div className="note-editor">
      <textarea
        aria-label={`Note for ${code}`}
        autoFocus
        maxLength={200}
        onChange={(event) => setDraft(event.target.value)}
        onFocus={(event) => event.currentTarget.select()}
        onKeyDown={(event) => {
          // Enter saves, Shift+Enter adds a line break, Escape cancels
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            save()
          } else if (event.key === 'Escape') {
            setEditing(false)
          }
        }}
        placeholder="Add a note about this class"
        rows={2}
        value={draft}
      />
      <div className="note-editor-actions">
        <button className="outline-button note-cancel" onClick={() => setEditing(false)} type="button">
          Cancel
        </button>
        <button className="note-save" onClick={save} type="button">
          Save
        </button>
      </div>
    </div>
  )
}
