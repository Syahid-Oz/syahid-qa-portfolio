"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

const RESUME_URL = "/syahid-qa-portfolio/syahid-hidayatullah-resume.pdf";
const GITHUB_PROFILE_URL = "https://github.com/Syahid-Oz";
const LINKEDIN_URL =
  "https://www.linkedin.com/in/syahid-hidayatullah-rayalli-b65879194/";
const EMAIL = "syahidhidayatullah.rayalli@yahoo.com";
const WHATSAPP_URL = "https://wa.me/message/SYJ7LTUFPOAMJ1";
const LIVE_PORTFOLIO_URL = "https://syahid-oz.github.io/syahid-qa-portfolio/";

const WORDMARK_LETTERS = ["S", "Y", "A", "H", "I", "D"];

type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  archived: boolean;
};

type ProjectLink = { label: string; href: string };
type FigureKind = "pos" | "ledger" | "bot" | "qa" | "room" | "threads" | "voice";

type Project = {
  num: string;
  name: string;
  description: string;
  stack: string[];
  status: string;
  details: string;
  links: ProjectLink[];
  figure: FigureKind;
};

type PracticeNote = {
  code: string;
  name: string;
  description: string;
  tools: string[];
  skills: string;
  details: string;
};

type DetailItem = {
  code: string;
  name: string;
  summary: string;
  details: string;
  stack: string;
  status: string;
  links: ProjectLink[];
};

const NAV_ITEMS = [
  { id: "about", num: "01", label: "ABOUT" },
  { id: "expertise", num: "02", label: "EXPERTISE" },
  { id: "projects", num: "03", label: "PROJECTS" },
  { id: "experience", num: "04", label: "EXPERIENCE" },
  { id: "contact", num: "05", label: "CONTACT" },
];

const HERO_SPECS = [
  ["LOCATION", "MALAYSIA"],
  ["SPECIALIZATION", "SOFTWARE QA"],
  ["FOCUS", "QUALITY & DEVELOPMENT"],
  ["STATUS", "OPEN TO OPPORTUNITIES"],
];

const ABOUT_STEPS = [
  {
    num: "01",
    label: "THINKING",
    text: "Understanding requirements before implementation.",
  },
  {
    num: "02",
    label: "TESTING",
    text: "Identifying problems through structured testing and verification.",
  },
  {
    num: "03",
    label: "BUILDING",
    text: "Developing practical software solutions.",
  },
  {
    num: "04",
    label: "IMPROVING",
    text: "Refining systems through feedback and iteration.",
  },
];

const EXPERTISE_COLUMNS = [
  [
    {
      code: "A",
      title: "QUALITY ASSURANCE",
      items: [
        "Manual Testing",
        "Functional Testing",
        "Regression Testing",
        "Test Case Design",
        "Bug Reporting",
        "Test Documentation",
      ],
    },
    {
      code: "B",
      title: "SOFTWARE & DEVELOPMENT",
      items: [
        "Software Development",
        "C# / .NET",
        "Python",
        "Database Fundamentals",
        "Web Technologies",
        "SQL Server",
        "Visual Studio",
      ],
    },
  ],
  [
    {
      code: "C",
      title: "IT & TECHNICAL SUPPORT",
      items: [
        "Hardware Troubleshooting",
        "Software Maintenance",
        "Network Troubleshooting",
        "POS Support",
        "Technical Documentation",
        "IT Helpdesk & Support",
        "Network Configuration",
        "AutoCount POS",
      ],
    },
    {
      code: "D",
      title: "CRM & AUTOMATION",
      items: [
        "GoHighLevel",
        "Sales Funnels",
        "Landing Pages",
        "Email / SMS Automation",
        "DNS",
        "SMTP",
        "SPF",
        "DKIM",
        "Client Onboarding",
      ],
    },
    {
      code: "E",
      title: "TOOLS",
      items: ["Selenium", "Visual Studio", "SQL Server", "Microsoft Office"],
    },
  ],
];

