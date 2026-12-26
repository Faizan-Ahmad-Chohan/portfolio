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
  image?: string
  imageAlt?: string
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
  availability: 'Open to software internships · Bahawalpur / Remote',
  headline: ['BUILDING', 'REAL', 'SOFTWARE'],
  statement:
    'I\u2019m Faizan Ahmad, a Computer Science student at The Islamia University of Bahawalpur. I build practical software with Python, Java and the web \u2014 including an AI intrusion detection system, a real-time fire & smoke detection console, desktop apps backed by SQL databases, and small web apps shipped live.',
  intro:
    'I study at The Islamia University of Bahawalpur. Most of what I know comes from daily practice: a hundred days of Python exercises, data structures in C++, and Java programs that keep their data in a database. I am looking for an internship or a small project where I can write real code with other people.',
  bioHeading: 'CS STUDENT & BUILDER',
  bioSub: 'ABOUT ME',
  bioParagraphs: [
    'I\u2019m a Computer Science student at The Islamia University of Bahawalpur, and I learn by building. I work hands-on with Python, Java, C++ and JavaScript, turning coursework into working programs instead of leaving it in notebooks.',
    'My focus is practical software: an AI system that detects network intrusions, desktop applications backed by SQL databases, small web apps deployed where people can actually use them, and Python scripts that automate the boring parts. Right now I\u2019m looking for an internship or small project where I can build real things, get code reviewed, and learn how a team ships software.',
  ],
  educationHeading: 'EDUCATION',
  educationSchool: 'The Islamia University of Bahawalpur',
  educationProgram: 'Computer Science',
  educationNote:
    'Focus areas: data structures and algorithms, database systems, and machine learning for security.',
  workNote: 'Six projects, all 2026',
  skillNote: 'What I work with now',
  capabilitiesEyebrow: 'CORE STRENGTHS',
  capabilitiesHeading: 'WHAT I BUILD',
  servicesEyebrow: 'SERVICES',
  servicesHeading: 'SERVICES & SKILLS',
  projectsEyebrow: 'FEATURED PROJECTS',
  projectsHeading: 'SELECTED WORK',
  projectsSub: 'A handful of things I built while learning to write real software.',
  notesEyebrow: 'BUILD LOG',
  notesHeading: 'NOTES FROM BUILDING',
  contactLead: 'Have an internship, a small project, or a question?',
  contactNote:
    'I\u2019m currently looking for a software internship and I\u2019m also open to small projects. I\u2019m based in Bahawalpur, Pakistan and open to remote work. Email is the fastest way to reach me \u2014 I usually reply within a day or two.',
  email: 'ashfaqfaizan18@gmail.com',
  photo: 'portrait-cutout.webp',
  photoAlt: 'Faizan Ahmad in a navy suit',
  links: [
    { label: 'WhatsApp', href: 'https://wa.me/923288864428' },
    { label: 'GitHub', href: 'https://github.com/Faizan-Ahmad-Chohan' },
    { label: 'Instagram', href: 'https://www.instagram.com/the_real_faizan_ahmad' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@the.real.faizan.ahmad' },
  ],
}

