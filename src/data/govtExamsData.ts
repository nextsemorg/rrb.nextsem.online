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
    driveFolderHint: "nextsem.ca@gmail.com / RRB / NTPC",
  },
  {
    id: "rrb-group-d",
    name: "RRB Group D (Level 1)",
    category: "Group D",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB / Group-D",
  },
  {
    id: "rrb-alp",
    name: "RRB ALP & Technician",
    category: "ALP / Tech",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB / ALP-Tech",
  },
  {
    id: "rrb-rpf",
    name: "RPF Constable & Sub-Inspector (SI)",
    category: "RPF",
    conductingBody: "Railway Protection Force / RRB",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB / RPF",
  },
  {
    id: "rrb-je",
    name: "RRB Junior Engineer (JE)",
    category: "RRB JE",
    conductingBody: "Railway Recruitment Board",
    officialUrl: "https://www.rrbcdg.gov.in",
    driveFolderHint: "nextsem.ca@gmail.com / RRB / JE",
  },
];

export const INITIAL_GOVT_RESOURCES: GovtResourceItem[] = [
  {
    id: "rrb-ntpc-syl-2026",
    examId: "rrb-ntpc",
    examName: "RRB NTPC (Graduate & Undergraduate)",
    category: "RRB NTPC",
    type: "syllabus",
    title: "RRB NTPC CBT-1 & CBT-2 Official Syllabus (Maths, Reasoning, General Awareness)",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://www.rrbcdg.gov.in",
    officialPortalUrl: "https://www.rrbcdg.gov.in",
    notes: "Upload RRB NTPC PDF to nextsem.ca@gmail.com Google Drive and update link here.",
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