const PROJECTS: Project[] = [
  {
    num: "01",
    name: "MyPOS",
    description:
      "A native Windows point-of-sale application for small and medium retail businesses.",
    stack: ["C#", ".NET 8", "WPF", "EF Core", "MySQL"],
    status:
      "In development. The connection gate, schema setup, first administrator setup and employee login are built. Transactional POS workflows are planned for later phases.",
    details:
      "The repository uses .NET 8, WPF, MVVM with CommunityToolkit.Mvvm, Entity Framework Core and MySQL 8. The current phase covers the database connection gate, schema initialisation, first administrator setup and employee login. Transactional POS workflows are added in later phases.",
    links: [{ label: "GITHUB ↗", href: "https://github.com/Syahid-Oz/MyPOS" }],
    figure: "pos",
  },
  {
    num: "02",
    name: "MyAccounting",
    description:
      "An accounting software project in private development. Public details are not available yet.",
    stack: ["PRIVATE PROJECT"],
    status:
      "Not yet published. No public repository or live demo is available.",
    details:
      "This project is in private development. No public repository, stack details or live demonstration are available at this time.",
    links: [],
    figure: "ledger",
  },
  {
    num: "03",
    name: "IMVU AI Bot",
    description:
      "A TypeScript bot for IMVU. It replies to room chat and inbox messages, accepts friend requests, keeps conversation memory and reconnects automatically.",
    stack: ["TypeScript", "Node.js", "IMVU libraries"],
    status: "Public repository on GitHub.",
    details:
      "Features listed in the repository: AI room chat replies, inbox auto-reply, auto-accept for friend requests, keep-alive with reconnection, per-user conversation memory, welcome messages and configurable bot personality.",
    links: [
      {
        label: "GITHUB ↗",
        href: "https://github.com/Syahid-Oz/IMVUAIBOT-3",
      },
    ],
    figure: "bot",
  },
  {
    num: "04",
    name: "QA Testing Portfolio",
    description:
      "This portfolio: a live QA demonstration, testing workflow notes and a verified project record in one editorial site.",
    stack: ["Next.js", "React", "TypeScript", "CSS"],
    status: "Live on GitHub Pages. Source code is public.",
    details:
      "A static Next.js portfolio with an interactive QA testing demonstration, simulated test results, a live GitHub repository feed and records of projects, experience and certifications.",
    links: [
      {
        label: "GITHUB ↗",
        href: "https://github.com/Syahid-Oz/syahid-qa-portfolio",
      },
      { label: "LIVE SITE ↗", href: LIVE_PORTFOLIO_URL },
    ],
    figure: "qa",
  },
  {
    num: "05",
    name: "IMVU Room Assistant",
    description:
      "A self-hosted IMVU room bot. It greets visitors, chats through a configurable AI provider, plays music and can stream to the room radio. It includes a web dashboard and Docker deployment.",
    stack: [
      "TypeScript",
      "Node.js",
      "Express",
      "WebSocket",
      "SQLite",
      "FFmpeg",
      "Docker",
    ],
    status:
      "Public repository. The README notes that IMVU does not support avatar movement for third-party clients, and the project reports only what works.",
    details:
      "The README lists working features: account sign-in and room join, chat and join/leave events, configurable AI chat with OpenAI-compatible or Ollama providers, welcome messages, a music engine, room radio streaming, a dark web dashboard and Docker deployment. Avatar positioning and outfit changes are not supported by the IMVU platform.",
    links: [
      {
        label: "GITHUB ↗",
        href: "https://github.com/Syahid-Oz/imvu-music-bot",
      },
    ],
    figure: "room",
  },
  {
    num: "06",
    name: "Threads Poster Bot",
    description:
      "A local Python app that posts to Threads on a repeating schedule. It supports reply chains, uploads images through ImgBB and includes a local dashboard with post-limit counters.",
    stack: ["Python", "Threads API", "ImgBB"],
    status: "Public repository.",
    details:
      "The app publishes single posts and reply chains to Threads using the official Threads API. Images are uploaded to ImgBB to get a public URL. The local dashboard tracks the daily post and reply limits.",
    links: [
      {
        label: "GITHUB ↗",
        href: "https://github.com/Syahid-Oz/affiliate-poster",
      },
    ],
    figure: "threads",
  },
  {
    num: "07",
    name: "AI Streamer",
    description:
      "An emotion-aware voice assistant. It combines a language model, expressive speech synthesis, short-term and persistent memory, and seven emotional states.",
    stack: ["Python", "NVIDIA NIM API", "ElevenLabs"],
    status: "Public repository.",
    details:
      "The project uses the NVIDIA NIM API for language responses and ElevenLabs for speech synthesis. It includes short-term conversation history, persistent affinity memory, seven emotional states and inactivity detection.",
    links: [
      { label: "GITHUB ↗", href: "https://github.com/Syahid-Oz/Ai-Streamer" },
    ],
    figure: "voice",
  },
];

const PRACTICE_NOTES: PracticeNote[] = [
  {
    code: "A",
    name: "Selenium Automation",
    description:
      "Basic browser automation scripts for repetitive test scenarios.",
    tools: ["Selenium", "Visual Studio"],
    skills: "Automation exposure, repeatability",
    details:
      "Initial Selenium scripts created during software testing work. They cover repetitive scenarios and give a first step toward repeatable test runs.",
  },
  {
    code: "B",
    name: "GoHighLevel CRM Implementation",
    description:
      "CRM configuration and marketing automation systems for client workflows.",
    tools: ["GoHighLevel", "DNS", "SMTP", "SPF", "DKIM"],
    skills: "Configuration, onboarding, troubleshooting",
    details:
      "Hands-on CRM implementation. The work covered sales funnels, landing pages, forms, calendars, automated email and SMS campaigns, domain records and client onboarding walkthroughs.",
  },
  {
    code: "C",
    name: "AutoCount POS Technical Support",
    description:
      "Hands-on support across POS software, terminals and peripherals.",
    tools: ["AutoCount", "Printers", "Scanners"],
    skills: "Root-cause analysis, technical support",
    details:
      "Onsite and remote support for AutoCount POS systems. The work covered software issues, terminals, printers and scanners, plus client training.",
  },
];

const EXPERIENCES = [
  {
    period: "JUN 2025 — DEC 2025",
    role: "IT Support Executive",
    company: "Nasihat Niaga Sdn. Bhd.",
    highlights: [
      "Deployed and configured GoHighLevel CRM systems",
      "Built sales funnels, landing pages, forms and calendars",
      "Designed automated email and SMS campaigns",
      "Configured DNS, SMTP, SPF and DKIM",
      "Assisted with client onboarding and technical walkthroughs",
    ],
  },
  {
    period: "OCT 2024 — JUN 2025",
    role: "Point of Sale (POS) Technician",
    company: "BT Dot Com Technology",
    highlights: [
      "Troubleshot AutoCount POS systems",
      "Handled hardware and software troubleshooting",
      "Supported terminals, printers and scanners",
      "Gave onsite and remote technical support",
      "Trained clients on daily system use",
    ],
  },
  {
    period: "JUL 2023 — NOV 2023",
    role: "Software Testing Intern",
    company: "Authentic Ventures",
    highlights: [
      "Reduced post-deployment bugs by 15% through structured test documentation and defect prioritisation",
      "Created and executed test cases",
      "Tested OfficeCentral and Zakat Pulau Pinang platforms",
      "Performed defect reporting and prioritisation",
      "Created initial Selenium automation scripts",
    ],
  },
  {
    period: "JAN 2020 — MAR 2020",
    role: "Technical Specialist Intern",
    company: "Apex Store",
    highlights: [
      "Designed a client feedback tracking system",
      "Improved client support response efficiency",
      "Produced marketing content for product campaigns",
    ],
  },
  {
    period: "DEC 2018 — MAR 2019",
    role: "Technical Support",
    company: "OK Computer Solution",
    highlights: [
      "Reduced recurring technical issues by 30% through root-cause tracking and customer education",
      "Diagnosed and repaired hardware and software faults",
      "Maintained an average resolution time under 40 minutes",
    ],
  },
];

