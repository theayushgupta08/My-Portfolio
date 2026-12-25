// All the text on the site lives here.
import twiggy from './images/twiggy.webp';
import billos from './images/billos.webp';
import groundgate from './images/groundgate.webp';
import signal from './images/signal.webp';
import jeemno from './images/jeemno.webp';
import reel from './images/reel.webp';

export const name = 'Ayush Gupta';
export const title = 'Software Engineer';

export const location = 'Pune, India';
export const email = 'mrayushg08@gmail.com';

export const resume = '/Ayush_Gupta.pdf';

export const links = [
  { text: 'LinkedIn', url: 'https://linkedin.com/in/theayushgupta08/' },
  { text: 'GitHub', url: 'https://github.com/theayushgupta08/' },
  { text: 'Resume PDF', url: resume },
];

export const activity = [
  { title: 'GitHub', source: 'github', noun: 'contribution', profile: 'https://github.com/theayushgupta08' },
  { title: 'LeetCode', source: 'leetcode', noun: 'submission', profile: 'https://leetcode.com/u/theayushgupta08/' },
];

export const summary =
  'I fix the backend bugs that break APIs between services. I also build full products on my own: a GST billing app, a restaurant ordering system, and a food-ordering assistant that works inside Claude and ChatGPT.';

// `from` and `to` ('YYYY-MM') place an entry on the timeline. No `to` means it is ongoing.
export const experience = [
  {
    title: 'Software Engineer',
    place: 'Raja Software Labs, Pune',
    date: 'Feb 2026 – Present',
    from: '2026-02',
    points: [
      'Debugged and fixed API communication issues across microservices, improving backend reliability.',
      'Fixed backend bugs that dropped authentication metadata and request payloads during API handoffs.',
      'Restored distributed tracing and observability tools, so the team can track API requests from start to finish.',
      'Resolved critical service-integration bugs in a distributed system, reducing request failures for downstream applications.',
    ],
  },
  {
    title: 'Software Engineer',
    place: 'Sqano Systems Pvt. Ltd., Pune',
    date: 'Jun 2025 – Nov 2025',
    from: '2025-06',
    to: '2025-11',
    points: [
      'Worked on iQan.ai, a SaaS product built with MongoDB, Express.js, React, Node.js and Supabase.',
      'Maintained code quality with unit testing, Git workflows and CI/CD pipelines.',
      'Contributed to sprint planning, code reviews and product design discussions in an Agile team.',
    ],
  },
];

const github = 'https://github.com/theayushgupta08';

// `color` is the project's colour in the circle around the mouse.
export const projects = [
  {
    title: 'Twiggy Genie',
    image: twiggy,
    color: '#ffc845',
    code: `${github}/twiggy-genie`,
    live: 'https://twiggy-genie-ag08.vercel.app/',
    tech: 'FastAPI, React, PostgreSQL, MCP',
    text: 'Order a demo meal by chat, or from Claude and ChatGPT over MCP. It checks your diet, allergies and budget, and waits for your yes.',
  },
  {
    title: 'BillOS',
    image: billos,
    color: '#6f97ff',
    // The repository is private, so only the live site is linked.
    live: 'https://bill-os-nine.vercel.app',
    tech: 'Spring Boot, Next.js, PostgreSQL, Redis',
    text: 'GST billing, stock and accounts for Indian businesses, with each company’s books kept separate.',
  },
  {
    title: 'GroundGate Lite',
    image: groundgate,
    color: '#dc8cf2',
    code: `${github}/groundgate-lite`,
    tech: 'Python, BM25, vector search, pgvector',
    text: 'Answers questions from your documents with citations, and says “I don’t know” when the answer isn’t there.',
  },
  {
    title: 'Signal',
    image: signal,
    color: '#3ecf9e',
    code: `${github}/signal-ops`,
    live: 'https://theayushgupta08.github.io/signal-ops/',
    tech: 'Python, JavaScript, SVG',
    text: 'Shows an operations team which service to investigate first, using error rates, latency and cost.',
  },
  {
    title: 'Jeemno',
    image: jeemno,
    color: '#c4adff',
    code: `${github}/rbac-restaurent-frontend`,
    live: 'https://dineflow-chi-ten.vercel.app',
    tech: 'NestJS, Next.js, PostgreSQL, Socket.IO',
    text: 'QR ordering for any number of restaurants. Guests order from their phones, and the kitchen, waiters and cashier see it live.',
  },
  {
    title: 'Reel Explainer Bot',
    image: reel,
    color: '#55b9f3',
    code: `${github}/reel-explainer-bot`,
    tech: 'Python, Gemini, Telegram',
    text: 'Send it a reel or video link on Telegram and get a summary, the steps, the tools it mentions or a fact check.',
  },
];

export const education = [
  {
    title: 'Bachelor of Engineering in Computer Engineering',
    short: 'B.E. in Computer Engineering',
    place: 'Indira College of Engineering and Management, Pune',
    date: '2021 – 2025',
    from: '2021-07',
    to: '2025-06',
    grade: 'CGPA: 8.4/10',
  },
  {
    title: 'Higher Secondary (12th)',
    place: 'Surmount International School, Gorakhpur',
    date: '2019 – 2020',
    from: '2019-04',
    to: '2020-03',
    grade: '77%',
  },
  {
    title: 'Secondary (10th)',
    place: 'Surmount International School, Gorakhpur',
    date: '2017 – 2018',
    from: '2017-04',
    to: '2018-03',
    grade: '85%',
  },
];
