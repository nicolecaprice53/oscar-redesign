import type { CourseResult } from '../data/courses'

// Expanded section details, shared by search results and saved classes.
export function CourseDetails({
  course,
  className = '',
  showHours = false,
}: {
  course: CourseResult
  className?: string
  // Saved classes have no Hours column, so they show credit hours here instead.
  showHours?: boolean
}) {
  return (
    <div className={`expanded-course-info ${className}`}>
      <div>
        <strong>Course information</strong>
        <span>{course.description}</span>
      </div>
      <div>
        <strong>Section details</strong>
        <span>
          Instructor: {course.instructor} · CRN {course.crn}
          {showHours && ` · ${course.hours} hours`}
        </span>
      </div>
      <div>
        <strong>Meeting pattern</strong>
        <span>{course.meeting.join(' · ')}</span>
      </div>
    </div>
  )
}