const CREDENTIALS = [
  {
    year: "2023",
    name: "ISTQB Certified Tester Foundation Level (CTFL)",
    detail: "QA Manual Tester certification",
  },
  {
    year: "2023",
    name: "Diploma in Software Engineering (Software Tester)",
    detail: "German-Malaysian Institute",
  },
  {
    year: "2022",
    name: "Mahasiswa Anti Rasuah 2022",
    detail: "Recognition",
  },
  {
    year: "2021",
    name: "WorldSkills 2021 — Software Technology",
    detail:
      "Represented German-Malaysian Institute in the Software Technology category.",
  },
  {
    year: "2020",
    name: "Malaysian Skills Certificate (Juruteknik Sistem Komputer)",
    detail: "GIATMARA Kluang",
  },
  { year: "—", name: "CompTIA A+", detail: "Certification" },
  { year: "—", name: "CompTIA Network+", detail: "Certification" },
  { year: "—", name: "CNAA", detail: "Certification" },
];

const MEASUREMENTS = [
  ["SPECIALIZATION", "Quality Assurance"],
  ["EXPERIENCE", "2+ years — software testing, IT support and CRM automation"],
  [
    "TECHNOLOGIES",
    "Manual testing, Selenium, C#, Python, SQL Server, GoHighLevel, AutoCount",
  ],
  ["LOCATION", "Mersing, Johor, Malaysia"],
  ["PORTFOLIO", "GitHub Pages"],
  ["FOCUS", "Software quality and development"],
];

const CONTACT_ITEMS = [
  { label: "EMAIL", href: `mailto:${EMAIL}`, text: EMAIL, external: false },
  { label: "GITHUB", href: GITHUB_PROFILE_URL, text: "github.com/Syahid-Oz", external: true },
  {
    label: "LINKEDIN",
    href: LINKEDIN_URL,
    text: "linkedin.com/in/syahid-hidayatullah-rayalli",
    external: true,
  },
  { label: "WHATSAPP", href: WHATSAPP_URL, text: "Message on WhatsApp", external: true },
  { label: "PHONE", href: "tel:+60114530310", text: "+60 11-4530 3101", external: false },
  { label: "LOCATION", href: null, text: "Mersing, Johor, Malaysia", external: false },
  { label: "RÉSUMÉ", href: RESUME_URL, text: "Download PDF résumé", external: false, download: true },
];

const FIGURE_CAPTIONS: Record<FigureKind, string> = {
  pos: "POS DESKTOP",
  ledger: "LEDGER SYSTEM",
  bot: "CHAT AUTOMATION",
  qa: "TEST ARTIFACTS",
  room: "ROOM BOT + RADIO",
  threads: "POST SCHEDULER",
  voice: "VOICE ASSISTANT",
};

/* ------------------------------------------------------------------
   Interactive QA demonstration data
   ------------------------------------------------------------------ */
const DEMO_STAGES = [
  { num: "01", label: "REQUIREMENT", x: 90 },
  { num: "02", label: "TEST CASE", x: 295 },
  { num: "03", label: "EXECUTION", x: 500 },
  { num: "04", label: "RESULT", x: 705 },
  { num: "05", label: "VERIFICATION", x: 910 },
];

const DEMO_SPINE = [
  "M 124 140 H 259",
  "M 329 140 H 464",
  "M 534 140 H 669",
  "M 739 140 H 874",
];

type DemoVariant = {
  id: "functional" | "regression" | "bug";
  label: string;
  lead: string;
  description: string;
  pathNote: string;
  path: string;
  keys: number[];
  result: string;
  facts: [string, string][];
};

