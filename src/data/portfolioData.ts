export type RouteId =
  | 'overview'
  | 'work'
  | 'about'
  | 'beyond'
  | 'contact'
  | 'case-rushpass'
  | 'case-taskflow'
  | 'case-vaccination'
  | 'case-medverify'
  | 'case-compliance';

export interface ScreenMedia {
  src: string;
  title: string;
  shortLabel: string;
  tag: string;
  fig: string;
  caption: string;
}

export const STUDIO_IMAGE_URL = '/images/university.jpeg';

export const AIFI_EVENT_IMAGE_URL = '/images/club.jpeg';

export const RUSHPASS_SCREENS: ScreenMedia[] = [
  {
    src: '/images/rushpass/RushPass-1.png',
    shortLabel: '01 Home',
    tag: '01 / 11 — PASSENGER',
    fig: '01 / 11 — PASSENGER',
    title: 'Passenger Home & Crowd Radar',
    caption: 'Route search, frequent corridors, and live occupancy preview before boarding.',
  },
  {
    src: '/images/rushpass/RushPass-2.png',
    shortLabel: '02 Buses',
    tag: '02 / 11 — PASSENGER',
    fig: '02 / 11 — PASSENGER',
    title: 'Available Buses & Crowding',
    caption: 'Compare approaching buses with live occupancy percentages and recommendations.',
  },
  {
    src: '/images/rushpass/RushPass-3.png',
    shortLabel: '03 Details',
    tag: '03 / 11 — PASSENGER',
    fig: '03 / 11 — PASSENGER',
    title: 'Bus Details & Corridor Stops',
    caption: 'Live GPS sync, stop-by-stop timeline, and passenger count selection.',
  },
  {
    src: '/images/rushpass/RushPass-4.png',
    shortLabel: '04 Checkout',
    tag: '04 / 11 — PASSENGER',
    fig: '04 / 11 — PASSENGER',
    title: 'Confirm Journey & UPI Checkout',
    caption: 'Fare breakdown and instant UPI pass generation.',
  },
  {
    src: '/images/rushpass/RushPass-5.png',
    shortLabel: '05 QR Pass',
    tag: '05 / 11 — PASSENGER',
    fig: '05 / 11 — PASSENGER',
    title: 'Digital Bus Ticket (QR Pass)',
    caption: 'Cryptographic transit token with optical QR code for conductor scanning.',
  },
  {
    src: '/images/rushpass/RushPass-6.png',
    shortLabel: '06 Wallet',
    tag: '06 / 11 — PASSENGER',
    fig: '06 / 11 — PASSENGER',
    title: 'My Tickets & Smart Wallet',
    caption: 'Digital passbook with active ride, completed trips, and offline pass guarantee.',
  },
  {
    src: '/images/rushpass/RushPass-9.png',
    shortLabel: '07 Duty',
    tag: '07 / 11 — CONDUCTOR',
    fig: '07 / 11 — CONDUCTOR',
    title: 'Conductor Dashboard',
    caption: 'On-duty overview with live capacity, ticket stats, and quick duty actions.',
  },
  {
    src: '/images/rushpass/RushPass-7.png',
    shortLabel: '08 Verify',
    tag: '08 / 11 — CONDUCTOR',
    fig: '08 / 11 — CONDUCTOR',
    title: 'Conductor: Verify Ticket',
    caption: 'Optical QR scan zone paired with manual ticket ID backup verification.',
  },
  {
    src: '/images/rushpass/RushPass-11.png',
    shortLabel: '09 Valid',
    tag: '09 / 11 — CONDUCTOR',
    fig: '09 / 11 — CONDUCTOR',
    title: 'Conductor: Valid Ticket Audit',
    caption: 'Ride authentication and conductor audit sync confirmation.',
  },
  {
    src: '/images/rushpass/RushPass-8.png',
    shortLabel: '10 Occupancy',
    tag: '10 / 11 — CONDUCTOR',
    fig: '10 / 11 — CONDUCTOR',
    title: 'Conductor: Manage Occupancy',
    caption: 'Live load status with quick +/- boarding and alighting counters.',
  },
  {
    src: '/images/rushpass/RushPass-10.png',
    shortLabel: '11 Monitor',
    tag: '11 / 11 — CONDUCTOR',
    fig: '11 / 11 — CONDUCTOR',
    title: 'Conductor: Route Monitoring',
    caption: 'Corridor crowd alerts, stop timeline, and vehicle load balance.',
  },
];