export const projects: Project[] = [
  {
    title: 'AI Intrusion Detection System',
    summary: 'A five-screen Windows SOC console for ML network defence',
    detail:
      'IDSConsole turns network traffic into security telemetry: Overview, Alerts, Incidents, Predict and Live Capture in one native Windows desktop app. It classifies normal traffic and DoS, Probe, R2L and U2R attacks, maps detections to the cyber kill chain, correlates alerts with malware verdicts, scores CSV files and captures live laptop traffic. Problem: raw traffic tells you nothing until it is too late. Solution: leak-free NSL-KDD preprocessing and Random Forest models (0.967 precision, 2.7% false alarm rate) in a native desktop console with SQLite-backed alerts. Impact: 8,111 alerts and 200 correlated incidents triaged in one screen instead of log files.',
    tags: ['Python', 'scikit-learn', 'SQLite', 'Live capture', 'Windows desktop'],
    year: '2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/AI-IS-project',
    linkLabel: 'View on GitHub',
    image: 'ids-console-overview.svg',
    imageAlt: 'IDSConsole Overview showing 8,111 alerts, 50 malware samples and 200 correlated incidents',
  },
  {
    title: 'AI Fire & Smoke Detection',
    summary: 'Real-time YOLO detection with a local alarm console',
    detail:
      'A team semester project that watches a webcam feed locally and detects fire and smoke with a custom-trained YOLO model. Detections above 0.55 confidence must hold for 10 consecutive frames before the alarm sounds, cutting one-frame false alarms. The FireWatch Console shows the annotated live feed, fire/smoke streaks, alarm silence controls and SQLite-backed evidence snapshots \u2014 no frame leaves the laptop. Challenge: smoke was the weak class (recall 0.611) because training data had 3x more fire boxes. I fine-tuned on 5,000+ extra smoke images, then weight-averaged both models. Impact: final merged model 0.764 test mAP50 (Fire 0.831, Smoke 0.697, smoke recall up to 0.657) — the best of both.',
    tags: ['Python', 'YOLO', 'OpenCV', 'SQLite', 'Team project'],
    year: '2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/Fire-Detection',
    linkLabel: 'View on GitHub',
    image: 'firewatch-console.svg',
    imageAlt: 'FireWatch Console showing a live fire detection warning with alarm controls',
  },
  {
    title: 'Student Management System',
    summary: 'Student records in a Java program',
    detail:
      'A desktop application for managing student records \u2014 add students, courses and marks, all stored in a SQL database so the data survives a restart. This was my first project where persistence actually mattered, and it taught me how Java talks to a database through JDBC: designing tables, writing queries and handling results safely.',
    tags: ['Java', 'SQL', 'JDBC'],
    year: '2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan',
    linkLabel: 'View on GitHub',
  },
  {
    title: '100 Days of Python',
    summary: 'A daily log of Python practice',
    detail:
      'Scripts and small exercises from the 100 Days of Code bootcamp, one folder per day, from the basics to functions, files and object-oriented code. Less a single app, more proof I write code consistently. The log is still growing.',
    tags: ['Python'],
    year: 'Sep 2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/100_days_ok_Python',
    linkLabel: 'Read the code',
  },
  {
    title: 'Data Structures in C++',
    summary: 'Common structures, written by hand',
    detail:
      'Common data structures written by hand \u2014 arrays, linked lists, stacks, queues and trees \u2014 to understand how they work underneath instead of just calling a library. Each one is written and tested so I know what it does inside.',
    tags: ['C++', 'Algorithms'],
    year: 'Oct 2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/c-work---datastructures-and-algorithms',
    linkLabel: 'Read the code',
  },
  {
    title: 'First Web App',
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
    items: ['Python', 'Java', 'C++', 'JavaScript', 'HTML and CSS', 'SQL'],
  },
  {
    label: 'Tools',
    items: ['Git and GitHub', 'VS Code', 'Vercel', 'SQLite', 'scikit-learn', 'YOLO', 'OpenCV'],
  },
  {
    label: 'What I practise',
    items: [
      'Data structures and algorithms',
      'Machine learning with real datasets',
      'Java with a database',
      'Writing code every day',
    ],
  },
]

export const capabilities: Capability[] = [
  {
    title: 'AI & Machine Learning',
    description:
      'Models trained on real datasets \u2014 network intrusion detection and fire & smoke detection \u2014 evaluated honestly with precision, recall and false alarm rates, not accuracy alone.',
    icon: 'ai',
  },
  {
    title: 'Desktop & Database Apps',
    description:
      'Java and Python applications backed by SQL databases, with proper tables, queries and data that persists.',
    icon: 'code',
  },
  {
    title: 'Python & Automation',
    description:
      'Scripts that automate repetitive tasks \u2014 file handling, data cleaning and small tools that save real time.',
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
    title: 'AI & Machine Learning',
    items: [
      'Classification models with scikit-learn',
      'Data cleaning and leak-free preprocessing',
      'Honest evaluation: precision, recall, F1, false alarms',
    ],
  },
  {
    title: 'Python & Automation',
    items: [
      'Python scripts that automate repetitive tasks',
      'File handling, APIs and scripting',
      'Data cleaning and simple pipelines',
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
    title: 'Building an AI intrusion detection system',
    summary:
      'Training models on NSL-KDD, avoiding data leakage, and shipping the result as a desktop app.',
    date: '2026',
    href: 'https://github.com/Faizan-Ahmad-Chohan/AI-IS-project',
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