const DEMO_VARIANTS: DemoVariant[] = [
  {
    id: "functional",
    label: "FUNCTIONAL TEST",
    lead: "A requirement becomes a test case.",
    description:
      "The tester turns a requirement into a test case, runs it against the build and compares the actual result with the expected result. The check follows the main path from requirement to verification.",
    pathNote: "Highlighted path: 01 REQUIREMENT → 05 VERIFICATION",
    path: "M 90 106 C 90 22 910 22 910 106",
    keys: [0, 4],
    result: "Simulated result — PASS",
    facts: [
      ["Scenario", "User signs in with valid credentials"],
      ["Expected result", "Dashboard loads"],
      ["Actual result", "Dashboard loads"],
      ["Verdict", "Pass (simulated)"],
    ],
  },
  {
    id: "regression",
    label: "REGRESSION TEST",
    lead: "A code change can break old behavior.",
    description:
      "The tester repeats a fixed set of checks after a change to confirm that existing features still work. When a check fails, the path returns from verification to the test case for another run.",
    pathNote: "Highlighted path: 05 VERIFICATION → 02 TEST CASE (re-test after change)",
    path: "M 910 174 C 910 270 295 270 295 174",
    keys: [4, 1],
    result: "Simulated suite — 22 of 24 pass",
    facts: [
      ["Cases executed", "24 (simulated)"],
      ["Passed", "22 (simulated)"],
      ["Needs review", "02 (simulated)"],
      ["Purpose", "Protect existing behavior"],
    ],
  },
  {
    id: "bug",
    label: "BUG VERIFICATION",
    lead: "A defect needs proof, not guesses.",
    description:
      "The tester reproduces the defect, the developer fixes it and the tester retests. The loop between result and execution confirms the fix before the flow moves on to verification.",
    pathNote: "Highlighted path: 04 RESULT → 03 EXECUTION (reproduce, fix, retest)",
    path: "M 705 174 C 705 238 500 238 500 174",
    keys: [3, 2],
    result: "Simulated ticket — Fixed, ready for retest",
    facts: [
      ["Ticket", "BUG-001 (simulated)"],
      ["Severity / priority", "High / High (simulated)"],
      ["Status", "Fixed · ready for retest"],
      ["Next step", "Retest and regression check"],
    ],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [detail, setDetail] = useState<{
    item: DetailItem;
    trigger: HTMLElement | null;
  } | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [repoLoading, setRepoLoading] = useState(true);
  const [repoError, setRepoError] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const expertiseRef = useRef<HTMLElement>(null);
  const travellerRef = useRef<HTMLDivElement>(null);
  const cellsRef = useRef<(HTMLSpanElement | null)[]>([]);

  const scrollTo = (id: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  /* Entry reveals + active navigation section */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    let revealObserver: IntersectionObserver | null = null;

    if (reduce) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    } else {
      document.documentElement.dataset.motion = "on";
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );
      reveals.forEach((el) => revealObserver?.observe(el));
    }

    const ids = ["home", ...NAV_ITEMS.map((item) => item.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => navObserver.observe(section));

    return () => {
      revealObserver?.disconnect();
      navObserver.disconnect();
    };
  }, []);

  /* Scroll-bound motion: hero wordmark spread + travelling compass */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    const clamp = (value: number, min: number, max: number) =>
      Math.min(max, Math.max(min, value));
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const docTop = (el: HTMLElement | null) =>
      el ? el.getBoundingClientRect().top + window.scrollY : 0;

    const update = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const y = window.scrollY;

      const hero = heroRef.current;
      const heroH = hero ? hero.offsetHeight : vh;

      // Hero wordmark: letters gather toward the centre, then spread on scroll.
      const progress = clamp(y / Math.max(1, heroH * 0.9), 0, 1);
      const spreadBase = Math.min(46, vw * 0.018);
      cellsRef.current.forEach((cell, index) => {
        if (!cell) return;
        const left = index < 3;
        const direction = left ? 1 : -1;
        const rank = left ? 3 - index : index - 2;
        const tx = direction * rank * spreadBase * (1 - progress);
        cell.style.transform = `translate3d(${tx.toFixed(2)}px, 0, 0)`;
      });

      // Travelling engineering compass (desktop only; hidden on tablet and mobile)
      const el = travellerRef.current;
      if (!el) return;
      if (vw < 1200) {
        el.style.visibility = "hidden";
        return;
      }

      const about = aboutRef.current;
      const expertise = expertiseRef.current;
      const aboutTop = docTop(about);
      const aboutH = about ? about.offsetHeight : vh;
      const exTop = docTop(expertise);
      const exH = expertise ? expertise.offsetHeight : vh;

      const frames = [
        { y: 0, x: 0.82, yv: 0.24, r: -8, s: 1, o: 0.9 },
        { y: heroH * 0.9, x: 0.86, yv: 0.46, r: 24, s: 0.9, o: 0.82 },
        { y: aboutTop + aboutH * 0.1, x: 0.95, yv: 0.22, r: 68, s: 0.95, o: 0.78 },
        { y: aboutTop + aboutH * 0.62, x: 0.955, yv: 0.52, r: 132, s: 0.82, o: 0.74 },
        { y: exTop + exH * 0.12, x: 0.955, yv: 0.2, r: 190, s: 0.95, o: 0.74 },
        { y: exTop + exH * 0.92, x: 0.96, yv: 0.44, r: 242, s: 0.74, o: 0 },
      ];

      let k = frames[frames.length - 1];
      if (y <= frames[0].y) {
        k = frames[0];
      } else if (y < frames[frames.length - 1].y) {
        for (let i = 0; i < frames.length - 1; i += 1) {
          const a = frames[i];
          const b = frames[i + 1];
          if (y >= a.y && y <= b.y) {
            const t = smooth((y - a.y) / Math.max(1, b.y - a.y));
            k = {
              y,
              x: lerp(a.x, b.x, t),
              yv: lerp(a.yv, b.yv, t),
              r: lerp(a.r, b.r, t),
              s: lerp(a.s, b.s, t),
              o: lerp(a.o, b.o, t),
            };
            break;
          }
        }
      }

      const w = clamp(vw * 0.074, 96, 120);
      const h = w * (210 / 160);
      const cx = clamp(k.x * vw, w / 2 + 10, vw - w * 0.78 - 8);
      const cy = clamp(k.yv * vh, h / 2 + 10, vh - h / 2 - 10);
      el.style.width = `${w.toFixed(1)}px`;
      el.style.transform = `translate3d(${(cx - w / 2).toFixed(2)}px, ${(
        cy -
        h / 2
      ).toFixed(2)}px, 0) rotate(${k.r.toFixed(2)}deg) scale(${k.s.toFixed(3)})`;
      el.style.opacity = k.o.toFixed(3);
      el.style.visibility = k.o <= 0.01 ? "hidden" : "visible";
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* Live GitHub repository feed */
  useEffect(() => {
    const controller = new AbortController();
    fetch(
      "https://api.github.com/users/Syahid-Oz/repos?sort=updated&direction=desc&per_page=6",
      {
        signal: controller.signal,
        headers: { Accept: "application/vnd.github+json" },
      },
    )
      .then((response) => {
        if (!response.ok) throw new Error("GitHub request failed");
        return response.json() as Promise<GithubRepo[]>;
      })
      .then((repositories) =>
        setRepos(repositories.filter((repository) => !repository.archived)),
      )
      .catch((error: Error) => {
        if (error.name !== "AbortError") setRepoError(true);
      })
      .finally(() => setRepoLoading(false));
    return () => controller.abort();
  }, []);

  /* Close the mobile menu with Escape */
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openProject = (project: Project, trigger: HTMLElement) => {
    setDetail({
      trigger,
      item: {
        code: `PROJECT / ${project.num}`,
        name: project.name,
        summary: project.description,
        details: project.details,
        stack: project.stack.join(" · "),
        status: project.status,
        links: project.links,
      },
    });
  };

  const openPractice = (note: PracticeNote, trigger: HTMLElement) => {
    setDetail({
      trigger,
      item: {
        code: `PRACTICE / ${note.code}`,
        name: note.name,
        summary: note.description,
        details: note.details,
        stack: note.tools.join(" · "),
        status: `Skills demonstrated: ${note.skills}.`,
        links: [],
      },
    });
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="nav">
        <div className="wrap nav-inner">
          <a
            className="brand"
            href="#home"
            aria-label="Syahid — back to top"
            onClick={(event) => {
              event.preventDefault();
              scrollTo("home");
            }}
          >
            Syahid<span className="brand-dot">.</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className={`nav-link ${active === item.id ? "is-active" : ""}`}
                href={`#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(item.id);
                }}
              >
                <span className="n">{item.num}</span> — {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-right">
            <a className="nav-cta" href={RESUME_URL} download>
              Résumé <span aria-hidden="true">↓</span>
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Close" : "Menu"}
              <span aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`mobile-panel ${menuOpen ? "is-open" : ""}`}
        >
          <nav aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className={`mobile-link ${active === item.id ? "is-active" : ""}`}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(item.id);
                }}
              >
                <span className="n">{item.num}</span> — {item.label}
              </a>
            ))}
            <a className="btn btn--solid" href={RESUME_URL} download>
              Download Résumé <span aria-hidden="true">↓</span>
            </a>
          </nav>
        </div>
      </header>

      {/* One travelling engineering instrument, ink only */}
      <div className="traveller" ref={travellerRef} aria-hidden="true">
        <svg
          viewBox="0 0 160 210"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            d="M 22 176 A 110 110 0 0 1 138 176"
            strokeDasharray="3 5"
            opacity="0.55"
          />
          <path d="M 80 34 V 152" strokeDasharray="2 5" opacity="0.45" />
          <path d="M 30 30 H 130 M 30 25 V 35 M 130 25 V 35" opacity="0.6" />
          <circle cx="80" cy="20" r="9" />
          <circle cx="80" cy="20" r="2.5" fill="currentColor" stroke="none" />
          <path d="M 74 28 L 56 102" />
          <path d="M 86 28 L 104 102" />
          <path d="M 54 106 L 32 190 L 26 204" />
          <path d="M 106 106 L 128 190 L 134 204" />
          <circle cx="55" cy="105" r="4.5" />
          <circle cx="105" cy="105" r="4.5" />
          <path d="M 50 128 H 110 M 50 123 V 133 M 110 123 V 133" />
          <path d="M 26 204 L 31 197 M 134 204 L 127 199" />
          <path
            d="M 16 166 l 6 -6 M 144 166 l -6 -6 M 80 62 v 8 M 80 62 h 8"
            opacity="0.55"
          />
        </svg>
      </div>

      <main id="main-content">
        {/* ---------------------------------------------------------- Hero */}
        <section id="home" className="hero" ref={heroRef} aria-label="Introduction">
          <div className="wrap">
            <div className="hero-copy">
              <p className="kicker hero-anim" style={{ "--d": 0 } as CSSProperties}>
                Independent software engineer / QA tester
              </p>
              <h1 className="hero-anim" style={{ "--d": 1 } as CSSProperties}>
                Building software with
                <br />
                precision, curiosity
                <br />
                and an eye for <em>quality.</em>
              </h1>
              <p className="hero-desc hero-anim" style={{ "--d": 2 } as CSSProperties}>
                I work across software testing, development and technical
                problem-solving, turning complex requirements into reliable
                digital experiences.
              </p>
              <div
                className="hero-actions hero-anim"
                style={{ "--d": 3 } as CSSProperties}
              >
                <a
                  className="btn btn--solid"
                  href="#projects"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo("projects");
                  }}
                >
                  Explore my work <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="btn"
                  href="#contact"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo("contact");
                  }}
                >
                  Get in touch <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>

            <dl className="hero-specs">
              {HERO_SPECS.map(([label, value]) => (
                <div className="spec" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div
            className="wordmark wordmark--hero"
            aria-label="Syahid"
            role="img"
          >
            {WORDMARK_LETTERS.map((letter, index) => {
              const left = index < 3;
              return (
                <span
                  key={letter}
                  className="hw-cell"
                  aria-hidden="true"
                  ref={(node) => {
                    cellsRef.current[index] = node;
                  }}
                  style={
                    {
                      "--dir": left ? 1 : -1,
                      "--rank": left ? 3 - index : index - 2,
                      "--d": index,
                    } as CSSProperties
                  }
                >
                  <span className="hw-letter">{letter}</span>
                </span>
              );
            })}
          </div>
        </section>

        {/* --------------------------------------------------------- About */}
        <section
          id="about"
          className="section"
          ref={aboutRef}
          aria-labelledby="about-title"
        >
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">01</span>
              <span className="sec-name">About</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">FIG. 01 / APPROACH</span>
            </div>

            <div className="about-grid">
              <h2 id="about-title" className="display reveal">
                Quality is not an afterthought. It is part of the{" "}
                <em>process.</em>
              </h2>
              <div className="about-copy reveal">
                <p className="about-lead">
                  I am Syahid Hidayatullah Bin Rayalli, a QA manual tester and
                  IT specialist based in Mersing, Johor, Malaysia.
                </p>
                <p>
                  I work across software testing, development and technical
                  support. My experience covers manual functional testing, test
                  case design, regression testing, defect reporting, IT support,
                  POS systems and CRM automation.
                </p>
                <p>
                  I hold an ISTQB CTFL certification and have 2+ years of
                  experience. At Authentic Ventures, I reduced post-deployment
                  bugs by 15% through clear test documentation and defect
                  prioritisation.
                </p>
              </div>
            </div>

            <div className="about-rows reveal">
              {ABOUT_STEPS.map((step) => (
                <div className="about-row" key={step.num}>
                  <span className="idx">{step.num}</span>
                  <span className="lbl">{step.label}</span>
                  <span className="txt">{step.text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------- Expertise */}
        <section
          id="expertise"
          className="section"
          ref={expertiseRef}
          aria-labelledby="expertise-title"
        >
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">02</span>
              <span className="sec-name">Expertise</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">FIG. 02 / TOOLKIT</span>
            </div>

            <h2 id="expertise-title" className="display reveal">
              A working toolkit for <em>quality</em> and delivery.
            </h2>
            <p className="section-intro reveal">
              Testing, software development and technical support. Each line is
              a skill I use in real work.
            </p>

            <div className="skills-cols">
              {EXPERTISE_COLUMNS.map((column, columnIndex) => (
                <div key={columnIndex}>
                  {column.map((group) => (
                    <div className="skill-group reveal" key={group.code}>
                      <div className="skill-group-head">
                        <h3>{group.title}</h3>
                        <span className="code">
                          {group.code} / {String(group.items.length).padStart(2, "0")}
                        </span>
                      </div>
                      <ul className="skill-list">
                        {group.items.map((item, itemIndex) => (
                          <li className="skill-row" key={item}>
                            <span className="s-idx">
                              {String(itemIndex + 1).padStart(2, "0")}
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ Demonstration */}
        <section
          id="demonstration"
          className="section section--tint"
          aria-labelledby="demo-title"
        >
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">LAB</span>
              <span className="sec-name">QA Demonstration</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">SIMULATED DATA</span>
            </div>
            <h2 id="demo-title" className="display demo-head reveal">
              Every system has a story. <em>Testing reveals what works.</em>
            </h2>
            <TestingDemo />
          </div>
        </section>

        {/* ------------------------------------------------------ Projects */}
        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">03</span>
              <span className="sec-name">Projects</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">07 ENTRIES</span>
            </div>

            <h2 id="projects-title" className="display reveal">
              Selected <em>work.</em>
            </h2>
            <p className="section-intro reveal">
              Projects from my public GitHub repositories and my earlier
              portfolio. Status notes state only what is verified.
            </p>

            <div className="project-list">
              {PROJECTS.map((project) => (
                <article className="project-row reveal" key={project.num}>
                  <span className="project-num">{project.num}</span>
                  <div className="project-main">
                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-stack">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <p className="project-status">
                      <b>Status / </b>
                      {project.status}
                    </p>
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          className="text-link"
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label}
                        </a>
                      ))}
                      <button
                        type="button"
                        className="text-link"
                        onClick={(event) =>
                          openProject(project, event.currentTarget)
                        }
                      >
                        Details <span aria-hidden="true">+</span>
                      </button>
                    </div>
                  </div>
                  <figure className="project-figure">
                    <ProjectFigure kind={project.figure} />
                    <figcaption>
                      <span>FIG. {project.num}</span>
                      <span>{FIGURE_CAPTIONS[project.figure]}</span>
                    </figcaption>
                  </figure>
                </article>
              ))}
            </div>

            <div className="practice reveal">
              <div className="sub-head">
                <h3 className="sub-title">Practice notes</h3>
                <span className="sub-note">
                  From earlier work / no public repository
                </span>
              </div>
              <div className="practice-list">
                {PRACTICE_NOTES.map((note) => (
                  <article className="practice-row" key={note.code}>
                    <span className="practice-num">{note.code}</span>
                    <div>
                      <h3>{note.name}</h3>
                      <p>{note.description}</p>
                      <span className="practice-tools">
                        {note.tools.join(" · ")}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="text-link"
                      onClick={(event) =>
                        openPractice(note, event.currentTarget)
                      }
                    >
                      Details <span aria-hidden="true">+</span>
                    </button>
                  </article>
                ))}
              </div>
            </div>

            <div className="feed reveal">
              <div className="sub-head">
                <h3 className="sub-title">Live from GitHub</h3>
                <a
                  className="text-link"
                  href={GITHUB_PROFILE_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open profile ↗
                </a>
              </div>

              {repoLoading && (
                <div className="feed-state" role="status">
                  Scanning public repositories…
                </div>
              )}
              {repoError && (
                <div className="feed-state" role="status">
                  GitHub data is temporarily unavailable.{" "}
                  <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
                    View the profile directly ↗
                  </a>
                </div>
              )}
              {!repoLoading && !repoError && repos.length === 0 && (
                <div className="feed-state" role="status">
                  No public repositories found yet.{" "}
                  <a href={GITHUB_PROFILE_URL} target="_blank" rel="noreferrer">
                    Open GitHub ↗
                  </a>
                </div>
              )}
              {!repoLoading && !repoError && repos.length > 0 && (
                <div className="feed-list">
                  {repos.map((repo) => (
                    <a
                      className="feed-row"
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="feed-name">
                        {repo.name.replace(/[-_]/g, " ")}
                      </span>
                      <span className="feed-desc">
                        {repo.description || "Public repository from Syahid-Oz."}
                      </span>
                      <span className="feed-meta">
                        <span>{repo.language || "Repository"}</span>
                        <span>★ {repo.stargazers_count}</span>
                        <span>
                          Updated{" "}
                          {new Date(repo.updated_at).toLocaleDateString("en-MY", {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- Experience */}
        <section
          id="experience"
          className="section section--tint"
          aria-labelledby="experience-title"
        >
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">04</span>
              <span className="sec-name">Experience</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">05 ROLES / 2018 — 2025</span>
            </div>

            <h2 id="experience-title" className="display reveal">
              A record of <em>work.</em>
            </h2>
            <p className="section-intro reveal">
              Roles across software testing, IT support, POS systems and CRM
              automation. Figures come from my existing portfolio and résumé.
            </p>

            <div className="timeline">
              {EXPERIENCES.map((job) => (
                <article className="exp-row reveal" key={`${job.role}-${job.period}`}>
                  <p className="exp-period">{job.period}</p>
                  <div className="exp-body">
                    <h3>{job.role}</h3>
                    <p className="exp-company">{job.company}</p>
                    <ul className="exp-list">
                      {job.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- Credentials */}
        <section
          id="credentials"
          className="section"
          aria-labelledby="credentials-title"
        >
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">RECORD</span>
              <span className="sec-name">Certifications &amp; Recognition</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">VERIFIED</span>
            </div>

            <h2 id="credentials-title" className="display reveal">
              Papers, proof and <em>recognition.</em>
            </h2>
            <p className="section-intro reveal">
              Certifications, education and recognition from my portfolio
              record.
            </p>

            <div className="cred-list reveal">
              {CREDENTIALS.map((item) => (
                <div className="cred-row" key={item.name}>
                  <span className="cred-year">{item.year}</span>
                  <span className="cred-name">{item.name}</span>
                  <span className="cred-detail">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --------------------------------------------------- Measurements */}
        <section
          id="measurements"
          className="section section--tint"
          aria-labelledby="measurements-title"
        >
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">RECORD</span>
              <span className="sec-name">Measurements &amp; Details</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">SUMMARY</span>
            </div>

            <h2 id="measurements-title" className="display reveal">
              The short <em>specification.</em>
            </h2>

            <div className="measure-list reveal">
              {MEASUREMENTS.map(([key, value]) => (
                <div className="measure-row" key={key}>
                  <span className="measure-k">{key}</span>
                  <span className="measure-v">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- Contact */}
        <section id="contact" className="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div className="sec-head">
              <span className="sec-num">05</span>
              <span className="sec-name">Contact</span>
              <span className="sec-rule" aria-hidden="true" />
              <span className="sec-meta">OPEN TO OPPORTUNITIES</span>
            </div>

            <h2 id="contact-title" className="display reveal">
              Good software starts with <em>better questions.</em>
            </h2>
            <p className="contact-copy reveal">
              Interested in software quality, technical problem-solving or
              building something useful? Let’s connect.
            </p>
            <div className="contact-actions reveal">
              <a className="btn btn--solid" href={`mailto:${EMAIL}`}>
                Contact me <span aria-hidden="true">↗</span>
              </a>
              <a
                className="btn"
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noreferrer"
              >
                View GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>

            <dl className="contact-grid reveal">
              {CONTACT_ITEMS.map((item) => (
                <div className="contact-item" key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>
                    {item.href ? (
                      <a
                        href={item.href}
                        {...(item.external
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                        {...(item.download ? { download: "" } : {})}
                      >
                        {item.text}
                      </a>
                    ) : (
                      item.text
                    )}
                  </dd>
                </div>
              ))}
            </dl>

          </div>

          <footer className="footer">
            <div className="wrap">
              <div className="footer-top">
                <span>© 2026 Syahid Hidayatullah Bin Rayalli</span>
                <span>Independent software engineer / QA tester</span>
                <button
                  type="button"
                  className="to-top"
                  onClick={() => scrollTo("home")}
                >
                  Back to top ↑
                </button>
              </div>
            </div>

            <div
              className="wordmark wordmark--footer reveal"
              aria-label="Syahid"
              role="img"
            >
              {WORDMARK_LETTERS.map((letter) => (
                <span key={letter} className="hw-cell" aria-hidden="true">
                  <span className="hw-letter">{letter}</span>
                </span>
              ))}
            </div>
          </footer>
        </section>
      </main>

      {detail && (
        <DetailModal
          item={detail.item}
          returnFocusTo={detail.trigger}
          onClose={() => setDetail(null)}
        />
      )}
    </>
  );
}

/* ------------------------------------------------------------------
   Interactive QA demonstration
   ------------------------------------------------------------------ */
function TestingDemo() {
  const [variantId, setVariantId] = useState<DemoVariant["id"]>("functional");
  const [inView, setInView] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const variant =
    DEMO_VARIANTS.find((item) => item.id === variantId) ?? DEMO_VARIANTS[0];

  useEffect(() => {
    const node = panelRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const svg = svgRef.current;
    if (!svg) return;
    const paths = Array.from(
      svg.querySelectorAll<SVGPathElement>("[data-draw]"),
    );
    const activePaths = paths.filter((path) =>
      path.classList.contains("is-active"),
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Keep every path hidden at its full offset first, including inactive variants.
    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.transition = "none";
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
    });
    activePaths.forEach((path) => {
      path.style.strokeDashoffset = reduce ? "0" : path.style.strokeDashoffset;
    });

    svg.classList.add("is-ready");
    if (reduce) return;

    // Force the browser to read the initial offset, then draw the active paths.
    void svg.getBoundingClientRect();
    activePaths.forEach((path) => {
      path.style.transition =
        "stroke-dashoffset 2s cubic-bezier(0.5, 0.05, 0.2, 1)";
      path.style.strokeDashoffset = "0";
    });
  }, [inView, variantId]);

  return (
    <div ref={panelRef}>
      <div className="demo-select" role="group" aria-label="Test type">
        {DEMO_VARIANTS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="demo-btn"
            aria-pressed={variantId === item.id}
            onClick={() => setVariantId(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="demo-panel reveal">
        <div className="demo-canvas">
          <svg
            ref={svgRef}
            className="demo-svg"
            viewBox="0 0 1000 292"
            role="img"
            aria-label={`Testing workflow from requirement and test case to execution, result and verification. Current view: ${variant.label}. ${variant.description}`}
          >
            <defs>
              <marker
                id="demo-arrow"
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path
                  d="M 1 1 L 8.5 5 L 1 9"
                  fill="none"
                  stroke="#2C4A8F"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </marker>
            </defs>

            {DEMO_SPINE.map((d) => (
              <path
                key={d}
                className="spine is-active"
                data-draw
                d={d}
                markerEnd="url(#demo-arrow)"
              />
            ))}

            {DEMO_VARIANTS.map((item) => (
              <path
                key={item.id}
                className={`variant-path ${
                  item.id === variantId ? "is-active" : ""
                }`}
                data-draw
                d={item.path}
                markerEnd="url(#demo-arrow)"
              />
            ))}

            {DEMO_STAGES.map((stage, index) => (
              <g key={stage.num}>
                <circle
                  className={`node-circle ${
                    variant.keys.includes(index) ? "node-circle--key" : ""
                  }`}
                  cx={stage.x}
                  cy={140}
                  r={34}
                />
                <text
                  className="node-num"
                  x={stage.x}
                  y={145}
                  textAnchor="middle"
                >
                  {stage.num}
                </text>
                <line
                  className="node-tick"
                  x1={stage.x}
                  y1={182}
                  x2={stage.x}
                  y2={194}
                />
                <text
                  className="node-label"
                  x={stage.x}
                  y={214}
                  textAnchor="middle"
                >
                  {stage.label}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="demo-grid">
          <div className="demo-copy" aria-live="polite">
            <p className="demo-lead">{variant.lead}</p>
            <p>{variant.description}</p>
            <span className="demo-path">{variant.pathNote}</span>
          </div>

          <div className="demo-result">
            <div className="result-box" aria-live="polite">
              <p className="result-label">Simulated result / demonstration only</p>
              <p className="result-value">{variant.result}</p>
            </div>
            <ul className="fact-list">
              {variant.facts.map(([key, value]) => (
                <li key={key}>
                  <span className="k">{key}</span>
                  <span className="v">{value}</span>
                </li>
              ))}
            </ul>
            <p className="demo-note">
              All figures on this panel are simulated examples for
              demonstration. They do not come from real company data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   Minimal project preview figures
   ------------------------------------------------------------------ */
function ProjectFigure({ kind }: { kind: FigureKind }) {
  return (
    <svg
      viewBox="0 0 200 110"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        d="M 7 7 h 8 M 7 7 v 8 M 193 103 h -8 M 193 103 v -8"
        opacity="0.5"
      />
      {kind === "pos" && (
        <>
          <rect x="32" y="16" width="104" height="62" />
          <path d="M 72 78 v 8 M 96 78 v 8 M 62 86 h 44" />
          <path d="M 42 28 h 34 M 42 38 h 24" />
          <path d="M 42 52 h 18 M 66 52 h 18 M 90 52 h 18 M 42 64 h 18 M 66 64 h 18" />
          <rect x="150" y="40" width="24" height="40" />
          <path d="M 156 50 h 12 M 156 58 h 12 M 156 66 h 8 M 136 60 h 14" />
        </>
      )}
      {kind === "ledger" && (
        <>
          <rect x="28" y="14" width="144" height="82" />
          <path d="M 28 34 H 172 M 28 54 H 172 M 28 74 H 172" />
          <path d="M 74 14 V 96 M 132 14 V 96" />
          <path d="M 36 26 h 26 M 84 26 h 34 M 142 26 h 20" opacity="0.7" />
          <path d="M 36 46 h 26 M 84 46 h 34 M 142 46 h 20" opacity="0.7" />
          <path d="M 36 66 h 26 M 84 66 h 34 M 142 66 h 20" opacity="0.7" />
          <path d="M 36 86 h 26 M 84 86 h 34 M 142 86 h 20" opacity="0.7" />
        </>
      )}
      {kind === "bot" && (
        <>
          <rect x="22" y="18" width="96" height="32" />
          <path d="M 38 50 l -4 9 v -9" />
          <path d="M 32 29 h 52 M 32 39 h 34" />
          <rect x="82" y="62" width="96" height="32" />
          <path d="M 162 94 l 4 9 v -9" />
          <path d="M 92 73 h 52 M 92 83 h 30" />
          <circle cx="138" cy="56" r="4" />
          <path d="M 126 64 l 6 6 M 138 68 v 6" opacity="0.6" />
        </>
      )}
      {kind === "qa" && (
        <>
          <rect x="52" y="10" width="88" height="90" />
          <path d="M 64 30 l 5 5 l 9 -10 M 86 30 h 38" />
          <path d="M 64 50 l 5 5 l 9 -10 M 86 50 h 30" />
          <path d="M 64 70 l 5 5 l 9 -10 M 86 70 h 36" />
          <path d="M 64 86 h 40" opacity="0.5" />
          <circle cx="156" cy="80" r="11" />
          <path d="M 164 88 l 10 10" />
        </>
      )}
      {kind === "room" && (
        <>
          <circle cx="52" cy="55" r="26" />
          <circle cx="52" cy="55" r="5" />
          <path d="M 34 55 a 18 18 0 0 1 36 0" opacity="0.6" />
          <path d="M 96 40 v 30 M 106 32 v 46 M 116 46 v 18 M 126 26 v 58 M 136 40 v 30 M 146 34 v 42 M 156 48 v 14 M 166 38 v 34" />
        </>
      )}
      {kind === "threads" && (
        <>
          <circle cx="48" cy="30" r="13" />
          <circle cx="100" cy="56" r="13" />
          <circle cx="152" cy="82" r="13" />
          <path d="M 58 40 L 90 50 M 110 65 L 143 75" opacity="0.7" />
          <path d="M 41 30 h 14 M 93 56 h 14 M 145 82 h 14" />
          <path d="M 86 22 h 28 M 140 44 h 26 M 60 92 h 30" opacity="0.5" />
        </>
      )}
      {kind === "voice" && (
        <>
          <rect x="90" y="12" width="20" height="44" />
          <path d="M 78 44 a 22 22 0 0 0 44 0" />
          <path d="M 100 66 v 20 M 86 86 h 28" />
          <path d="M 64 34 a 36 36 0 0 1 8 -16 M 52 40 a 48 48 0 0 1 10 -22" opacity="0.6" />
          <path d="M 136 34 a 36 36 0 0 0 -8 -16 M 148 40 a 48 48 0 0 0 -10 -22" opacity="0.6" />
        </>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------
   Detail modal
   ------------------------------------------------------------------ */
function DetailModal({
  item,
  returnFocusTo,
  onClose,
}: {
  item: DetailItem;
  returnFocusTo: HTMLElement | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      (returnFocusTo ?? previousFocus)?.focus?.();
    };
  }, [returnFocusTo]);

  return (
    <div
      className="modal-backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close details"
          autoFocus
        >
          ×
        </button>
        <p className="modal-code">{item.code} / Details</p>
        <h2 id="detail-title">{item.name}</h2>
        <p className="modal-summary">{item.summary}</p>
        <dl className="modal-data">
          <div>
            <dt>Stack / tools</dt>
            <dd>{item.stack}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{item.status}</dd>
          </div>
          <div>
            <dt>Details</dt>
            <dd>{item.details}</dd>
          </div>
        </dl>
        {item.links.length > 0 && (
          <div className="modal-links">
            {item.links.map((link) => (
              <a
                key={link.href}
                className="text-link"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
        <p className="modal-note">
          This record contains no private company data. Unverified details are
          marked as not public.
        </p>
      </div>
    </div>
  );
}
