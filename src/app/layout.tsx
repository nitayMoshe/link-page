import type { Metadata } from "next";
import { Heebo } from "next/font/google"; // ייבוא הפונט
import "./globals.css"; // ייבוא קובץ העיצוב

// הגדרת הפונט
const heebo = Heebo({ subsets: ["hebrew", "latin"] });

export const metadata: Metadata = {
  title: "VME Profile",
  description: "View user profile on VME",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className={heebo.className}>{children}</body>
    </html>
  );
}
