// All the text on the site lives here.

export const name = 'Ayush Gupta';
export const title = 'Software Engineer';

export const contacts = [
  { text: 'Pune, India' },
  { text: 'mrayushg08@gmail.com', url: 'mailto:mrayushg08@gmail.com' },
  { text: 'linkedin.com/in/theayushgupta08', url: 'https://linkedin.com/in/theayushgupta08/' },
  { text: 'github.com/theayushgupta08', url: 'https://github.com/theayushgupta08/' },
  { text: 'Resume PDF', url: '/Ayush_Gupta.pdf' },
];

export const summary =
  'Software engineer with experience in backend development, microservices and full-stack web applications. I work with Python, JavaScript, TypeScript, React and Node.js, and have a strong interest in machine learning and AI.';

export const experience = [
  {
    title: 'Software Engineer',
    place: 'Raja Software Labs, Pune',
    date: 'Feb 2026 – Present',
    points: [
      'Debugged and fixed API communication issues across microservices, improving backend reliability.',
      'Fixed backend bugs that dropped authentication metadata and request payloads during API handoffs.',
      'Restored distributed tracing and observability tools, so the team can track API requests from start to finish.',
      'Resolved critical service-integration bugs in a distributed system, reducing request failures for downstream applications.',
    ],
  },
  {
    title: 'Software Developer',
    place: 'Sqano Systems Pvt. Ltd., Pune',
    date: 'Jun 2025 – Nov 2025',
    points: [
      'Worked on iQan.ai, a SaaS product built with MongoDB, Express.js, React, Node.js and Supabase.',
      'Maintained code quality with unit testing, Git workflows and CI/CD pipelines.',
      'Contributed to sprint planning, code reviews and product design discussions in an Agile team.',
    ],
  },
];

const github = 'https://github.com/theayushgupta08';

export const projects = [
  {
    title: 'Hotel Room Reservation System',
    url: `${github}/Hotel-Room-Reservation-System---frontend`,
    tech: 'React, Python, FastAPI',
    text: 'Book rooms and see availability on a visual layout of the hotel.',
  },
  {
    title: 'Where is my BUS?',
    url: `${github}/whereismybus`,
    tech: 'MERN stack, Kafka',
    text: 'Live local bus tracking, route management and passenger assistance.',
  },
  {
    title: 'Customized EBill-Generator',
    url: `${github}/ncm-services`,
    tech: 'React, TypeScript, Vite',
    text: 'Creates electronic invoices with PDF export for New Calcutta Motors.',
  },
  {
    title: 'Nifty Index Data Scraper',
    url: `${github}/nifty-indices-web-scrapping`,
    tech: 'Python, Selenium, Tkinter',
    text: 'Downloads historical Nifty index prices to CSV or Excel.',
  },
  {
    title: 'Linktree Clone',
    url: `${github}/linktree-clone`,
    tech: 'Next.js, MongoDB',
    text: 'Lets users create one page that holds all their links.',
  },
  {
    title: 'Zen List',
    url: `${github}/ZenList-Day-Planner`,
    tech: 'React, MongoDB, Tailwind CSS',
    text: 'A to-do app for planning and organizing daily tasks.',
  },
];

export const education = [
  {
    title: 'Bachelor of Engineering in Computer Science',
    place: 'Indira College of Engineering and Management, Pune',
    date: '2021 – 2025',
    grade: 'CGPA: 8.4/10',
  },
  {
    title: 'Higher Secondary (12th)',
    place: 'Surmount International School, Gorakhpur',
    date: '2019 – 2020',
    grade: '77%',
  },
  {
    title: 'Secondary (10th)',
    place: 'Surmount International School, Gorakhpur',
    date: '2017 – 2018',
    grade: '85%',
  },
];
