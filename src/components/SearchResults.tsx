import { useLayoutEffect, useRef, useState } from 'react'
import { capacityLong, instructorNames, nextWaitlistPosition, type CourseResult, type ResultAction } from '../data/courses'
import { CourseDetails } from './CourseDetails'
import { DisabledReason } from './DisabledReason'
import { Icon } from './Icon'

export function SearchResults({
  courses,
  actions,
  statusLabels,
  savedCrns,
  registrationActive,
  onSave,
  onAction,
}: {
  courses: CourseResult[]
  actions: Record<string, ResultAction>
  statusLabels: Record<string, string>
  savedCrns: Set<string>
  registrationActive: boolean
  onSave: (course: CourseResult) => void
  onAction: (course: CourseResult) => void
}) {
  const [expandedCrns, setExpandedCrns] = useState<string[]>([])
  const bodyRef = useRef<HTMLDivElement>(null)
  const [maxHeight, setMaxHeight] = useState<number>()

  // Cap the rows area at five rows plus half of the sixth, so it's obvious the list scrolls.
  useLayoutEffect(() => {
    const body = bodyRef.current
    if (!body) return
    const measure = () => {
      const rows = body.querySelectorAll<HTMLElement>('.result-row')
      setMaxHeight(rows.length > 6 ? rows[5].offsetTop + rows[5].offsetHeight / 2 : undefined)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(body)
    return () => observer.disconnect()
  }, [courses, expandedCrns])

  if (courses.length === 0) {
    return (
      <section className="no-results">
        <div className="search-circle">
          <Icon name="search" size={23} />
        </div>
        <h2>No classes found</h2>
        <p>Try a different course name, number, instructor, or filter.</p>
      </section>
    )
  }

  return (
    <section aria-label="Course search results" className="results-table">
      <div className="results-header">
        <span>Class</span>
        <span>Hours</span>
        <span>Instructor</span>
        <span>Meeting Times</span>
        <span>Campus</span>
        <span>Capacity</span>
        <span>Action</span>
      </div>
      <div className="results-body" ref={bodyRef} style={{ maxHeight }}>
      {courses.map((course) => {
        const action = actions[course.crn]
        const expanded = expandedCrns.includes(course.crn)
        const toggleExpanded = () =>
          setExpandedCrns((current) =>
            current.includes(course.crn) ? current.filter((crn) => crn !== course.crn) : [...current, course.crn],
          )
        return (
          <article
            className="result-row"
            key={course.crn}
            onClick={(event) => {
              // Clicking anywhere in the row toggles details, except on buttons/links or while selecting text
              if ((event.target as HTMLElement).closest('button, a, .disabled-reason')) return
              if (window.getSelection()?.toString()) return
              toggleExpanded()
            }}
          >
            <div className="result-class" data-label="Class">
              <div className="result-title-line">
                <button
                  aria-expanded={expanded}
                  aria-label={`${expanded ? 'Hide' : 'Show'} details for ${course.code}`}
                  className={`result-expand ${expanded ? 'expanded' : ''}`}
                  onClick={toggleExpanded}
                  type="button"
                >
                  <Icon name="chevron" size={14} />
                </button>
                <strong>{course.code}</strong>
              </div>
              <span className="result-course-title" title={course.title}>
                {course.title}
              </span>
              <small>CRN {course.crn}</small>
            </div>
            <div data-label="Hours">{course.hours}</div>
            <div data-label="Instructor">
              {instructorNames(course.instructor).map((name) => (
                <a className="instructor-line" href={`#instructor-${course.crn}`} key={name}>
                  {name}
                </a>
              ))}
            </div>
            <div data-label="Meeting Times">
              {course.days.length > 0 ? (
                <span className="meeting-days-time">
                  <DayBar days={course.days} />
                  <span className="meeting-time">{course.meeting[1]}</span>
                </span>
              ) : (
                <span className="meeting-line">–</span>
              )}
            </div>
            <div data-label="Campus">{course.campus}</div>
            <div data-label="Capacity">
              <div className={`capacity-box ${course.open ? 'capacity-open' : course.waitlistFull ? 'capacity-closed' : 'capacity-full'}`}>
                <strong>{capacityLong(course).headline}</strong>
                <span>{capacityLong(course).detail}</span>
              </div>
            </div>
            <div data-label="Action">
              <div className="result-actions">
                {action !== 'registered' && action !== 'waitlisted' && (
                  <button
                    className="result-save"
                    disabled={savedCrns.has(course.crn)}
                    onClick={() => onSave(course)}
                    type="button"
                  >
                    {savedCrns.has(course.crn) ? 'Saved' : 'Save'}
                  </button>
                )}
                {action === 'registered' ? (
                  <button className="result-action registered-result" type="button" disabled>
                    Registered ✓
                  </button>
                ) : action === 'waitlisted' ? (
                  <button className="result-action waitlisted-result" type="button" disabled>
                    {statusLabels[course.crn] || `Waitlisted #${nextWaitlistPosition(course.enrollment)}`}
                  </button>
                ) : (
                  <DisabledReason
                    reason={
                      course.waitlistFull
                        ? 'The waitlist for this section is full'
                        : !registrationActive
                          ? 'Registration opens when your time ticket begins'
                          : ''
                    }
                  >
                    <button
                      className={`result-action ${action === 'waitlist' ? 'secondary-result' : 'waitlist-result'}`}
                      disabled={!registrationActive || course.waitlistFull}
                      onClick={() => onAction(course)}
                      type="button"
                    >
                      {action === 'register' ? 'Register' : 'Waitlist'}
                    </button>
                  </DisabledReason>
                )}
              </div>
            </div>
            {expanded && <CourseDetails course={course} />}
          </article>
        )
      })}
      </div>
    </section>
  )
}

const week = [
  { day: 'Sun', letter: 'S' },
  { day: 'Mon', letter: 'M' },
  { day: 'Tue', letter: 'T' },
  { day: 'Wed', letter: 'W' },
  { day: 'Thu', letter: 'T' },
  { day: 'Fri', letter: 'F' },
  { day: 'Sat', letter: 'S' },
]

// Read-only S M T W T F S strip with the meeting days highlighted.
function DayBar({ days }: { days: string[] }) {
  return (
    <span aria-label={`Meets ${days.join(', ')}`} className="day-bar" role="img">
      {week.map(({ day, letter }) => (
        <span className={days.includes(day) ? 'meets' : ''} key={day}>
          {letter}
        </span>
      ))}
    </span>
  )
}
