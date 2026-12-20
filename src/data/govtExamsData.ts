export type ResourceType = "syllabus" | "advertisement" | "pyq" | "notes";

export interface GovtResourceItem {
  id: string;
  examId: string;
  examName: string;
  category: "RRB NTPC" | "Group D" | "ALP / Tech" | "RPF" | "RRB JE";
  type: ResourceType;
  title: string;
  yearOrCycle: string;
  language: "English" | "Hindi" | "Bilingual";
  pdfUrl: string;
  officialPortalUrl?: string;
  notes?: string;
}

export interface GovtExamMeta {
  id: string;
  name: string;
  category: GovtResourceItem["category"];
  conductingBody: string;
  officialUrl: string;
  driveFolderHint: string;
}

export const GOVT_EXAMS: GovtExamMeta[] = [
  {
    id: "rrb-ntpc",
    name: "RRB NTPC (Graduate & Undergraduate)",
    category: "RRB NTPC",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB_by_NextSem / 03_PYQs / RRB_NTPC",
  },
  {
    id: "rrb-group-d",
    name: "RRB Group D (Level 1)",
    category: "Group D",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB_by_NextSem / 03_PYQs / Group_D",
  },
  {
    id: "rrb-alp",
    name: "RRB ALP & Technician",
    category: "ALP / Tech",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB_by_NextSem / 03_PYQs / ALP_Tech",
  },
  {
    id: "rrb-rpf",
    name: "RPF Constable & Sub-Inspector (SI)",
    category: "RPF",
    conductingBody: "Railway Protection Force / RRB",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB_by_NextSem / 03_PYQs / RPF",
  },
  {
    id: "rrb-je",
    name: "RRB Junior Engineer (JE)",
    category: "RRB JE",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB_by_NextSem / 03_PYQs / RRB_JE",
  },
];

export const INITIAL_GOVT_RESOURCES: GovtResourceItem[] = [
  {
    id: "rrb-syllabus-drive",
    examId: "rrb-ntpc",
    examName: "RRB NTPC (Graduate & Undergraduate)",
    category: "RRB NTPC",
    type: "syllabus",
    title: "RRB Syllabus Archive Folder (01_Syllabus)",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1YJj6iOC2u5CDqUOE5Bg8wq7J_8PABe7v",
    officialPortalUrl: "https://www.rrbcdg.gov.in",
    notes: "Connected to nextsem.ca@gmail.com -> RRB_by_NextSem / 01_Syllabus.",
  },
  {
    id: "rrb-adv-drive",
    examId: "rrb-group-d",
    examName: "RRB Group D (Level 1)",
    category: "Group D",
    type: "advertisement",
    title: "RRB Notifications & CEN Advertisements Folder (02_Advertisements)",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1BtAnQIQXIz0HYgX56P5hI3c1OhWg-ayp",
    officialPortalUrl: "https://www.rrbcdg.gov.in",
    notes: "Connected to nextsem.ca@gmail.com -> RRB_by_NextSem / 02_Advertisements.",
  },
  {
    id: "rrb-pyq-drive",
    examId: "rrb-alp",
    examName: "RRB ALP & Technician",
    category: "ALP / Tech",
    type: "pyq",
    title: "Railway PYQs Archive (NTPC, Group D, ALP, RPF, JE)",
    yearOrCycle: "PYQ Archive",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1Alr80kktXNnJisxWg1YZl6X5gdYiZ8jr",
    officialPortalUrl: "https://www.rrbcdg.gov.in",
    notes: "Exam-wise PYQ subfolders inside RRB_by_NextSem / 03_PYQs.",
  },
  {
    id: "rrb-notes-drive",
    examId: "rrb-je",
    examName: "RRB Junior Engineer (JE)",
    category: "RRB JE",
    type: "notes",
    title: "Railway Notes & Books Folder (04_Notes_Books)",
    yearOrCycle: "2026",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1ik8Zs4NVuT9a0SjCMvu3_jrxbf6j-bcl",
    officialPortalUrl: "https://www.rrbcdg.gov.in",
    notes: "Connected to nextsem.ca@gmail.com -> RRB_by_NextSem / 04_Notes_Books.",
  },
  {
    id: "rrb-maths-drive",
    examId: "rrb-ntpc",
    examName: "RRB NTPC (Graduate & Undergraduate)",
    category: "RRB NTPC",
    type: "notes",
    title: "Railway Quantitative Aptitude & General Science Practice Sheets",
    yearOrCycle: "2026",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1--wr_oLk92GONn68ksF0RbH-fEYypk8Y",
    officialPortalUrl: "https://www.rrbcdg.gov.in",
    notes: "Govt Job Maths Drive reference.",
  },
];
