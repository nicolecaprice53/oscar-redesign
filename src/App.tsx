import { useEffect, useRef, useState } from 'react'
import { AdvancedFilters, emptyAdvancedFilters, type AdvancedFilterValues } from './components/AdvancedFilters'
import { AppHeader, type AppTab } from './components/AppHeader'
import { Icon } from './components/Icon'
import { InformationPage } from './components/InformationPage'
import { PrototypeToolbar } from './components/PrototypeToolbar'
import { RegistrationCard } from './components/RegistrationCard'
import { SavedClasses } from './components/SavedClasses'
import { SearchResults } from './components/SearchResults'
import { TicketBanner } from './components/TicketBanner'
import {
  courseResults,
  instructorNames,
  nextWaitlistPosition,
  savedCourseAvailability,
  type CourseResult,
  type RegistrationRow,
  type ResultAction,
} from './data/courses'

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('register')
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
  const [advancedFilters, setAdvancedFilters] = useState<AdvancedFilterValues>(emptyAdvancedFilters)
  const { instructors, courseMin, courseMax, creditMin, creditMax, startTime, endTime, meetingDays } = advancedFilters
  const [activeSuggestions, setActiveSuggestions] = useState<'search' | 'courseNumber' | 'title' | null>(null)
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
      crn: '24849',
      hours: 3,
      status: 'registered',
      statusLabel: 'Registered ✓',
    },
  ])
  const [removedSavedCourses, setRemovedSavedCourses] = useState<string[]>([])
  const [withdrawnSavedCourses, setWithdrawnSavedCourses] = useState<RegistrationRow[]>([])
  const [savedCourseOrder, setSavedCourseOrder] = useState(['24097', '24830', '24101'])
  const [draggedCourse, setDraggedCourse] = useState<string | null>(null)
  const lastDragTarget = useRef<string | null>(null)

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
    if (['24097', '24830', '24101'].includes(course.crn)) {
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
      (!instructors.length || instructorNames(course.instructor).some((name) => instructors.includes(name))) &&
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
    ...['24097', '24830', '24101'].filter((crn) => !removedSavedCourses.includes(crn)),
    ...withdrawnSavedCourses.map((course) => course.crn),
  ])

  return (
    <div className="app-shell">
      <PrototypeToolbar
        onClose={() => {
          setCountdownSeconds(2 * 60 * 60)
          setRegistrationActive(false)
        }}
        onOpen={() => setRegistrationActive(true)}
        registrationActive={registrationActive}
      />
      <AppHeader activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'information' ? (
        <InformationPage onWithdraw={withdrawCourse} registrations={registrations} />
      ) : (
      <main>
        <TicketBanner countdownLabel={countdownLabel} registrationActive={registrationActive} />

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

          <AdvancedFilters filters={advancedFilters} onChange={setAdvancedFilters} />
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
              {!removedSavedCourses.includes('24097') && (
                <SavedClasses
                  action="Register"
                  availability="22 seats available"
                  availabilityTone="green"
                  code="CS 6300 O01"
                  crn="24097"
                  isDragging={draggedCourse === '24097'}
                  onAction={() =>
                    addSavedCourseToRegistration({
                      title: 'Software Development Process',
                      details: 'CS 6300 O01',
                      crn: '24097',
                      hours: 3,
                      status: 'registered',
                      statusLabel: 'Registered ✓',
                    })
                  }
                  onDragStart={() => {
                    lastDragTarget.current = '24097'
                    setDraggedCourse('24097')
                  }}
                  onDragEnd={finishSavedCourseDrag}
                  onDragEnter={() => moveSavedCourse('24097')}
                  onDrop={finishSavedCourseDrag}
                  order={savedCourseOrder.indexOf('24097')}
                  registrationActive={registrationActive}
                  title="Software Development Process"
                />
              )}
              {!removedSavedCourses.includes('24830') && (
                <SavedClasses
                  action="Waitlist"
                  availability="Full · 12/100 waitlisted"
                  availabilityTone="orange"
                  code="CS 7646 O01"
                  crn="24830"
                  isDragging={draggedCourse === '24830'}
                  note="Backup if the CS 7470 waitlist doesn’t clear"
                  onAction={() =>
                    addSavedCourseToRegistration({
                      title: 'Machine Learning for Trading',
                      details: 'CS 7646 O01',
                      crn: '24830',
                      hours: 3,
                      status: 'waitlisted',
                      statusLabel: `Waitlisted #${nextWaitlistPosition('12/100 waitlisted')}`,
                    })
                  }
                  onDragStart={() => {
                    lastDragTarget.current = '24830'
                    setDraggedCourse('24830')
                  }}
                  onDragEnd={finishSavedCourseDrag}
                  onDragEnter={() => moveSavedCourse('24830')}
                  onDrop={finishSavedCourseDrag}
                  order={savedCourseOrder.indexOf('24830')}
                  registrationActive={registrationActive}
                  title="Machine Learning for Trading"
                />
              )}
              {!removedSavedCourses.includes('24101') && (
                <SavedClasses
                  action="Register"
                  availability="8 seats available"
                  availabilityTone="green"
                  code="CS 6440 O01"
                  crn="24101"
                  isDragging={draggedCourse === '24101'}
                  onAction={() =>
                    addSavedCourseToRegistration({
                      title: 'Intro to Health Informatics',
                      details: 'CS 6440 O01',
                      crn: '24101',
                      hours: 3,
                      status: 'registered',
                      statusLabel: 'Registered ✓',
                    })
                  }
                  onDragStart={() => {
                    lastDragTarget.current = '24101'
                    setDraggedCourse('24101')
                  }}
                  onDragEnd={finishSavedCourseDrag}
                  onDragEnter={() => moveSavedCourse('24101')}
                  onDrop={finishSavedCourseDrag}
                  order={savedCourseOrder.indexOf('24101')}
                  registrationActive={registrationActive}
                  title="Intro to Health Informatics"
                />
              )}
              {withdrawnSavedCourses.map((course) => (
                <SavedClasses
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

          <RegistrationCard onWithdraw={withdrawCourse} registrations={registrations} />
        </div>
      </main>
      )}
    </div>
  )
}
