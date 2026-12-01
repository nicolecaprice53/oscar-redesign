import { useEffect, useRef, useState } from 'react'

const Icon = ({
  name,
  size = 18,
  className = '',
}: {
  name:
    | 'grid'
    | 'gear'
    | 'bell'
    | 'chevron'
    | 'search'
    | 'close'
    | 'calendar'
    | 'trash'
    | 'edit'
    | 'grip'
    | 'external'
  size?: number
  className?: string
}) => {
  const paths: Record<typeof name, React.ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="5" height="5" rx="1" />
        <rect x="16" y="3" width="5" height="5" rx="1" />
        <rect x="3" y="16" width="5" height="5" rx="1" />
        <rect x="16" y="16" width="5" height="5" rx="1" />
      </>
    ),
    gear: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V21h-4v-.08A1.7 1.7 0 0 0 9 19.37a1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.63 15 1.7 1.7 0 0 0 3.08 14H3v-4h.08A1.7 1.7 0 0 0 4.63 9a1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.63h.01A1.7 1.7 0 0 0 10 3.08V3h4v.08A1.7 1.7 0 0 0 15 4.63a1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.37 9v.01A1.7 1.7 0 0 0 20.92 10H21v4h-.08A1.7 1.7 0 0 0 19.4 15Z" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    chevron: <path d="m8 10 4 4 4-4" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12" />
        <path d="m18 6-12 12" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    trash: (
      <>
        <path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6" />
      </>
    ),
    edit: (
      <>
        <path d="m14 5 5 5M4 20l4.5-1L19 8.5a2 2 0 0 0-5-5L3.5 14 3 19.5Z" />
        <path d="M12 20h9" />
      </>
    ),
    grip: (
      <>
        <circle cx="9" cy="7" r="1" fill="currentColor" stroke="none" />
        <circle cx="15" cy="7" r="1" fill="currentColor" stroke="none" />
        <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="9" cy="17" r="1" fill="currentColor" stroke="none" />
        <circle cx="15" cy="17" r="1" fill="currentColor" stroke="none" />
      </>
    ),
    external: (
      <>
        <path d="M14 3h7v7M10 14 21 3" />
        <path d="M21 14v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h6" />
      </>
    ),
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      width={size}
    >
      {paths[name]}
    </svg>
  )
}

