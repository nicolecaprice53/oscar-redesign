export type CourseResult = {
  code: string
  title: string
  crn: string
  hours: number
  instructor: string
  description: string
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

export type RegistrationRow = {
  title: string
  details: string
  crn: string
  hours: number
  status: 'registered' | 'waitlisted'
  statusLabel: string
}

export type ResultAction = 'registered' | 'register' | 'waitlist' | 'waitlisted'

type SectionCode = 'A' | 'O01' | 'OAN' | 'OCY'

type CatalogCourse = {
  subject: string
  number: number
  title: string
  instructor: string
  description: string
  // Real Spring 2027 CRNs from Georgia Tech's class search. CRNs starting with 9 are
  // placeholders for sections that do not exist in the real schedule.
  sections: Partial<Record<SectionCode, string>>
}

const catalog: CatalogCourse[] = [
  {
    subject: 'CS',
    number: 6250,
    title: 'Computer Networks',
    instructor: 'Konte, Maria',
    description:
      'Explore how the internet moves data, from routing protocols and congestion control to software-defined networking, through hands-on simulation projects.',
    sections: { A: '90001', O01: '24096', OCY: '28316' },
  },
  {
    subject: 'CS',
    number: 6260,
    title: 'Applied Cryptography',
    instructor: 'Boldyreva, Alexandra',
    description:
      'Learn the theory behind modern encryption, digital signatures and secure protocols, with a focus on formal definitions and proofs of security.',
    sections: { A: '90002', O01: '27158', OCY: '27246' },
  },
  {
    subject: 'CS',
    number: 6300,
    title: 'Software Development Process',
    instructor: 'Manning, Ben',
    description:
      'Practice the full software lifecycle (requirements, design, testing and maintenance) while building a team project with version control and agile methods.',
    sections: { A: '90003', O01: '24097', OCY: '26154' },
  },
  {
    subject: 'CS',
    number: 6310,
    title: 'Software Architecture & Design',
    instructor: 'Moss, Mark',
    description:
      'Study architectural styles, design patterns and modeling techniques for building large systems that are easy to maintain and extend.',
    sections: { A: '90004', O01: '24100' },
  },
  {
    subject: 'CS',
    number: 6440,
    title: 'Intro to Health Informatics',
    instructor: 'Stasko, John',
    description:
      'Explore health data standards, electronic health records and the analytics tools used to improve patient care.',
    sections: { A: '27965', O01: '24101' },
  },
  {
    subject: 'CS',
    number: 6460,
    title: 'Educational Technology',
    instructor: 'Roberts, Jessica',
    description:
      'Research and build a project in educational technology, grounded in learning science and current trends in the field.',
    sections: { A: '23558', O01: '24472' },
  },
  {
    subject: 'CS',
    number: 6515,
    title: 'Intro to Graduate Algorithms',
    instructor: 'Brito, Gerandy',
    description:
      'Cover core algorithmic techniques, including dynamic programming, divide and conquer, graph algorithms, linear programming and NP-completeness.',
    sections: { A: '26085', O01: '26110' },
  },
  {
    subject: 'CS',
    number: 6601,
    title: 'Artificial Intelligence',
    instructor: 'Starner, Thad; Ploetz, Thomas',
    description:
      'Survey the foundations of AI, including search, game playing, probabilistic reasoning and machine learning, through weekly programming assignments.',
    sections: { A: '35650', O01: '24730', OAN: '28315' },
  },
  {
    subject: 'CS',
    number: 6603,
    title: 'AI, Ethics, and Society',
    instructor: 'Mandala, Mahender',
    description:
      'Examine how AI systems affect fairness, privacy and accountability, and practice auditing real datasets for bias.',
    sections: { A: '90005', O01: '28335' },
  },
  {
    subject: 'CS',
    number: 6750,
    title: 'Human-Computer Interaction',
    instructor: 'Joyner, David',
    description:
      'Learn the principles of user-centered design, including needfinding, prototyping and evaluation, and apply them to a semester-long design project.',
    sections: { A: '26258', O01: '24849', OAN: '29782', OCY: '26163' },
  },
  {
    subject: 'CS',
    number: 6795,
    title: 'Intro to Cognitive Science',
    instructor: 'McGreggor, Keith',
    description:
      'Introduce the study of the mind, drawing on psychology, linguistics, neuroscience and AI to explain how people think and learn.',
    sections: { A: '27946', O01: '28964' },
  },
  {
    subject: 'CS',
    number: 7470,
    title: 'Mobile and Ubiquitous Computing',
    instructor: 'Abowd, Gregory',
    description:
      'Design mobile and wearable applications that sense context and adapt to the environments people move through every day.',
    sections: { A: '25111', O01: '28965' },
  },
  {
    subject: 'CS',
    number: 7637,
    title: 'Knowledge-Based AI',
    instructor: 'Joyner, David',
    description:
      'Build AI agents that reason like people, using knowledge representation, analogy and learning to solve visual reasoning puzzles.',
    sections: { A: '31691', O01: '24102', OAN: '29783' },
  },
  {
    subject: 'CS',
    number: 7638,
    title: 'Robotics: AI Techniques',
    instructor: 'Summet, Jay',
    description:
      'Program robots to localize, plan and control their motion using probabilistic techniques such as Kalman filters, particle filters and SLAM.',
    sections: { A: '90006', O01: '26139' },
  },
  {
    subject: 'CS',
    number: 7641,
    title: 'Machine Learning',
    instructor: 'Roozbahani, Mahdi',
    description:
      'Study supervised, unsupervised and reinforcement learning, and compare algorithms through experiments on real-world datasets.',
    sections: { A: '23368', O01: '24098' },
  },
  {
    subject: 'CS',
    number: 7643,
    title: 'Deep Learning',
    instructor: 'Kira, Zsolt',
    description:
      'Design and train neural networks for vision and language, covering convolutional networks, transformers and optimization techniques.',
    sections: { A: '25225', O01: '27466', OAN: '28369' },
  },
  {
    subject: 'CS',
    number: 7646,
    title: 'Machine Learning for Trading',
    instructor: 'Joyner, David',
    description:
      'Apply machine learning to stock market data, building trading strategies in Python and evaluating them with backtesting.',
    sections: { A: '90007', O01: '24830', OAN: '26255' },
  },
  {
    subject: 'CS',
    number: 7650,
    title: 'Natural Language Processing',
    instructor: 'Riedl, Mark',
    description:
      'Teach computers to understand and generate human language, from word embeddings and parsing to large language models.',
    sections: { A: '34988', O01: '30914' },
  },
  {
    subject: 'INTA',
    number: 6450,
    title: 'Data Analytics & Security',
    instructor: 'Borowitz, Jeff',
    description:
      'Analyze security and policy problems with data, combining statistics, visualization and case studies from international affairs.',
    sections: { A: '90008', O01: '28314', OAN: '90009', OCY: '28320' },
  },
  {
    subject: 'ISYE',
    number: 6420,
    title: 'Bayesian Statistics',
    instructor: 'Joseph, Roshan',
    description:
      'Learn Bayesian approaches to inference and modeling, including prior selection, Markov chain Monte Carlo and hierarchical models.',
    sections: { A: '33427', O01: '26326', OAN: '25667' },
  },
  {
    subject: 'ISYE',
    number: 6501,
    title: 'Intro to Analytics Modeling',
    instructor: 'Sokol, Joel',
    description:
      'Introduce core analytics models (classification, clustering, regression and optimization) and when to use each in practice.',
    sections: { A: '90010', O01: '27171', OAN: '25241' },
  },
  {
    subject: 'ISYE',
    number: 6644,
    title: 'Simulation & Modeling',
    instructor: 'Goldsman, Dave',
    description:
      'Build computer simulations of real-world systems, covering random variate generation, input analysis and output analysis.',
    sections: { A: '20328', O01: '27172', OAN: '26158' },
  },
  {
    subject: 'ISYE',
    number: 6669,
    title: 'Deterministic Optimization',
    instructor: 'Dey, Santanu',
    description:
      'Formulate and solve linear, integer and convex optimization problems, with applications in logistics, finance and operations.',
    sections: { A: '25476', O01: '28317', OAN: '25669' },
  },
]

// Made-up meeting times for in-person (A) sections, assigned in catalog order.
const meetingPatterns = [
  { days: ['Mon', 'Wed'], start: '09:30', end: '10:45' },
  { days: ['Tue', 'Thu'], start: '11:00', end: '12:15' },
  { days: ['Mon', 'Wed'], start: '12:30', end: '13:45' },
  { days: ['Tue', 'Thu'], start: '14:00', end: '15:15' },
  { days: ['Mon', 'Wed'], start: '15:30', end: '16:45' },
  { days: ['Tue', 'Thu'], start: '17:00', end: '18:15' },
  { days: ['Fri'], start: '09:00', end: '11:45' },
]

// Made-up capacity. Sections not listed here get open seats derived from the CRN.
const capacityOverrides: Record<string, { seats: string; enrollment: string; open: boolean }> = {
  '24849': { seats: '13 seats available', enrollment: '87/100 filled', open: true },
  '24097': { seats: '22 seats available', enrollment: '78/100 filled', open: true },
  '24101': { seats: '8 seats available', enrollment: '92/100 filled', open: true },
  '23558': { seats: '5 seats available', enrollment: '95/100 filled', open: true },
  '24830': { seats: '100/100 filled', enrollment: '12/100 waitlisted', open: false },
  '28965': { seats: '100/100 filled', enrollment: '20/100 waitlisted', open: false },
  '29782': { seats: '100/100 filled', enrollment: '5/200 waitlisted', open: false },
}
const fullCrns = ['26110', '24098', '25241', '35650', '27466']

const initialActions: Record<string, ResultAction> = {
  '24849': 'registered',
  '28965': 'waitlisted',
}

function formatTime(value: string) {
  const [hours, minutes] = value.split(':').map(Number)
  return `${String(hours % 12 || 12).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${hours >= 12 ? 'PM' : 'AM'}`
}

const sectionOrder: SectionCode[] = ['A', 'O01', 'OAN', 'OCY']
let inPersonIndex = 0

export const courseResults: CourseResult[] = catalog.flatMap((course) =>
  sectionOrder.flatMap((section) => {
    const crn = course.sections[section]
    if (!crn) return []
    const online = section !== 'A'
    const pattern = online ? null : meetingPatterns[inPersonIndex++ % meetingPatterns.length]
    const crnNumber = Number(crn)
    const capacity =
      capacityOverrides[crn] ??
      (fullCrns.includes(crn)
        ? { seats: '100/100 filled', enrollment: `${(crnNumber % 25) + 2}/100 waitlisted`, open: false }
        : {
            seats: `${(crnNumber % 23) + 3} seats available`,
            enrollment: `${100 - ((crnNumber % 23) + 3)}/100 filled`,
            open: true,
          })
    return [
      {
        code: `${course.subject} ${course.number} ${section}`,
        title: course.title,
        crn,
        hours: 3,
        instructor: course.instructor,
        description: course.description,
        meeting: pattern
          ? [pattern.days.join('/'), `${formatTime(pattern.start)} – ${formatTime(pattern.end)}`]
          : ['–'],
        campus: online ? 'Online' : 'Georgia Tech-Atlanta',
        seats: capacity.seats,
        enrollment: capacity.enrollment,
        online,
        open: capacity.open,
        initialAction: initialActions[crn] ?? (capacity.open ? 'register' : 'waitlist'),
        courseNumber: course.number,
        startTime: pattern?.start ?? '',
        endTime: pattern?.end ?? '',
        days: pattern?.days ?? [],
      },
    ]
  }),
)

export function instructorNames(instructor: string) {
  return instructor.split('; ')
}


export function nextWaitlistPosition(waitlistText: string) {
  const match = waitlistText.match(/(\d+)\s*\/\s*\d+\s+waitlisted/i)
  return match ? Number(match[1]) + 1 : 1
}

export function savedCourseAvailability(course: RegistrationRow) {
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
