import { useState } from "react";
import { courseResults, type RegistrationRow } from "../data/courses";
import { Icon } from "./Icon";
import { useWithdrawConfirmation } from "./WithdrawDialog";

export function InformationPage({
  registrations,
  onWithdraw,
  calendarAdded,
  onAddToCalendar,
  holdCleared,
  onClearHold,
  registrationActive,
}: {
  registrations: RegistrationRow[];
  onWithdraw: (course: RegistrationRow) => void;
  calendarAdded: boolean;
  onAddToCalendar: () => void;
  holdCleared: boolean;
  onClearHold: () => void;
  registrationActive: boolean;
}) {
  const [requestWithdraw, withdrawDialog] = useWithdrawConfirmation(onWithdraw);
  const [showClearedConfirmation, setShowClearedConfirmation] = useState(false);
  const [holdBannerDismissed, setHoldBannerDismissed] = useState(false);
  const registeredHours = registrations.reduce((total, course) => total + course.hours, 0);
  const overMaximum = registeredHours > 7;

  const clearHold = () => {
    setShowClearedConfirmation(true);
    setHoldBannerDismissed(false);
    onClearHold();
  };

  return (
    <main className="information-main">
      <h1>Registration Information</h1>
      <section className="information-panel">
        <section
          aria-label="Spring 2027 Phase I Registration Time Ticket"
          className={`ticket-summary ${registrationActive ? "ticket-summary-open" : ""}`}
        >
          <div className="ticket-summary-when">
            <span className="ticket-summary-label">
              Spring 2027 Phase I Registration Time Ticket
            </span>
            <p className="ticket-summary-time">
              {registrationActive ? (
                <span>
                  Registration is open from Tue, Nov 24, until Fri, Dec 18, 2026 at 5:00 PM ET.
                </span>
              ) : (
                <>
                  <strong>Opens Tue, Nov 24 at 10:00 AM ET</strong>{" "}
                  <span>Phase I registration closes Fri, Dec 18, 2026 at 5:00 PM ET.</span>
                </>
              )}
            </p>
          </div>
          <div className="ticket-summary-actions">
            <a
              className="ticket-timetables-link"
              href="https://registrar.gatech.edu/registration/time-tickets"
            >
              Registration timetables <Icon name="external" size={11} />
            </a>
            <button className="outline-button calendar-add" type="button" onClick={onAddToCalendar}>
              {calendarAdded ? "Added to Calendar" : "Add to Calendar"}
            </button>
          </div>
        </section>

        {!holdBannerDismissed && (
          <div
            className={`registration-hold ${holdCleared ? "hold-cleared" : ""} ${
              holdCleared && !showClearedConfirmation ? "no-active-holds" : ""
            }`}
          >
            <div>
              {holdCleared && !showClearedConfirmation ? (
                <strong>No active registration holds.</strong>
              ) : (
                <>
                  <strong>
                    {holdCleared
                      ? "Financial Responsibility Agreement completed"
                      : "Registration hold: Financial Responsibility Agreement"}
                  </strong>
                  <span>
                    {holdCleared
                      ? "All registration holds have been cleared."
                      : "Registration is blocked until this hold is cleared."}
                  </span>
                </>
              )}
            </div>
            {holdCleared && showClearedConfirmation ? (
              <button
                className="banner-close"
                type="button"
                aria-label="Dismiss registration holds message"
                onClick={() => setHoldBannerDismissed(true)}
              >
                <Icon name="close" size={16} />
              </button>
            ) : !holdCleared ? (
              <button type="button" onClick={clearHold}>
                Fix this hold
              </button>
            ) : null}
          </div>
        )}

        <h2 className="information-registration-title">Your Registration</h2>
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
              <span className="information-course-title">{course.title}</span>
              <span data-label="Details">{course.details}</span>
              <span data-label="Instructor">
                {courseResults.find((result) => result.crn === course.crn)?.instructor ?? "–"}
              </span>
              <span data-label="Hours">{course.hours}</span>
              <span data-label="CRN">{course.crn}</span>
              <span className="information-status-cell">
                <b
                  className={`status ${course.status === "waitlisted" ? "waitlist-status" : "registered-status"}`}
                >
                  {course.statusLabel}
                </b>
                <button
                  className="withdraw-button"
                  onClick={() => requestWithdraw(course)}
                  type="button"
                >
                  Withdraw
                </button>
              </span>
            </div>
          ))}
        </div>
        <div className="information-hours">
          Total Hours |{" "}
          <span className={overMaximum ? "hours-over-maximum" : ""}>
            Registered/Waitlisted: {registeredHours} | Maximum: 7
          </span>
        </div>
      </section>
      {withdrawDialog}
    </main>
  );
}
