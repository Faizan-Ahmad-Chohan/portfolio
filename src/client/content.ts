// Edit this file to change the page. Every name, link and sentence comes from
// here.

export type Project = {
  title: string
  summary: string
  detail: string
  tags: string[]
  year: string
  href: string
  linkLabel: string
}

export type SkillGroup = {
  label: string
  items: string[]
}

export type Capability = {
  title: string
  description: string
  icon: string
  visual?: boolean
}

export type Service = {
  title: string
  items: string[]
}

export type Note = {
  title: string
  summary: string
  date: string
  href: string
}

export const profile = {
  name: 'Faizan Ahmad',
  role: 'Computer science student',
  location: 'Bahawalpur, Pakistan',
  availability: 'Open to internships and small projects',
  headline: ['BUILDING', 'REAL', 'SOFTWARE'],
  statement:
    'A computer science student at The Islamia University of Bahawalpur, building Python, Java and web projects that solve real problems.',
  intro:
    'I study at The Islamia University of Bahawalpur. Most of what I know comes from daily practice: a hundred days of Python exercises, data structures in C++, and Java programs that keep their data in a database. I am looking for an internship or a small project where I can write real code with other people.',
  bioHeading: 'I BUILD CODE & AI',
  bioSub: 'CS STUDENT & BUILDER',
  bioParagraphs: [
    'I am a Computer Science student at The Islamia University of Bahawalpur. I work hands-on with Python, Java, C++ and JavaScript, and I enjoy turning a small idea into a working program.',
    'My focus is practical software: desktop apps backed by SQL databases, small web apps shipped on Vercel, and Python scripts and automation that save time. I learn by building every day and by reading other people\u2019s code.',
  ],
  workNote: 'Five projects, all 2026',
  skillNote: 'What I work with now',
  capabilitiesEyebrow: 'CORE STRENGTHS',
  capabilitiesHeading: 'UNLEASH YOUR POTENTIAL WITH OUR CAPABILITIES',
  servicesEyebrow: 'WHAT I BUILD',
  servicesHeading: 'SERVICES & SKILLS',
  projectsEyebrow: 'FEATURED PROJECTS',
  projectsHeading: 'EXPLORE FEATURED PORTFOLIO COLLECTION',
  projectsSub: 'A handful of things I built while learning to write real software.',
  notesEyebrow: 'BUILD LOGS',
  notesHeading: 'LATEST NOTES & INSIGHTS',
  contactLead: 'Have an internship, a small project, or a question?',
  contactNote: 'I answer within a day or two.',
  email: 'ashfaqfaizan18@gmail.com',
  photo: 'portrait-cutout.webp',
  photoAlt: 'Faizan Ahmad in a navy suit',
  links: [
    { label: 'GitHub', href: 'https://github.com/Faizan-Ahmad-Chohan' },
    { label: 'Instagram', href: 'https://www.instagram.com/the_real_faizan_ahmad' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@the.real.faizan.ahmad' },
  ],
}

export const projects: Project[] = [
  {
    title: 'Student management system',
    summary: 'Student records in a Java program',
    detail:
      'A desktop program to add students, keep their courses and marks, with the records stored in a SQL database instead of inside the program. It was my first project where the data had to survive a restart, so I learned tables, queries and how Java talks to a database.',
    tags: ['Java', 'SQL', 'JDBC'],
    year: '2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Database practice with Java',
    summary: 'Tables, queries and Java code that reads them',
    detail:
      'Exercises that pair Java and SQL: create tables, insert and change rows, then read the results back into objects. Each piece started as a small task in my coursework and grew into something I could run again.',
    tags: ['Java', 'SQL'],
    year: '2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan',
    linkLabel: 'View on GitHub',
  },
  {
    title: '100 Days of Python',
    summary: 'A daily log of Python practice',
    detail:
      'Scripts and small exercises from the 100 Days of Code bootcamp, one folder per day, from the basics to functions, files and object-oriented code. The log is still growing.',
    tags: ['Python'],
    year: 'Sep 2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/100_days_ok_Python',
    linkLabel: 'Read the code',
  },
  {
    title: 'Data structures in C++',
    summary: 'Common structures, written by hand',
    detail:
      'My practice repository for data structures and algorithms in C++: arrays, linked lists, stacks, queues and trees, each one written and tested so I understand how it works inside.',
    tags: ['C++', 'Algorithms'],
    year: 'Oct 2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/c-work---datastructures-and-algorithms',
    linkLabel: 'Read the code',
  },
  {
    title: 'First app',
    summary: 'My first web app, live on the internet',
    detail:
      'A small app built to learn how a web project goes from my laptop to a real address. It runs on Vercel, and it was the first time I shipped something that other people could open.',
    tags: ['Web', 'Vercel'],
    year: 'Oct 2026',
    href: 'https://firstapp-lools.vercel.app',
    linkLabel: 'Open the app',
  },
]

export const skills: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'Java', 'C++', 'JavaScript', 'HTML and CSS'],
  },
  {
    label: 'Tools',
    items: ['Git and GitHub', 'VS Code', 'Vercel', 'SQL databases'],
  },
  {
    label: 'What I practise',
    items: [
      'Data structures and algorithms',
      'Java with a database',
      'Small web apps',
      'Writing code every day',
    ],
  },
]

export const capabilities: Capability[] = [
  {
    title: 'Custom AI & Automation',
    description:
      'Python scripts, small AI helpers and workflow automation that remove repetitive work.',
    icon: 'ai',
  },
  {
    title: 'Full-Stack & Desktop Apps',
    description:
      'Java programs backed by SQL databases and small web apps shipped on Vercel.',
    icon: 'code',
  },
  {
    title: 'Clean & Practical UI',
    description:
      'Hand-written, responsive interfaces that stay readable on every screen.',
    icon: 'layout',
  },
  {
    title: 'Daily Practice',
    description:
      'Data structures, algorithms and steady, day-by-day improvement.',
    icon: 'practice',
    visual: true,
  },
]

export const services: Service[] = [
  {
    title: 'AI & Automation Workflows',
    items: [
      'Python scripts that automate repetitive tasks',
      'Small AI helpers and tooling',
      'Data cleaning and simple pipelines',
    ],
  },
  {
    title: 'Python & Backend Systems',
    items: [
      'Python programs and small services',
      'File handling, APIs and scripting',
      'Backend logic for small apps',
    ],
  },
  {
    title: 'Java & Desktop Applications',
    items: [
      'Desktop apps with Java',
      'SQL databases with JDBC',
      'Tables, queries and data models',
    ],
  },
  {
    title: 'Web & Interactive Interfaces',
    items: [
      'Small web apps with HTML, CSS and JavaScript',
      'Responsive, accessible layouts',
      'Shipping on Vercel',
    ],
  },
]

export const notes: Note[] = [
  {
    title: 'Building my student management system',
    summary:
      'What I learned about tables, queries and keeping data alive across restarts.',
    date: '2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan',
  },
  {
    title: '100 days of Python: what I learned',
    summary:
      'From basics to functions, files and object-oriented code, one folder per day.',
    date: 'Sep 2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/100_days_ok_Python',
  },
  {
    title: 'Shipping my first web app on Vercel',
    summary:
      'How a small app went from my laptop to a real address on the internet.',
    date: 'Oct 2026',
    href: 'https://firstapp-lools.vercel.app',
  },
]
