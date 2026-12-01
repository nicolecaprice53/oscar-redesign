import type { CourseResult } from '../data/courses'

// Expanded section details, shared by search results and saved classes.
export function CourseDetails({ course, className = '' }: { course: CourseResult; className?: string }) {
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
        </span>
      </div>
      <div>
        <strong>Meeting pattern</strong>
        <span>{course.meeting.join(' · ')}</span>
      </div>
    </div>
  )
}
