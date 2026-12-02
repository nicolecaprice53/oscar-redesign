import { useState } from 'react'
import { courseResults, type RegistrationRow } from '../data/courses'
import { Icon } from './Icon'
import { useWithdrawConfirmation } from './WithdrawDialog'

export function InformationPage({
  registrations,
  onWithdraw,
  calendarAdded,
  onAddToCalendar,
}: {
  registrations: RegistrationRow[]
  onWithdraw: (course: RegistrationRow) => void
  calendarAdded: boolean
  onAddToCalendar: () => void
}) {
  const [holdCleared, setHoldCleared] = useState(false)
  const [requestWithdraw, withdrawDialog] = useWithdrawConfirmation(onWithdraw)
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
              <button className="outline-button calendar-add" type="button" onClick={onAddToCalendar}>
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
                <button className="withdraw-button" onClick={() => requestWithdraw(course)} type="button">
                  Withdraw
                </button>
              </span>
            </div>
          ))}
        </div>
        <div className="information-hours">
          Total Hours |{' '}
          <span className={overMaximum ? 'hours-over-maximum' : ''}>
            Registered/Waitlisted: {registeredHours} | Maximum: 7
          </span>
        </div>
      </section>
      {withdrawDialog}
    </main>
  )
}
