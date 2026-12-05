// ---------------------------------------------------------------
// All the text on the site lives here. Edit this file to update
// your portfolio — you don't need to touch the components.
// ---------------------------------------------------------------

export const profile = {
  name: 'Adnan Alahi Shownok',
  role: 'Software Engineer',
  tagline:
    'I build business systems on Salesforce, SAP and AI — from understanding the requirement to shipping tested code.',
  location: 'Dhaka, Bangladesh',
  email: 'adnanshownok@gmail.com',
  phone: '+8801961262993',
  github: 'https://github.com/adnanshownok',
  // Check this matches your real public profile URL (it should contain /in/)
  linkedin: 'https://www.linkedin.com/in/adnan-alahi-shownok-06aa22249/',
  // To show a "Download CV" button: put your CV PDF in the /public folder
  // and set this to its file name, e.g. 'Adnan_Alahi_Shownok_CV.pdf'.
  cv: null,
};

// Short facts shown beside the About text
export const facts = [
  { label: 'Based in', value: 'Dhaka, Bangladesh' },
  { label: 'Experience', value: 'Salesforce trainee, BJIT Limited' },
  { label: 'Focus', value: 'Salesforce, SAP ABAP, AI' },
  { label: 'Education', value: 'B.Sc. in CSE, AUST (2026)' },
  { label: 'Status', value: 'Open to full-time roles' },
];

export const about = [
  "I'm a Computer Science and Engineering graduate from Ahsanullah University of Science and Technology (2026) and trained at BJIT Limited on the Salesforce platform.",
  'I like the part of engineering that sits between people and code: working out what a business actually needs, designing a clean data model for it, and writing software that is tested and easy to explain to non-technical people.',
  "Right now I'm learning SAP ABAP so I can work across both CRM and ERP systems.",
];

export const experience = [
  {
    title: 'Trainee Software Engineer – Salesforce',
    org: 'BJIT Limited',
    place: 'Dhaka',
    dates: 'Sep 2026 – Nov 2026',
    points: [
      'Gathered requirements with team leads and translated them into Salesforce user stories and CRM solutions',
      'Built Salesforce features with Apex, Flows and custom objects, and wrote SOQL queries for reporting',
      'Created reports and dashboards, tested features and wrote documentation in an Agile team',
    ],
  },
];

export const featuredProject = {
  name: 'Helios Equipment Services',
  subtitle: 'End-to-end Salesforce implementation',
  date: 'Nov 2026',
  summary:
    'A single Salesforce org that runs the whole cycle for a refrigeration and compressed-air service company across Benelux, the Nordics and DACH: web enquiries become deals, won deals create equipment and coverage plans, and customer emails become routed cases that an Apex engine schedules onto engineers’ working days.',
  figures: [
    { value: '40+', label: 'requirements delivered from the SRS' },
    { value: '6', label: 'user personas with least-privilege access' },
    { value: '95%', label: 'Apex test coverage' },
    { value: '200', label: 'cases planned in one bulk test' },
  ],
  points: [
    'Web-to-Lead, deal approvals, Email-to-Case and Web-to-Case with automatic routing and acknowledgements',
    'Data model built on junction objects, roll-ups and cross-object formulas, so totals are kept by the platform rather than by automation',
    'Security that starts closed: private sharing, roles, sharing rules, permission set groups and field-level security',
    'An Apex scheduling engine that fills each engineer’s remaining daily capacity across business hours and holidays, with nightly replanning',
    'An Agentforce service agent with five subagents and prompt templates, limited to exactly the data its actions need',
  ],
  stack: ['Sales Cloud', 'Service Cloud', 'Apex', 'Flow', 'SOQL', 'Agentforce', 'Prompt Builder'],
  links: [
    { label: 'Web forms', href: 'https://adnanshownok30279.github.io/helios-equipment-services' },
  ],
};

export const projects = [
  {
    name: 'Hybrid ML + LLM intrusion detection system',
    meta: 'B.Sc. thesis, 2025–2026',
    text: 'A two-stage system: machine-learning classifiers flag attacks, then a four-agent LLM pipeline with retrieval writes threat reports. 99.87% accuracy on CICIDS2017; reports rated 4.6+/5 by an LLM judge.',
    stack: ['Python', 'XGBoost', 'LLaMA', 'RAG', 'Pinecone'],
  },
  {
    name: 'Flappy Clouds',
    meta: 'Team project, 2025',
    text: 'An e-commerce site for crochet and handmade jewelry. I implemented authentication and integrated it through the team’s Git workflow.',
    stack: ['ASP.NET Core MVC', 'C#', 'Entity Framework Core'],
  },
  {
    name: 'Online bookstore management system',
    meta: '2024',
    text: 'A full-stack bookstore with inventory and order management on a normalized MySQL database, CRUD operations and secure login.',
    stack: ['PHP', 'MySQL'],
  },
  {
    name: 'Student management system',
    meta: '2023',
    text: 'A Java desktop app for enrollment, grades and attendance, structured with object-oriented design and a Swing interface.',
    stack: ['Java', 'Swing'],
  },
];

export const skills = [
  { group: 'Salesforce', items: ['Apex', 'SOQL', 'Flow', 'Lightning Web Components', 'Sales Cloud', 'Service Cloud', 'Security and sharing', 'Agentforce'] },
  { group: 'SAP', items: ['ABAP (learning)', 'Data Dictionary', 'Internal tables', 'ALV reports'] },
  { group: 'Languages', items: ['Python', 'Java', 'C#', 'PHP', 'JavaScript', 'SQL'] },
  { group: 'Data and AI', items: ['MySQL', 'Database design', 'scikit-learn', 'PyTorch', 'RAG', 'LLMs'] },
  { group: 'Ways of working', items: ['Requirements gathering', 'Documentation', 'Testing', 'Git', 'Agile'] },
];

export const education = [
  {
    title: 'B.Sc. in Computer Science and Engineering',
    org: 'Ahsanullah University of Science and Technology',
    dates: '2026',
    note: 'Thesis: Leveraging Agent-Based LLMs for Malicious Attack Detection and Mitigation from IDS Logs — supervised by Prof. Dr. Kazi A. Kalpoma',
  },
];
