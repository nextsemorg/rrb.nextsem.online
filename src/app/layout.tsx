import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RRB Railway Exams Hub (rrb.nextsem.online) | Syllabus, Notifications & PYQs — NextSem Academy",
  description:
    "RRB NTPC, Group D, ALP, Technician, RPF & JE: Official Syllabus, Notifications, Previous Year Question Papers & Daily Timetable.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
