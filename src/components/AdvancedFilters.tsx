import { useState } from 'react'
import { courseResults, instructorNames } from '../data/courses'
import { Icon } from './Icon'

export type AdvancedFilterValues = {
  instructors: string[]
  courseMin: string
  courseMax: string
  creditMin: string
  creditMax: string
  startTime: string
  endTime: string
  meetingDays: string[]
}

export const emptyAdvancedFilters: AdvancedFilterValues = {
  instructors: [],
  courseMin: '',
  courseMax: '',
  creditMin: '',
  creditMax: '',
  startTime: '',
  endTime: '',
  meetingDays: [],
}

const allInstructors = [...new Set(courseResults.flatMap((course) => instructorNames(course.instructor)))]

const meetingDayOptions = [
  { day: 'Sun', name: 'Sunday' },
  { day: 'Mon', name: 'Monday' },
  { day: 'Tue', name: 'Tuesday' },
  { day: 'Wed', name: 'Wednesday' },
  { day: 'Thu', name: 'Thursday' },
  { day: 'Fri', name: 'Friday' },
  { day: 'Sat', name: 'Saturday' },
]

// 7:00 AM to 10:00 PM in 15-minute steps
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

export function AdvancedFilters({
  filters,
  onChange,
}: {
  filters: AdvancedFilterValues
  onChange: (filters: AdvancedFilterValues) => void
}) {
  const [open, setOpen] = useState(false)
  const [instructorInput, setInstructorInput] = useState('')
  const [suggestionsOpen, setSuggestionsOpen] = useState(false)
  const update = (patch: Partial<AdvancedFilterValues>) => onChange({ ...filters, ...patch })
  const instructorSuggestions = allInstructors.filter(
    (instructor) =>
      instructor.toLowerCase().includes(instructorInput.trim().toLowerCase()) &&
      !filters.instructors.includes(instructor),
  )

  return (
    <>
    <button
      aria-expanded={open}
      className="advanced-filters"
      onClick={() => setOpen((current) => !current)}
      type="button"
    >
      <span>Advanced Filters (5 more)</span>
      <Icon className={open ? 'advanced-chevron open' : 'advanced-chevron'} name="chevron" size={15} />
    </button>
    {open && (
      <div className="advanced-panel">
        <div className="advanced-control instructor-control">
          <label>Instructor(s)</label>
          <div className="instructor-picker">
            <input
              aria-autocomplete="list"
              onBlur={() => window.setTimeout(() => setSuggestionsOpen(false), 120)}
              onChange={(event) => {
                setInstructorInput(event.target.value)
                setSuggestionsOpen(true)
              }}
              onFocus={() => setSuggestionsOpen(true)}
              placeholder="Search instructors"
              type="text"
              value={instructorInput}
            />
            {suggestionsOpen &&
              instructorInput.trim() &&
              instructorSuggestions.length > 0 && (
                <div className="suggestions-menu instructor-suggestions" role="listbox">
                  {instructorSuggestions.map((instructor) => (
                    <button
                      key={instructor}
                      onClick={() => {
                        update({ instructors: [...filters.instructors, instructor] })
                        setInstructorInput('')
                        setSuggestionsOpen(false)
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
          {filters.instructors.length > 0 && (
            <div className="instructor-pills">
              {filters.instructors.map((instructor) => (
                <span className="instructor-pill" key={instructor}>
                  {instructor}
                  <button
                    aria-label={`Remove ${instructor}`}
                    onClick={() =>
                      update({ instructors: filters.instructors.filter((name) => name !== instructor) })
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
              onChange={(event) => update({ courseMin: event.target.value })}
              placeholder="Min"
              type="number"
              value={filters.courseMin}
            />
            <span>to</span>
            <input
              aria-label="Maximum course number"
              inputMode="numeric"
              onChange={(event) => update({ courseMax: event.target.value })}
              placeholder="Max"
              type="number"
              value={filters.courseMax}
            />
          </div>
        </fieldset>

        <fieldset className="advanced-control range-control">
          <legend>Credit Hour Range</legend>
          <div>
            <input
              aria-label="Minimum credit hours"
              min="0"
              onChange={(event) => update({ creditMin: event.target.value })}
              placeholder="Min"
              type="number"
              value={filters.creditMin}
            />
            <span>to</span>
            <input
              aria-label="Maximum credit hours"
              min="0"
              onChange={(event) => update({ creditMax: event.target.value })}
              placeholder="Max"
              type="number"
              value={filters.creditMax}
            />
          </div>
        </fieldset>

        <fieldset className="advanced-control days-control">
          <legend>Meeting Days</legend>
          <div className="day-options">
            {meetingDayOptions.map(({ day, name }) => (
              <label key={day} title={name}>
                <input
                  checked={filters.meetingDays.includes(day)}
                  onChange={(event) =>
                    update({
                    meetingDays: event.target.checked
                      ? [...filters.meetingDays, day]
                      : filters.meetingDays.filter((item) => item !== day),
                  })
                  }
                  aria-label={name}
                  type="checkbox"
                />
                <span aria-hidden="true">{day}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="advanced-control range-control time-control">
          <legend>Meeting Time Range</legend>
          <div>
            <select
              aria-label="Earliest start time"
              className={!filters.startTime ? 'placeholder-select' : ''}
              onChange={(event) => update({ startTime: event.target.value })}
              value={filters.startTime}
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
              className={!filters.endTime ? 'placeholder-select' : ''}
              onChange={(event) => update({ endTime: event.target.value })}
              value={filters.endTime}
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
      </div>
    )}
    </>
  )
}