export const TASKFLOW_SCREENS: ScreenMedia[] = [
  {
    src: '/images/taskflow/TaskFlow(1).png',
    shortLabel: '01. Dashboard',
    tag: '01 / 10 — TASKFLOW',
    fig: 'FIG. 01 / 10 — DASHBOARD OVERVIEW',
    title: 'Dashboard Overview',
    caption: "Main workspace showing daily task totals, completion metrics, today's focus, and recent activity.",
  },
  {
    src: '/images/taskflow/TaskFlow(2).png',
    shortLabel: '02. My Tasks',
    tag: '02 / 10 — TASKFLOW',
    fig: 'FIG. 02 / 10 — MY TASKS',
    title: 'My Tasks',
    caption: 'Central task list with All, Pending, and Completed filters, search, due-date sorting, and quick actions.',
  },
  {
    src: '/images/taskflow/TaskFlow(9).png',
    shortLabel: '03. Add New Task',
    tag: '03 / 10 — TASKFLOW',
    fig: 'FIG. 03 / 10 — ADD NEW TASK',
    title: 'Add New Task',
    caption: 'Clean creation form for task title, description, category, priority level, and due date.',
  },
  {
    src: '/images/taskflow/TaskFlow(10).png',
    shortLabel: '04. Task Details',
    tag: '04 / 10 — TASKFLOW',
    fig: 'FIG. 04 / 10 — TASK DETAILS & EDIT',
    title: 'Task Details & Edit',
    caption: 'Detailed task view supporting inline field editing, status badge, deletion, and saving changes.',
  },
  {
    src: '/images/taskflow/TaskFlow(3).png',
    shortLabel: "05. Today's Tasks",
    tag: '05 / 10 — TASKFLOW',
    fig: "FIG. 05 / 10 — TODAY'S TASKS",
    title: "Today's Tasks",
    caption: 'Focused daily progress tracker with completion percentage and caught-up confirmation state.',
  },
  {
    src: '/images/taskflow/TaskFlow(4).png',
    shortLabel: '06. Upcoming',
    tag: '06 / 10 — TASKFLOW',
    fig: 'FIG. 06 / 10 — UPCOMING SCHEDULE',
    title: 'Upcoming Schedule',
    caption: 'Chronological view grouping upcoming deadlines by Tomorrow and specific calendar dates.',
  },
  {
    src: '/images/taskflow/TaskFlow(6).png',
    shortLabel: '07. Categories',
    tag: '07 / 10 — TASKFLOW',
    fig: 'FIG. 07 / 10 — CATEGORIES OVERVIEW',
    title: 'Categories',
    caption: 'Structured grouping of tasks across Personal, Study, and Work categories with pending and completed counts.',
  },
  {
    src: '/images/taskflow/TaskFlow(5).png',
    shortLabel: '08. Completed',
    tag: '08 / 10 — TASKFLOW',
    fig: 'FIG. 08 / 10 — COMPLETED TASKS',
    title: 'Completed Tasks',
    caption: 'Archive of finished tasks with completion rate summary and one-click restore to pending.',
  },
  {
    src: '/images/taskflow/TaskFlow(8).png',
    shortLabel: '09. User Profile',
    tag: '09 / 10 — TASKFLOW',
    fig: 'FIG. 09 / 10 — USER PROFILE',
    title: 'User Profile',
    caption: 'Profile overview with Edit Profile and Change Password actions.',
  },
  {
    src: '/images/taskflow/TaskFlow(7).png',
    shortLabel: '10. Settings',
    tag: '10 / 10 — TASKFLOW',
    fig: 'FIG. 10 / 10 — WORKSPACE SETTINGS',
    title: 'Workspace Settings',
    caption: 'Account management, notification toggles, appearance preferences, and sign-out controls.',
  },
];

export const VAX_SCREENS: ScreenMedia[] = [
  {
    src: '/images/vaccination/Vaccination-1.png',
    shortLabel: '01. Landing & Overview',
    tag: '01 / 08 — VAXCARE',
    fig: 'FIG. 01 / 08 — VAXCARE LANDING & OVERVIEW',
    title: 'VaxCare Landing & Overview',
    caption: 'Public landing view introducing VaxCare with upcoming dose summary and quick entry actions.',
  },
  {
    src: '/images/vaccination/Vaccination-3.png',
    shortLabel: '02. Registration',
    tag: '02 / 08 — VAXCARE',
    fig: 'FIG. 02 / 08 — PATIENT REGISTRATION',
    title: 'Patient Registration',
    caption: 'Account creation form capturing full name, phone, email, date of birth, gender, and address.',
  },
  {
    src: '/images/vaccination/Vaccination-2.png',
    shortLabel: '03. Patient Login',
    tag: '03 / 08 — VAXCARE',
    fig: 'FIG. 03 / 08 — PATIENT LOGIN',
    title: 'Patient Login',
    caption: 'Clean authentication card for returning patients to sign in with email and password.',
  },
  {
    src: '/images/vaccination/Vaccination-4.png',
    shortLabel: '04. Patient Dashboard',
    tag: '04 / 08 — VAXCARE',
    fig: 'FIG. 04 / 08 — PATIENT DASHBOARD',
    title: 'Patient Dashboard',
    caption: 'Central dashboard with quick actions and a step-by-step Vaccination Journey progress tracker.',
  },
  {
    src: '/images/vaccination/Vaccination-7.png',
    shortLabel: '05. Centre Finder',
    tag: '05 / 08 — VAXCARE',
    fig: 'FIG. 05 / 08 — VACCINATION CENTER FINDER',
    title: 'Vaccination Center Finder',
    caption: 'Location search interface to discover nearby vaccination centres by city, area, or PIN code.',
  },
  {
    src: '/images/vaccination/Vaccination-5.png',
    shortLabel: '06. Book Vaccination',
    tag: '06 / 08 — VAXCARE',
    fig: 'FIG. 06 / 08 — BOOK A VACCINATION',
    title: 'Book a Vaccination',
    caption: 'Guided four-step appointment booking flow for selecting vaccine, centre, date, and time slot.',
  },
  {
    src: '/images/vaccination/Vaccination-6.png',
    shortLabel: '07. Health Records',
    tag: '07 / 08 — VAXCARE',
    fig: 'FIG. 07 / 08 — VACCINATION RECORDS',
    title: 'Vaccination Records',
    caption: 'Health record summary showing total, completed, and upcoming doses with downloadable record support.',
  },
  {
    src: '/images/vaccination/Vaccination-8.png',
    shortLabel: '08. Dose Reminder',
    tag: '08 / 08 — VAXCARE',
    fig: 'FIG. 08 / 08 — SMART DOSE REMINDER',
    title: 'Smart Dose Reminder',
    caption: 'Reminder scheduler allowing patients to configure vaccine, dose number, and next due date alerts.',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Programming',
    items: ['C', 'Python'],
    mobileSpan2: false,
    accent: false,
  },
  {
    category: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
    mobileSpan2: true,
    accent: false,
  },
  {
    category: 'Database',
    items: ['MySQL', 'Supabase'],
    mobileSpan2: false,
    accent: false,
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Canva'],
    mobileSpan2: false,
    accent: false,
  },
  {
    category: 'Other',
    items: ['UI/UX Design', 'Prompt Engineering'],
    mobileSpan2: false,
    accent: true,
  },
];

