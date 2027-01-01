export const LINKS = {
  email: "komaldubeyjul@gmail.com",
  linkedin: "https://linkedin.com/in/komaldubey31",
  github: "https://github.com/komal-Dubey",
};

// Where a feature sits on the screenshot, in percent
export type Spot = { title: string; text: string; box: [x: number, y: number, w: number, h: number] };

export type Project = {
  name: string;
  kind: string;
  text: string;
  link: string;
  image: string;
  size: [width: number, height: number];
  stack: string;
  spots: Spot[];
};

export const PROJECTS: Project[] = [
  {
    name: "Taskloom",
    kind: "Project management for teams",
    text: "Plan work on a board, then open the Loom to see who is doing what, day by day.",
    link: "https://taskloom-xi.vercel.app",
    image: "/taskloom.png",
    size: [1041, 545],
    stack: "Next.js, TypeScript, Tailwind CSS, shadcn/ui, MongoDB",
    spots: [
      { title: "One row per person", text: "You see at once who has too much work.", box: [1.9, 63.3, 96.3, 25] },
      { title: "Every task is a thread", text: "Drag it sideways and its dates change.", box: [24.4, 76.4, 21, 5] },
      { title: "Blocked tasks", text: "A locked task waits until another one is done.", box: [27.4, 82, 21, 5.2] },
    ],
  },
  {
    name: "FormNest",
    kind: "Form builder",
    text: "Build a form by dragging fields, share the link and read every response in one inbox.",
    link: "https://formbuilder-cyan.vercel.app",
    image: "/formnest.png",
    size: [1280, 670],
    stack: "Next.js, TypeScript, Tailwind CSS, shadcn/ui, MongoDB",
    spots: [
      { title: "Drag a field in", text: "Ten field types, from short text to star rating.", box: [0.8, 16.1, 18.2, 36.7] },
      { title: "Edit it in place", text: "The form looks the same here and on the public page.", box: [25.2, 29.1, 46, 14.2] },
      { title: "Questions that react", text: "Show a question only after a certain answer.", box: [77.2, 45, 22, 16.8] },
    ],
  },
];

export const FACTS = [
  { value: "2+ years", name: "Experience", text: "Building web apps at two companies" },
  { value: "2", name: "Live projects", text: "Taskloom and FormNest" },
  { value: "6", name: "Work projects", text: "For labs, schools, HR teams and more" },
  { value: "8.5", name: "CGPA", text: "B.Tech in Computer Science, AKTU" },
];

export type Work = {
  name: string;
  text: string;
  points: string[];
  stack: string;
};

type Job = { company: string; role: string; dates: string; work: Work[] };

export const JOBS: Job[] = [
  {
    company: "Itdose Infosystem",
    role: "Software Developer",
    dates: "Mar 2026 to now",
    work: [
      {
        name: "Healthcare lab platform",
        text: "A platform that labs and hospitals use to run their daily work.",
        points: [
          "Worked on the modules for doctors, patient records, test results and report generation",
          "Made reusable React components that are shared between modules",
          "Connected the screens to backend APIs for lab and hospital workflows",
        ],
        stack: "React, Redux Toolkit",
      },
      {
        name: "B2B lab platform",
        text: "A new lab management platform for many clients, which I helped build from scratch.",
        points: [
          "Built dashboards for each client, with their own features and workflows",
          "Added a payment gateway so clients can pay online",
        ],
        stack: "React, payment gateway",
      },
    ],
  },
  {
    company: "Web square Software",
    role: "Web Developer",
    dates: "Nov 2024 to Feb 2026",
    work: [
      {
        name: "RNC Inspection System",
        text: "A web system for registering employees and inspecting colleges.",
        points: [
          "Built dynamic forms and dashboards for inspection reports and tracking",
          "Connected REST APIs for employee onboarding, inspection data and workflows",
          "Made the whole frontend responsive",
        ],
        stack: "Next.js, Material UI",
      },
      {
        name: "Hajri Management Software",
        text: "Attendance and payroll software for companies.",
        points: [
          "Tracks daily attendance and keeps employee records",
          "Creates salary slips automatically",
          "Connected REST APIs for registration, attendance and payroll data",
        ],
        stack: "Next.js, Material UI",
      },
      {
        name: "Safenest Pest CRM",
        text: "A promotional website for a pest control company.",
        points: [
          "Built the services, about, contact and service details pages",
          "Connected the enquiry form and page content to APIs",
          "Made it work smoothly on desktop and mobile",
        ],
        stack: "React, Next.js, Material UI",
      },
    ],
  },
  {
    company: "Paathshala ERP",
    role: "Project",
    dates: "",
    work: [
      {
        name: "School management",
        text: "One system for the daily work of a school.",
        points: [
          "Manages student records, attendance, fees and certificates",
          "Connected REST APIs for student data, attendance and fees",
          "Designed dashboards and reusable UI components",
        ],
        stack: "React, Next.js, Material UI",
      },
    ],
  },
];

export const STUDIES = [
  { name: "B.Tech in Computer Science", place: "AKTU, Lucknow, CGPA 8.5", dates: "2019 to 2023" },
  { name: "Full Stack Development Bootcamp", place: "KnowledgeHut upGrad", dates: "" },
  { name: "MERN Stack Training", place: "Ducat", dates: "" },
  { name: "Outstanding Academic Performance", place: "Award from AKTU", dates: "" },
];