type SavedCourseProps = {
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

function SavedCourse({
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
}: SavedCourseProps) {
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

type CourseResult = {
  code: string
  title: string
  crn: string
  hours: number
  instructor: string
  meeting: string[]
  campus: string
  seats: string
  enrollment: string
  online: boolean
  open: boolean
  initialAction: ResultAction
  courseNumber: number
  startTime: string
  endTime: string
  days: string[]
}

type RegistrationRow = {
  title: string
  details: string
  crn: string
  hours: number
  status: 'registered' | 'waitlisted'
  statusLabel: string
}

type ResultAction = 'registered' | 'register' | 'waitlist' | 'waitlisted'

const courseResults: CourseResult[] = [
  {
    code: 'CS 6750 O01',
    title: 'Human-Computer Interaction',
    crn: '27512',
    hours: 3,
    instructor: 'Joyner, David',
    meeting: ['–'],
    campus: 'Online',
    seats: '13 seats available',
    enrollment: '87/100 filled',
    online: true,
    open: true,
    initialAction: 'registered',
    courseNumber: 6750,
    startTime: '',
    endTime: '',
    days: [],
  },
  {
    code: 'CS 6750 OAN',
    title: 'Human-Computer Interaction',
    crn: '27519',
    hours: 3,
    instructor: 'Joyner, David',
    meeting: ['–'],
    campus: 'Online',
    seats: '100/100 filled',
    enrollment: '5/200 waitlisted',
    online: true,
    open: false,
    initialAction: 'waitlist',
    courseNumber: 6750,
    startTime: '',
    endTime: '',
    days: [],
  },
  {
    code: 'CS 6460 A',
    title: 'Educational Technology',
    crn: '31044',
    hours: 3,
    instructor: 'Roberts, Jessica',
    meeting: ['Mon/Wed', '12:30 PM – 01:45 PM'],
    campus: 'Georgia Tech-Atlanta',
    seats: '5 seats available',
    enrollment: '95/100 filled',
    online: false,
    open: true,
    initialAction: 'register',
    courseNumber: 6460,
    startTime: '12:30',
    endTime: '13:45',
    days: ['Mon', 'Wed'],
  },
  {
    code: 'CS 6300 001',
    title: 'Software Development Process',
    crn: '27631',
    hours: 3,
    instructor: 'Orso, Alessandro',
    meeting: ['–'],
    campus: 'Online',
    seats: '22 seats available',
    enrollment: '78/100 filled',
    online: true,
    open: true,
    initialAction: 'register',
    courseNumber: 6300,
    startTime: '',
    endTime: '',
    days: [],
  },
  {
    code: 'CS 7646 001',
    title: 'Machine Learning for Trading',
    crn: '27845',
    hours: 3,
    instructor: 'Balch, Tucker',
    meeting: ['–'],
    campus: 'Online',
    seats: '100/100 filled',
    enrollment: '12/100 waitlisted',
    online: true,
    open: false,
    initialAction: 'waitlist',
    courseNumber: 7646,
    startTime: '',
    endTime: '',
    days: [],
  },
  {
    code: 'CS 6440 001',
    title: 'Intro to Health Informatics',
    crn: '27702',
    hours: 3,
    instructor: 'Stasko, John',
    meeting: ['–'],
    campus: 'Online',
    seats: '8 seats available',
    enrollment: '92/100 filled',
    online: true,
    open: true,
    initialAction: 'register',
    courseNumber: 6440,
    startTime: '',
    endTime: '',
    days: [],
  },
  {
    code: 'CS 7470 O01',
    title: 'Mobile and Ubiquitous Computing',
    crn: '28965',
    hours: 3,
    instructor: 'Abowd, Gregory',
    meeting: ['–'],
    campus: 'Online',
    seats: '100/100 filled',
    enrollment: '20/100 waitlisted',
    online: true,
    open: false,
    initialAction: 'waitlisted',
    courseNumber: 7470,
    startTime: '',
    endTime: '',
    days: [],
  },
]

function nextWaitlistPosition(waitlistText: string) {
  const match = waitlistText.match(/(\d+)\s*\/\s*\d+\s+waitlisted/i)
  return match ? Number(match[1]) + 1 : 1
}

function savedCourseAvailability(course: RegistrationRow) {
  const catalogCourse = courseResults.find((result) => result.crn === course.crn)
  if (course.status === 'waitlisted') {
    const waitlistCapacity = catalogCourse?.enrollment.match(/\d+\s*\/\s*\d+\s+waitlisted/i)?.[0]
    return `Full · ${waitlistCapacity || '0/100 waitlisted'}`
  }
  if (catalogCourse?.seats.toLowerCase().includes('seats available')) {
    return catalogCourse.seats
  }
  const fallbackSeats = (Number(course.crn.slice(-2)) % 16) + 4
  return `${fallbackSeats} seats available`
}

function SearchResults({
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
    <section className="results-table" aria-label="Course search results">
      <div className="results-header">
        <span>Class</span>
        <span>Hours</span>
        <span>Instructor</span>
        <span>Meeting times</span>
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
              <span>{course.title}</span>
              <small>CRN {course.crn}</small>
            </div>
            <div data-label="Hours">{course.hours}</div>
            <div data-label="Instructor">
              <a href={`#instructor-${course.crn}`}>{course.instructor}</a>
            </div>
            <div data-label="Meeting times">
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
                  <span>
                    {course.title} is a {course.hours}-credit course offered through {course.campus}.
                  </span>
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

function InformationPage({
  registrations,
  onWithdraw,
}: {
  registrations: RegistrationRow[]
  onWithdraw: (course: RegistrationRow) => void
}) {
  const [holdCleared, setHoldCleared] = useState(false)
  const [calendarAdded, setCalendarAdded] = useState(false)
  const registeredHours = registrations.reduce((total, course) => total + course.hours, 0)
  const overMaximum = registeredHours > 7

  return (
    <main className="information-main">
      <h1>Information</h1>
      <section className="information-panel">
        <p className="information-intro">Review your registration window and credits.</p>
        <div className="summary-grid">
          <article className="summary-box ticket-summary">
            <span>Registration time ticket</span>
            <strong>Tue, Nov 24 · 10:00 AM ET</strong>
            <div className="ticket-summary-bottom">
              <small>Ends Fri, Dec 18 · 5:00 PM ET</small>
              <button className="outline-button calendar-add" type="button" onClick={() => setCalendarAdded(true)}>
                {calendarAdded ? 'Added to Calendar' : 'Add to Calendar'}
              </button>
            </div>
            <a className="ticket-timetables-link" href="https://registrar.gatech.edu/registration/time-tickets">
              Registration timetables <Icon name="external" size={11} />
            </a>
          </article>
          <article className="summary-box">
            <span>Registered credits</span>
            <strong className={overMaximum ? 'hours-over-maximum' : ''}>{registeredHours} hours</strong>
            <small>Limit: 7 hours</small>
          </article>
        </div>

        <div className={`registration-hold ${holdCleared ? 'hold-cleared' : ''}`}>
          <div>
            <strong>
              {holdCleared
                ? 'Financial Responsibility Agreement completed'
                : 'Registration hold: Financial Responsibility Agreement'}
            </strong>
            <span>
              {holdCleared ? 'This registration hold has been cleared.' : 'Registration is blocked until this hold is cleared.'}
            </span>
          </div>
          {!holdCleared && (
            <button type="button" onClick={() => setHoldCleared(true)}>
              Fix this hold
            </button>
          )}
        </div>

        <h2 className="information-registration-title">Your registration</h2>
        <div className="information-table">
          <div className="information-table-header">
            <span>Title</span>
            <span>Details</span>
            <span>Instructor</span>
            <span>Hours</span>
            <span>CRN</span>
            <span>Status</span>
          </div>
          {registrations.map((course) => (
            <div className="information-table-row" key={course.crn}>
              <span>{course.title}</span>
              <span>{course.details}</span>
              <span>{courseResults.find((result) => result.crn === course.crn)?.instructor ?? '–'}</span>
              <span>{course.hours}</span>
              <span>{course.crn}</span>
              <span className="information-status-cell">
                <b className={`status ${course.status === 'waitlisted' ? 'waitlist-status' : 'registered-status'}`}>
                  {course.statusLabel}
                </b>
                <button className="withdraw-button" onClick={() => onWithdraw(course)} type="button">
                  Withdraw
                </button>
              </span>
            </div>
          ))}
        </div>
        <div className={`information-hours ${overMaximum ? 'hours-over-maximum' : ''}`}>
          Total Hours | Registered: {registeredHours} | Maximum: 7
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'register' | 'information'>('register')
  const [registrationActive, setRegistrationActive] = useState(
    () => new URLSearchParams(window.location.search).get('registration') !== 'countdown',
  )
  const [countdownSeconds, setCountdownSeconds] = useState(2 * 60 * 60)
  const [query, setQuery] = useState('')
  const [queryInput, setQueryInput] = useState('')
  const [subject, setSubject] = useState('')
  const [courseNumber, setCourseNumber] = useState('')
  const [courseNumberInput, setCourseNumberInput] = useState('')
  const [title, setTitle] = useState('')
  const [titleInput, setTitleInput] = useState('')
  const [section, setSection] = useState('')
  const [onlineOnly, setOnlineOnly] = useState(false)
  const [inPersonOnly, setInPersonOnly] = useState(false)
  const [openOnly, setOpenOnly] = useState(false)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [instructors, setInstructors] = useState<string[]>([])
  const [instructorInput, setInstructorInput] = useState('')
  const [courseMin, setCourseMin] = useState('')
  const [courseMax, setCourseMax] = useState('')
  const [creditMin, setCreditMin] = useState('')
  const [creditMax, setCreditMax] = useState('')
  const [startTime, setStartTime] = useState('')
  const [endTime, setEndTime] = useState('')
  const [meetingDays, setMeetingDays] = useState<string[]>([])
  const [activeSuggestions, setActiveSuggestions] = useState<
    'search' | 'courseNumber' | 'title' | 'instructor' | null
  >(null)
  const [resultActions, setResultActions] = useState<Record<string, ResultAction>>(
    Object.fromEntries(courseResults.map((course) => [course.crn, course.initialAction])),
  )
  const [registrations, setRegistrations] = useState<RegistrationRow[]>([
    {
      title: 'Mobile and Ubiquitous Computing',
      details: 'CS 7470 O01',
      crn: '28965',
      hours: 3,
      status: 'waitlisted',
      statusLabel: 'Waitlisted #6',
    },
    {
      title: 'Human-Computer Interaction',
      details: 'CS 6750 O01',
      crn: '27512',
      hours: 3,
      status: 'registered',
      statusLabel: 'Registered ✓',
    },
  ])
  const [removedSavedCourses, setRemovedSavedCourses] = useState<string[]>([])
  const [withdrawnSavedCourses, setWithdrawnSavedCourses] = useState<RegistrationRow[]>([])
  const [savedCourseOrder, setSavedCourseOrder] = useState(['27631', '27845', '27702'])
  const [draggedCourse, setDraggedCourse] = useState<string | null>(null)
  const lastDragTarget = useRef<string | null>(null)
  const registeredHours = registrations.reduce((total, course) => total + course.hours, 0)
  const overMaximum = registeredHours > 7

  useEffect(() => {
    if (registrationActive) return
    const timer = window.setInterval(() => {
      setCountdownSeconds((seconds) => {
        if (seconds <= 1) {
          window.clearInterval(timer)
          setRegistrationActive(true)
          return 0
        }
        return seconds - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [registrationActive])

  const countdownLabel = [Math.floor(countdownSeconds / 3600), Math.floor((countdownSeconds % 3600) / 60), countdownSeconds % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':')

  const addSavedCourseToRegistration = (course: RegistrationRow) => {
    setRegistrations((current) =>
      current.some((registeredCourse) => registeredCourse.crn === course.crn) ? current : [...current, course],
    )
    setRemovedSavedCourses((current) => [...current, course.crn])
    setWithdrawnSavedCourses((current) => current.filter((savedCourse) => savedCourse.crn !== course.crn))
    setResultActions((current) => ({
      ...current,
      [course.crn]: course.status === 'waitlisted' ? 'waitlisted' : 'registered',
    }))
  }

  const withdrawCourse = (course: RegistrationRow) => {
    const catalogCourse = courseResults.find((result) => result.crn === course.crn)
    const savedCourse =
      catalogCourse && !catalogCourse.open
        ? {
            ...course,
            status: 'waitlisted' as const,
            statusLabel: `Waitlisted #${nextWaitlistPosition(catalogCourse.enrollment)}`,
          }
        : course
    setRegistrations((current) => current.filter((registeredCourse) => registeredCourse.crn !== course.crn))
    if (['27631', '27845', '27702'].includes(course.crn)) {
      setRemovedSavedCourses((current) => current.filter((crn) => crn !== course.crn))
    } else {
      setWithdrawnSavedCourses((current) =>
        current.some((existingCourse) => existingCourse.crn === course.crn) ? current : [...current, savedCourse],
      )
      setSavedCourseOrder((current) => (current.includes(course.crn) ? current : [...current, course.crn]))
    }
    if (catalogCourse) {
      setResultActions((current) => ({
        ...current,
        [course.crn]: catalogCourse.open ? 'register' : 'waitlist',
      }))
    }
  }

  const saveSearchCourse = (course: CourseResult) => {
    const savedCourse: RegistrationRow = {
      title: course.title,
      details: course.code,
      crn: course.crn,
      hours: course.hours,
      status: course.open ? 'registered' : 'waitlisted',
      statusLabel: course.open
        ? 'Registered ✓'
        : `Waitlisted #${nextWaitlistPosition(course.enrollment)}`,
    }
    setWithdrawnSavedCourses((current) =>
      current.some((existingCourse) => existingCourse.crn === course.crn)
        ? current
        : [...current, savedCourse],
    )
    setSavedCourseOrder((current) => (current.includes(course.crn) ? current : [...current, course.crn]))
  }

  const moveSavedCourse = (targetCrn: string) => {
    if (!draggedCourse || draggedCourse === targetCrn || lastDragTarget.current === targetCrn) return
    lastDragTarget.current = targetCrn
    setSavedCourseOrder((current) => {
      const next = [...current]
      const draggedIndex = next.indexOf(draggedCourse)
      const targetIndex = next.indexOf(targetCrn)
      if (draggedIndex === -1 || targetIndex === -1) return current
      next.splice(draggedIndex, 1)
      next.splice(targetIndex, 0, draggedCourse)
      return next
    })
  }

  const finishSavedCourseDrag = () => {
    setDraggedCourse(null)
    lastDragTarget.current = null
  }

  const hasAdvancedFilters = Boolean(
    instructors.length ||
      courseMin ||
      courseMax ||
      creditMin ||
      creditMax ||
      startTime ||
      endTime ||
      meetingDays.length,
  )
  const hasSearch = Boolean(
    query.trim() ||
      subject ||
      courseNumber ||
      title ||
      section ||
      onlineOnly ||
      inPersonOnly ||
      openOnly ||
      hasAdvancedFilters,
  )
  const toMinutes = (value: string) => {
    if (!value) return 0
    const [hours, minutes] = value.split(':').map(Number)
    return hours * 60 + minutes
  }
  const searchSuggestions = queryInput.trim()
    ? courseResults.filter((course) =>
        `${course.code} ${course.title} ${course.crn} ${course.instructor}`
          .toLowerCase()
          .includes(queryInput.trim().toLowerCase()),
      )
    : []
  const courseNumberSuggestions = [
    ...new Set(
      courseResults
        .map((course) => String(course.courseNumber))
        .filter((number) => number.includes(courseNumberInput.trim())),
    ),
  ]
  const titleSuggestions = [
    ...new Set(
      courseResults
        .map((course) => course.title)
        .filter((courseTitle) => courseTitle.toLowerCase().includes(titleInput.trim().toLowerCase())),
    ),
  ]
  const instructorSuggestions = [...new Set(courseResults.map((course) => course.instructor))].filter(
    (instructor) =>
      instructor.toLowerCase().includes(instructorInput.trim().toLowerCase()) && !instructors.includes(instructor),
  )
  const timeOptions = Array.from({ length: 61 }, (_, index) => {
    const totalMinutes = 7 * 60 + index * 15
    const hours = Math.floor(totalMinutes / 60)
    const minutes = totalMinutes % 60
    const period = hours >= 12 ? 'PM' : 'AM'
    return {
      value: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
      label: `${hours % 12 || 12}:${String(minutes).padStart(2, '0')} ${period}`,
    }
  })
  const filteredCourses = courseResults.filter((course) => {
    const haystack = `${course.code} ${course.title} ${course.crn} ${course.instructor} ${course.campus}`.toLowerCase()
    return (
      (!query.trim() || haystack.includes(query.trim().toLowerCase())) &&
      (!subject || course.code.startsWith(subject)) &&
      (!courseNumber.trim() || course.code.toLowerCase().includes(courseNumber.trim().toLowerCase())) &&
      (!title.trim() || course.title.toLowerCase().includes(title.trim().toLowerCase())) &&
      (!section.trim() || course.code.toLowerCase().endsWith(section.trim().toLowerCase())) &&
      (!onlineOnly || course.online) &&
      (!inPersonOnly || !course.online) &&
      (!openOnly || course.open) &&
      (!instructors.length || instructors.includes(course.instructor)) &&
      (!courseMin || course.courseNumber >= Number(courseMin)) &&
      (!courseMax || course.courseNumber <= Number(courseMax)) &&
      (!creditMin || course.hours >= Number(creditMin)) &&
      (!creditMax || course.hours <= Number(creditMax)) &&
      (!startTime || course.online || (course.startTime && toMinutes(course.startTime) >= toMinutes(startTime))) &&
      (!endTime || course.online || (course.endTime && toMinutes(course.endTime) <= toMinutes(endTime))) &&
      (!meetingDays.length || meetingDays.some((day) => course.days.includes(day)))
    )
  })
  const visibleSavedCrns = new Set([
    ...['27631', '27845', '27702'].filter((crn) => !removedSavedCourses.includes(crn)),
    ...withdrawnSavedCourses.map((course) => course.crn),
  ])

  return (
    <div className="app-shell">
      <aside className="prototype-toolbar" aria-label="Prototype controls">
        <div>
          <strong>Tester controls</strong>
        </div>
        <div className="prototype-switch" role="group" aria-label="Choose registration state">
          <button
            className={registrationActive ? 'active' : ''}
            onClick={() => setRegistrationActive(true)}
            type="button"
          >
            Registration open
          </button>
          <button
            className={!registrationActive ? 'active' : ''}
            onClick={() => {
              setCountdownSeconds(2 * 60 * 60)
              setRegistrationActive(false)
            }}
            type="button"
          >
            Registration closed
          </button>
        </div>
      </aside>
      <header>
        <div className="topbar">
          <div className="brand-group">
            <Icon className="apps-icon" name="grid" size={18} />
            <svg
              aria-label="Georgia Tech GT logo"
              className="gt-logo"
              data-name="GT Logo"
              role="img"
              viewBox="0 0 250 158"
            >
              <g data-name="Interlocking GT" transform="matrix(.81578 0 0 .81578 1.1766 1.1197)">
                <path
                  data-name="GT outline"
                  d="m120 60.7v49.5h27.6l2.7-14.1h8.6c-5.1 21.4-28.7 35.6-56.4 33.4-26.3-2-54.5-16.9-54.4-44.7.1-30.7 27.6-48.4 53.3-49.5 17.2-.7 36.5 5.9 50.4 17.4.8.7 1 .8 1.1.9s.2.1.9.7l.8.6h30.7V0h-31.9v15.3C140.4 7.7 119.8.4 96.1.5 69 .6 42.6 11.7 23.6 30.9 8.1 46.7-.2 65.9 0 85.2c.2 18.9 8.8 37 24 50.9 19.4 17.7 47.8 26.9 75.8 24.6 21.8-1.8 41.2-6.6 55.4-13.7v5.4H189V96.2h8.1v62.5h-16.2v31.9h74.9v-31.9h-16.2V96.1h34.2l2.5 14.1H304v-49.5H120Z"
                />
                <path
                  data-name="GT inset"
                  d="M125.4 104.8H143l2.7-14.1h19.6l-.5 3.1c-3.9 25.9-30.9 43.6-62.8 41.2-28.7-2.2-59.5-18.9-59.4-50.1.1-29.9 25.3-53.5 58.5-54.9 18.5-.8 39.2 6.3 54.1 18.6.6.5.6.5.7.6s.2.1.5.4h23.3V5.4h-21v19.2l-4.5-2.3c-11.5-8-32.6-16.4-57.6-16.4h-.4c-25.8.1-50.8 10.6-68.7 28.8C13.1 49.4 5.2 67.3 5.5 85.1c.2 17.4 8.1 34.1 22.2 46.9 18.3 16.7 45.1 25.4 71.7 23.2 23.2-1.9 43.5-7.3 57.3-15.2l4.1-2.4-.1 9.3h22.8V90.7h19v73.4h-16.2v21h64v-21h-16.2V90.7h44.2l2.5 14.1h17.7V66.1H125.4v38.7Z"
                />
              </g>
            </svg>
            <div className="brand-name">Georgia Tech</div>
            <div className="brand-divider" />
            <div className="product-name">OSCAR Registration</div>
          </div>
          <div className="account-group">
            <button className="header-icon" type="button" aria-label="Settings">
              <Icon name="gear" size={21} />
            </button>
            <div className="avatar">SN</div>
            <span className="student-name">Student Name</span>
          </div>
        </div>

        <div className="header-actions">
          <button className="term-select" type="button">
            <span>Spring 2027 (latest)</span>
            <Icon name="chevron" size={15} />
          </button>
          <div className="history-group">
            <button className="outline-button history-button" type="button">
              Registration History
            </button>
            <button className="notification-button" type="button" aria-label="Notifications">
              <Icon name="bell" size={20} />
              <span className="notification-badge">1</span>
            </button>
          </div>
        </div>

        <nav className="tabs" aria-label="Registration sections">
          <button
            className={`tab ${activeTab === 'register' ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
          <button
            className={`tab information-tab ${activeTab === 'information' ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveTab('information')}
          >
            Registration Information
          </button>
        </nav>
      </header>

      {activeTab === 'information' ? (
        <InformationPage onWithdraw={withdrawCourse} registrations={registrations} />
      ) : (
      <main>
        <section className="ticket-banner" aria-label="Registration time ticket">
          <div className="ticket-copy">
            <strong>
              {registrationActive
                ? 'Your registration time ticket is active'
                : 'Your next registration time ticket: Tue, Nov 24, 2026 at 10:00 AM ET'}
            </strong>
            <div>
              Spring 2027 Phase I registration closes Fri, Dec 18, 2026 at 5:00 PM ET.
            </div>
          </div>
          <div className="ticket-actions">
            <div
              aria-label={registrationActive ? 'Registration is active' : `Registration opens in ${countdownLabel}`}
              className={`countdown ${registrationActive ? 'registration-open' : ''}`}
            >
              {registrationActive ? 'Registration is open' : `Opens in ${countdownLabel}`}
            </div>
            <button className="outline-button calendar-add" type="button">
              Add to Calendar
            </button>
          </div>
          <button className="banner-close" type="button" aria-label="Dismiss notification">
            <Icon name="close" size={16} />
          </button>
        </section>

        <h1>Register for Classes</h1>

        <section aria-label="Course search">
          <div className="suggestion-field-wrap search-suggestion-wrap">
            <label className="search-field">
              <Icon name="search" size={17} />
              <input
                aria-autocomplete="list"
                aria-label="Search courses"
                onBlur={() => window.setTimeout(() => setActiveSuggestions(null), 120)}
                onChange={(event) => {
                  setQueryInput(event.target.value)
                  setActiveSuggestions('search')
                }}
                onFocus={() => setActiveSuggestions('search')}
                placeholder="Search by course name, subject, number, keyword, CRN, instructor or section"
                type="search"
                value={queryInput}
              />
            </label>
            {activeSuggestions === 'search' && searchSuggestions.length > 0 && (
              <div className="suggestions-menu search-suggestions" role="listbox">
                {searchSuggestions.map((course) => (
                  <button
                    key={course.crn}
                    onClick={() => {
                      setQuery(course.code)
                      setQueryInput(`${course.code} · ${course.title}`)
                      setActiveSuggestions(null)
                    }}
                    onMouseDown={(event) => event.preventDefault()}
                    role="option"
                    type="button"
                  >
                    <strong>{course.code}</strong>
                    <span>{course.title}</span>
                    <small>CRN {course.crn} · {course.instructor}</small>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="filters-panel">
            <div className="filters-label">FILTERS</div>
            <div className="filter-grid">
              <select className="field select-field" value={subject} onChange={(event) => setSubject(event.target.value)}>
                <option value="">Subject</option>
                <option value="CS">Computer Science (CS)</option>
                <option value="ISYE">Industrial &amp; Systems Engineering (ISYE)</option>
                <option value="CSE">Computational Science &amp; Engineering (CSE)</option>
                <option value="INTA">International Affairs (INTA)</option>
              </select>
              <div className="suggestion-field-wrap">
                <input
                  aria-autocomplete="list"
                  className="field"
                  onBlur={() => window.setTimeout(() => setActiveSuggestions(null), 120)}
                  onChange={(event) => {
                    setCourseNumberInput(event.target.value)
                    setActiveSuggestions('courseNumber')
                  }}
                  onFocus={() => setActiveSuggestions('courseNumber')}
                  placeholder="Course Number"
                  value={courseNumberInput}
                />
                {activeSuggestions === 'courseNumber' &&
                  courseNumberInput.trim() &&
                  courseNumberSuggestions.length > 0 && (
                    <div className="suggestions-menu compact-suggestions" role="listbox">
                      {courseNumberSuggestions.map((number) => (
                        <button
                          key={number}
                          onClick={() => {
                            setCourseNumber(number)
                            setCourseNumberInput(number)
                            setActiveSuggestions(null)
                          }}
                          onMouseDown={(event) => event.preventDefault()}
                          role="option"
                          type="button"
                        >
                          {number}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
              <div className="suggestion-field-wrap">
                <input
                  aria-autocomplete="list"
                  className="field"
                  onBlur={() => window.setTimeout(() => setActiveSuggestions(null), 120)}
                  onChange={(event) => {
                    setTitleInput(event.target.value)
                    setActiveSuggestions('title')
                  }}
                  onFocus={() => setActiveSuggestions('title')}
                  placeholder="Title"
                  value={titleInput}
                />
                {activeSuggestions === 'title' && titleInput.trim() && titleSuggestions.length > 0 && (
                  <div className="suggestions-menu compact-suggestions" role="listbox">
                    {titleSuggestions.map((courseTitle) => (
                      <button
                        key={courseTitle}
                        onClick={() => {
                          setTitle(courseTitle)
                          setTitleInput(courseTitle)
                          setActiveSuggestions(null)
                        }}
                        onMouseDown={(event) => event.preventDefault()}
                        role="option"
                        type="button"
                      >
                        {courseTitle}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <select
                className="field select-field section-field"
                onChange={(event) => setSection(event.target.value)}
                value={section}
              >
                <option value="">Section (A, O01, OAN, OCY)</option>
                <option value="A">A</option>
                <option value="O01">O01</option>
                <option value="OAN">OAN</option>
                <option value="OCY">OCY</option>
              </select>
              <label className="check-label">
                <input
                  checked={onlineOnly}
                  onChange={(event) => {
                    setOnlineOnly(event.target.checked)
                    if (event.target.checked) setInPersonOnly(false)
                  }}
                  type="checkbox"
                />{' '}
                <span>Online classes</span>
              </label>
              <label className="check-label">
                <input
                  checked={inPersonOnly}
                  onChange={(event) => {
                    setInPersonOnly(event.target.checked)
                    if (event.target.checked) setOnlineOnly(false)
                  }}
                  type="checkbox"
                />{' '}
                <span>In-person classes</span>
              </label>
              <label className="check-label">
                <input checked={openOnly} onChange={(event) => setOpenOnly(event.target.checked)} type="checkbox" />{' '}
                <span>Open sections</span>
              </label>
            </div>
          </div>

          <button
            aria-expanded={advancedOpen}
            className="advanced-filters"
            onClick={() => setAdvancedOpen((open) => !open)}
            type="button"
          >
            <span>Advanced Filters (5 more)</span>
            <Icon className={advancedOpen ? 'advanced-chevron open' : 'advanced-chevron'} name="chevron" size={15} />
          </button>
          {advancedOpen && (
            <div className="advanced-panel">
              <div className="advanced-control instructor-control">
                <label>Instructor(s)</label>
                <div className="instructor-picker">
                  <input
                    aria-autocomplete="list"
                    onBlur={() => window.setTimeout(() => setActiveSuggestions(null), 120)}
                    onChange={(event) => {
                      setInstructorInput(event.target.value)
                      setActiveSuggestions('instructor')
                    }}
                    onFocus={() => setActiveSuggestions('instructor')}
                    placeholder="Search instructors"
                    type="text"
                    value={instructorInput}
                  />
                  {activeSuggestions === 'instructor' &&
                    instructorInput.trim() &&
                    instructorSuggestions.length > 0 && (
                      <div className="suggestions-menu instructor-suggestions" role="listbox">
                        {instructorSuggestions.map((instructor) => (
                          <button
                            key={instructor}
                            onClick={() => {
                              setInstructors((current) => [...current, instructor])
                              setInstructorInput('')
                              setActiveSuggestions(null)
                            }}
                            onMouseDown={(event) => event.preventDefault()}
                            role="option"
                            type="button"
                          >
                            {instructor}
                          </button>
                        ))}
                      </div>
                    )}
                </div>
                {instructors.length > 0 && (
                  <div className="instructor-pills">
                    {instructors.map((instructor) => (
                      <span className="instructor-pill" key={instructor}>
                        {instructor}
                        <button
                          aria-label={`Remove ${instructor}`}
                          onClick={() =>
                            setInstructors((current) => current.filter((name) => name !== instructor))
                          }
                          type="button"
                        >
                          <Icon name="close" size={12} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <fieldset className="advanced-control range-control">
                <legend>Course Number Range</legend>
                <div>
                  <input
                    aria-label="Minimum course number"
                    inputMode="numeric"
                    onChange={(event) => setCourseMin(event.target.value)}
                    placeholder="Min"
                    type="number"
                    value={courseMin}
                  />
                  <span>to</span>
                  <input
                    aria-label="Maximum course number"
                    inputMode="numeric"
                    onChange={(event) => setCourseMax(event.target.value)}
                    placeholder="Max"
                    type="number"
                    value={courseMax}
                  />
                </div>
              </fieldset>

              <fieldset className="advanced-control range-control">
                <legend>Credit Hour Range</legend>
                <div>
                  <input
                    aria-label="Minimum credit hours"
                    min="0"
                    onChange={(event) => setCreditMin(event.target.value)}
                    placeholder="Min"
                    type="number"
                    value={creditMin}
                  />
                  <span>to</span>
                  <input
                    aria-label="Maximum credit hours"
                    min="0"
                    onChange={(event) => setCreditMax(event.target.value)}
                    placeholder="Max"
                    type="number"
                    value={creditMax}
                  />
                </div>
              </fieldset>

              <fieldset className="advanced-control range-control time-control">
                <legend>Meeting Time Range</legend>
                <div>
                  <select
                    aria-label="Earliest start time"
                    className={!startTime ? 'placeholder-select' : ''}
                    onChange={(event) => setStartTime(event.target.value)}
                    value={startTime}
                  >
                    <option value="">Any start</option>
                    {timeOptions.map((time) => (
                      <option key={`start-${time.value}`} value={time.value}>
                        {time.label}
                      </option>
                    ))}
                  </select>
                  <span>to</span>
                  <select
                    aria-label="Latest end time"
                    className={!endTime ? 'placeholder-select' : ''}
                    onChange={(event) => setEndTime(event.target.value)}
                    value={endTime}
                  >
                    <option value="">Any end</option>
                    {timeOptions.map((time) => (
                      <option key={`end-${time.value}`} value={time.value}>
                        {time.label}
                      </option>
                    ))}
                  </select>
                </div>
              </fieldset>

              <fieldset className="advanced-control days-control">
                <legend>Meeting Days</legend>
                <div className="day-options">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                    <label key={day}>
                      <input
                        checked={meetingDays.includes(day)}
                        onChange={(event) =>
                          setMeetingDays((current) =>
                            event.target.checked ? [...current, day] : current.filter((item) => item !== day),
                          )
                        }
                        type="checkbox"
                      />
                      <span>{day}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          )}
        </section>

        {hasSearch ? (
          <SearchResults
            actions={resultActions}
            courses={filteredCourses}
            onSave={saveSearchCourse}
            onAction={(course) => {
              const joiningWaitlist = resultActions[course.crn] === 'waitlist'
              const registration: RegistrationRow = {
                title: course.title,
                details: course.code,
                crn: course.crn,
                hours: course.hours,
                status: joiningWaitlist ? 'waitlisted' : 'registered',
                statusLabel: joiningWaitlist
                  ? `Waitlisted #${nextWaitlistPosition(course.enrollment)}`
                  : 'Registered ✓',
              }
              setResultActions((current) => ({
                ...current,
                [course.crn]: joiningWaitlist ? 'waitlisted' : 'registered',
              }))
              setRegistrations((current) =>
                current.some((registeredCourse) => registeredCourse.crn === course.crn)
                  ? current
                  : [...current, registration],
              )
              setRemovedSavedCourses((current) =>
                current.includes(course.crn) ? current : [...current, course.crn],
              )
              setWithdrawnSavedCourses((current) =>
                current.filter((savedCourse) => savedCourse.crn !== course.crn),
              )
            }}
            registrationActive={registrationActive}
            savedCrns={visibleSavedCrns}
            statusLabels={Object.fromEntries(registrations.map((course) => [course.crn, course.statusLabel]))}
          />
        ) : (
        <section className="empty-search">
          <div className="search-circle">
            <Icon name="search" size={23} />
          </div>
          <h2>Search for classes to add</h2>
          <p>
            Enter a course name, subject, number, CRN or instructor above, or use the
            <br className="desktop-break" /> filters to browse. Register or save sections for later.
          </p>
        </section>
        )}

        <div className="dashboard-grid">
          <section className="card saved-card">
            <h2>Saved classes</h2>
            <div className="saved-list">
              {!removedSavedCourses.includes('27631') && (
                <SavedCourse
                  action="Register"
                  availability="22 seats available"
                  availabilityTone="green"
                  code="CS 6300 001"
                  crn="27631"
                  isDragging={draggedCourse === '27631'}
                  onAction={() =>
                    addSavedCourseToRegistration({
                      title: 'Software Development Process',
                      details: 'CS 6300 001',
                      crn: '27631',
                      hours: 3,
                      status: 'registered',
                      statusLabel: 'Registered ✓',
                    })
                  }
                  onDragStart={() => {
                    lastDragTarget.current = '27631'
                    setDraggedCourse('27631')
                  }}
                  onDragEnd={finishSavedCourseDrag}
                  onDragEnter={() => moveSavedCourse('27631')}
                  onDrop={finishSavedCourseDrag}
                  order={savedCourseOrder.indexOf('27631')}
                  registrationActive={registrationActive}
                  title="Software Development Process"
                />
              )}
              {!removedSavedCourses.includes('27845') && (
                <SavedCourse
                  action="Waitlist"
                  availability="Full · 12/100 waitlisted"
                  availabilityTone="orange"
                  code="CS 7646 001"
                  crn="27845"
                  isDragging={draggedCourse === '27845'}
                  note="Backup if the CS 7470 waitlist doesn’t clear"
                  onAction={() =>
                    addSavedCourseToRegistration({
                      title: 'Machine Learning for Trading',
                      details: 'CS 7646 001',
                      crn: '27845',
                      hours: 3,
                      status: 'waitlisted',
                      statusLabel: `Waitlisted #${nextWaitlistPosition('12/100 waitlisted')}`,
                    })
                  }
                  onDragStart={() => {
                    lastDragTarget.current = '27845'
                    setDraggedCourse('27845')
                  }}
                  onDragEnd={finishSavedCourseDrag}
                  onDragEnter={() => moveSavedCourse('27845')}
                  onDrop={finishSavedCourseDrag}
                  order={savedCourseOrder.indexOf('27845')}
                  registrationActive={registrationActive}
                  title="Machine Learning for Trading"
                />
              )}
              {!removedSavedCourses.includes('27702') && (
                <SavedCourse
                  action="Register"
                  availability="8 seats available"
                  availabilityTone="green"
                  code="CS 6440 001"
                  crn="27702"
                  isDragging={draggedCourse === '27702'}
                  onAction={() =>
                    addSavedCourseToRegistration({
                      title: 'Intro to Health Informatics',
                      details: 'CS 6440 001',
                      crn: '27702',
                      hours: 3,
                      status: 'registered',
                      statusLabel: 'Registered ✓',
                    })
                  }
                  onDragStart={() => {
                    lastDragTarget.current = '27702'
                    setDraggedCourse('27702')
                  }}
                  onDragEnd={finishSavedCourseDrag}
                  onDragEnter={() => moveSavedCourse('27702')}
                  onDrop={finishSavedCourseDrag}
                  order={savedCourseOrder.indexOf('27702')}
                  registrationActive={registrationActive}
                  title="Intro to Health Informatics"
                />
              )}
              {withdrawnSavedCourses.map((course) => (
                <SavedCourse
                  action={course.status === 'waitlisted' ? 'Waitlist' : 'Register'}
                  availability={savedCourseAvailability(course)}
                  availabilityTone={course.status === 'waitlisted' ? 'orange' : 'green'}
                  code={course.details}
                  crn={course.crn}
                  isDragging={draggedCourse === course.crn}
                  key={course.crn}
                  onAction={() => addSavedCourseToRegistration(course)}
                  onDragStart={() => {
                    lastDragTarget.current = course.crn
                    setDraggedCourse(course.crn)
                  }}
                  onDragEnd={finishSavedCourseDrag}
                  onDragEnter={() => moveSavedCourse(course.crn)}
                  onDrop={finishSavedCourseDrag}
                  order={savedCourseOrder.indexOf(course.crn)}
                  registrationActive={registrationActive}
                  title={course.title}
                />
              ))}
            </div>
          </section>

          <section className="card registration-card">
            <div className="registration-heading">
              <div>
                <h2>Your registration</h2>
                <span>Spring 2027</span>
              </div>
              <button className="icon-button calendar-icon" type="button" aria-label="View calendar">
                <Icon name="calendar" size={18} />
              </button>
            </div>
            {registrations.map((course) => (
              <div className="registered-course" key={course.crn}>
                <div>
                  <strong>{course.title}</strong>
                  <span>
                    {course.details} · CRN {course.crn} · {course.hours} hrs
                  </span>
                </div>
                <div className="registration-status">
                  <span className={`status ${course.status === 'waitlisted' ? 'waitlist-status' : 'registered-status'}`}>
                    {course.statusLabel}
                  </span>
                  <button className="withdraw-button" onClick={() => withdrawCourse(course)} type="button">
                    Withdraw
                  </button>
                </div>
              </div>
            ))}
            <div className={`hours-summary ${overMaximum ? 'hours-over-maximum' : ''}`}>
              Total Hours | Registered: {registeredHours} | Maximum: 7
            </div>
          </section>
        </div>
      </main>
      )}
    </div>
  )
}