export interface CertificateGalleryItem {
  id: string;
  index: string;
  issuer: string;
  title: string;
  courseLabel: string;
  dateLabel: string;
  imageSrc: string;
  alt: string;
  details: string;
  focusAreas: string[];
}

export interface TextCredentialItem {
  id: string;
  index: string;
  category: string;
  issuer: string;
  title: string;
  summary: string;
  tags: string[];
  tone: 'light' | 'warm' | 'dark';
}

export const CERTIFICATE_GALLERY: CertificateGalleryItem[] = [
  {
    id: 'huggingface-agents',
    index: '01',
    issuer: 'Hugging Face',
    title: 'Fundamentals of Agents',
    courseLabel: 'Hugging Face Agents Course · Unit 1',
    dateLabel: 'Nov 2026',
    imageSrc: '/hugging%20face%20certi.jpeg',
    alt: 'Certificate of Achievement for Fundamentals of Agents issued by Hugging Face to Shrinidhi S Badiger',
    details:
      'Completed Unit 1: Foundations of Agents in the Hugging Face Agents Course, exploring agentic loops, tool calling, and structured reasoning workflows.',
    focusAreas: ['Agentic Loops', 'Tool Calling', 'Prompt Engineering'],
  },
  {
    id: 'udemy-dsa',
    index: '02',
    issuer: 'Udemy',
    title: 'Data Structures and Algorithms in Python',
    courseLabel: '46.5 Hours · Instructor: Elshad Karimov',
    dateLabel: 'Nov 2026',
    imageSrc: '/DSA%20in%20Python%20Certi.jpg',
    alt: 'Certificate of Completion for The Complete Data Structures and Algorithms Course in Python issued by Udemy to Shrinidhi Badiger',
    details:
      'Completed 46.5 hours of structured algorithmic problem solving across arrays, linked lists, trees, graphs, recursion, and time/space complexity analysis in Python.',
    focusAreas: ['Trees & Graphs', 'Algorithmic Complexity', 'Problem Solving'],
  },
];

export const TEXT_CREDENTIALS: TextCredentialItem[] = [
  {
    id: 'ibm-python',
    index: '01',
    category: 'Technical Coursework',
    issuer: 'IBM',
    title: 'Python for Data Science',
    summary:
      'Foundational coursework covering Python data structures, analytical workflows, NumPy and Pandas manipulation, and data science problem solving.',
    tags: ['Python Fundamentals', 'NumPy & Pandas', 'Data Analysis'],
    tone: 'light',
  },
  {
    id: 'aifi-appreciation',
    index: '02',
    category: 'Community Recognition',
    issuer: 'AiFI — REVA University',
    title: 'AiFI Appreciation Certificate',
    summary:
      'Recognition for core team contributions in visual direction, media design, and digital outreach for AiFI — The AIML Club.',
    tags: ['Media & Design', 'Visual Direction', 'Core Team'],
    tone: 'warm',
  },
  {
    id: 'aifi-event-organising',
    index: '03',
    category: 'Event Leadership',
    issuer: 'AiFI — REVA University',
    title: 'AiFI Event Organising Team Appreciation Certificate',
    summary:
      'Awarded for organising and coordinating technical workshops, club sessions, and hackathon operations with the AiFI student community.',
    tags: ['Event Coordination', 'Workshops', 'Hackathons'],
    tone: 'dark',
  },
];
