import type { Metadata } from "next";

import "@/app/globals.css";

// This project ships with a system-font stack (see app/globals.css) because
// the build sandbox used to generate it can't reach fonts.googleapis.com.
// If you have network access, swap it back to next/font/google:
//
//   import { Inter } from "next/font/google";
//   const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
//   ...then add `${inter.variable}` to the <body> className below.

export const metadata: Metadata = {
  title: "Phsar Digital",
  description: "Phsar Digital account dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
