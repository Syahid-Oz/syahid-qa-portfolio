import type { Metadata } from "next";
import { Newsreader, Courier_Prime } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const courierPrime = Courier_Prime({
  variable: "--font-courier",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = "https://syahid-oz.github.io";
const sitePath = "/syahid-qa-portfolio/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Syahid Hidayatullah | Software Engineer & QA Tester",
  description:
    "Portfolio of Syahid Hidayatullah, software engineer, QA manual tester and IT specialist. Manual software testing, test case design, regression testing, defect tracking, C# / .NET, Python, Selenium and technical support.",
  alternates: {
    canonical: sitePath,
  },
  openGraph: {
    title: "Syahid Hidayatullah | Software Engineer & QA Tester",
    description:
      "Software engineering, quality assurance and technical problem-solving portfolio.",
    type: "website",
    url: `${siteUrl}${sitePath}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${courierPrime.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
