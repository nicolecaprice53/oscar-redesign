import type { RegistrationRow } from '../data/courses'
import { Icon } from './Icon'
import { useWithdrawConfirmation } from './WithdrawDialog'

export function YourRegistration({
  registrations,
  onWithdraw,
}: {
  registrations: RegistrationRow[]
  onWithdraw: (course: RegistrationRow) => void
}) {
  const registeredHours = registrations.reduce((total, course) => total + course.hours, 0)
  const overMaximum = registeredHours > 7
  const [requestWithdraw, withdrawDialog] = useWithdrawConfirmation(onWithdraw)

  return (
    <section className="card registration-card">
      <div className="registration-heading">
        <div>
          <h2>Your Registration</h2>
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
            <button className="withdraw-button" onClick={() => requestWithdraw(course)} type="button">
              Withdraw
            </button>
          </div>
        </div>
      ))}
      <div className="hours-summary">
        Total Hours |{' '}
        <span className={overMaximum ? 'hours-over-maximum' : ''}>
          Registered/Waitlisted: {registeredHours} | Maximum: 7
        </span>
      </div>
      {withdrawDialog}
    </section>
  )
}
