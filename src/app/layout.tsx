import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://manyproject.my";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Syahid Hidayatullah | QA Manual Tester & Software Tester",
  description: "Portfolio of Syahid Hidayatullah, QA Manual Tester and IT Specialist specializing in manual software testing, test case design, regression testing, defect tracking, Selenium and technical support.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Syahid Hidayatullah | QA Manual Tester & Software Tester",
    description: "QA Manual Tester and IT Specialist portfolio.",
    type: "website",
    url: siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
