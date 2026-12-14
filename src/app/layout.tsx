import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "NuraPrep | Full-Spectrum TEAS 7 Practice";
const description =
  "Prepare for Reading, Math, Science, and English & Language Usage on the TEAS 7 with adaptive study plans and worked explanations. NuraPrep is not affiliated with or endorsed by ATI.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s | NuraPrep",
  },
  description,
  applicationName: "NuraPrep",
  authors: [{ name: "Ishan Wakade" }],
  keywords: [
    "TEAS 7 practice",
    "nursing school preparation",
    "adaptive practice",
  ],
  openGraph: {
    title,
    description,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
