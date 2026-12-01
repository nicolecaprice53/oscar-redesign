import { useLayoutEffect, useRef, useState } from 'react'
import { instructorNames, nextWaitlistPosition, type CourseResult, type ResultAction } from '../data/courses'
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
  const tableRef = useRef<HTMLElement>(null)
  const [maxHeight, setMaxHeight] = useState<number>()

  // Cap the table so six rows are visible; the rest scroll under the sticky header.
  useLayoutEffect(() => {
    const table = tableRef.current
    if (!table) return
    const measure = () => {
      const rows = table.querySelectorAll<HTMLElement>('.result-row')
      const borders = table.offsetHeight - table.clientHeight
      setMaxHeight(rows.length > 6 ? rows[6].offsetTop + borders : undefined)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(table)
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
    <section aria-label="Course search results" className="results-table" ref={tableRef} style={{ maxHeight }}>
      <div className="results-header">
        <span>Class</span>
        <span>Hours</span>
        <span>Instructor</span>
        <span>Meeting Times</span>
        <span>Campus</span>
        <span>Capacity</span>
        <span>Action</span>
      </div>
      {courses.map((course) => {
        const action = actions[course.crn]
        const expanded = expandedCrns.includes(course.crn)
        return (
          <article className="result-row" key={course.crn}>
            <div className="result-class" data-label="Class">
              <div className="result-title-line">
                <button
                  aria-expanded={expanded}
                  aria-label={`${expanded ? 'Hide' : 'Show'} details for ${course.code}`}
                  className={`result-expand ${expanded ? 'expanded' : ''}`}
                  onClick={() =>
                    setExpandedCrns((current) =>
                      current.includes(course.crn)
                        ? current.filter((crn) => crn !== course.crn)
                        : [...current, course.crn],
                    )
                  }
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
              {course.meeting.map((line) => (
                <span className="meeting-line" key={line}>
                  {line}
                </span>
              ))}
            </div>
            <div data-label="Campus">{course.campus}</div>
            <div data-label="Capacity">
              <div className="capacity-box">
                <strong>{course.seats}</strong>
                <span>{course.enrollment}</span>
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
                  <button
                    className={`result-action ${action === 'waitlist' ? 'secondary-result' : 'waitlist-result'}`}
                    disabled={!registrationActive}
                    onClick={() => onAction(course)}
                    title={!registrationActive ? 'Registration opens when your time ticket begins' : ''}
                    type="button"
                  >
                    {action === 'register' ? 'Register' : 'Waitlist'}
                  </button>
                )}
              </div>
            </div>
            {expanded && (
              <div className="expanded-course-info">
                <div>
                  <strong>Course information</strong>
                  <span>{course.description}</span>
                </div>
                <div>
                  <strong>Section details</strong>
                  <span>
                    Instructor: {course.instructor} · CRN {course.crn}
                  </span>
                </div>
                <div>
                  <strong>Meeting pattern</strong>
                  <span>{course.meeting.join(' · ')}</span>
                </div>
              </div>
            )}
          </article>
        )
      })}
    </section>
  )
}
