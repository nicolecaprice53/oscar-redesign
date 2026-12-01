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
export function DayBar({ days }: { days: string[] }) {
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
