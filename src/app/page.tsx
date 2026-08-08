"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const githubPagesBasePath = "/syahid-qa-portfolio";
const resumeUrl = `${githubPagesBasePath}/syahid-hidayatullah-resume.pdf`;
const profileImageUrl = `${githubPagesBasePath}/syahid-profile.jpeg`;
const githubProfileUrl = "https://github.com/Syahid-Oz";

type GithubProject = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  archived: boolean;
};

const skills = [
  { category: "QA & SOFTWARE TESTING", items: ["Manual Functional Testing", "Test Case Design & Execution", "Regression Testing", "Defect / Bug Tracking", "QA Documentation", "Selenium Basic Automation"] },
  { category: "IT & NETWORKING", items: ["IT Helpdesk & Support", "Network Configuration", "Network Troubleshooting", "Hardware Maintenance", "Software Maintenance", "POS Systems", "AutoCount"] },
  { category: "CRM & AUTOMATION", items: ["GoHighLevel", "Sales Funnels", "Landing Pages", "Email/SMS Automation", "DNS", "SMTP", "SPF", "DKIM", "Client Onboarding"] },
  { category: "TOOLS", items: ["Microsoft Office", "SQL Server", "Visual Studio", "Selenium"] },
];

const experiences = [
  { role: "IT Support Executive", company: "Nasihat Niaga Sdn. Bhd.", date: "Jun 2025 - Dec 2025", highlights: ["Deployed and configured GoHighLevel CRM systems", "Built sales funnels, landing pages, forms and calendars", "Designed automated email and SMS campaigns", "Configured DNS, SMTP, SPF and DKIM", "Assisted with client onboarding and technical walkthroughs"] },
  { role: "Point of Sale (POS) Technician", company: "BT Dot Com Technology", date: "Oct 2024 - Jun 2025", highlights: ["Troubleshooting AutoCount POS systems", "Hardware and software troubleshooting", "Supporting terminals, printers and scanners", "Onsite and remote technical support", "Client technical training"] },
  { role: "Software Testing Intern", company: "Authentic Ventures", date: "Jul 2023 - Nov 2023", featured: true, highlights: ["Reduced post-deployment bugs by 15%", "Created and executed test cases", "Tested OfficeCentral and Zakat Pulau Pinang platforms", "Performed defect reporting and prioritization", "Created initial Selenium automation scripts"] },
  { role: "Technical Specialist Intern", company: "Apex Store", date: "Jan 2020 - Mar 2020", highlights: ["Designed a client feedback tracking system", "Improved client support response efficiency", "Produced marketing content for product campaigns"] },
  { role: "Technical Support", company: "OK Computer Solution", date: "Dec 2018 - Mar 2019", highlights: ["Reduced recurring technical issues by 30%", "Root-cause tracking", "Hardware/software troubleshooting", "Maintained average resolution time under 40 minutes"] },
];

const projects = [
  { name: "Software Testing Portfolio", code: "PROJECT / 001", description: "A structured showcase of manual testing artifacts and quality workflows.", tools: "Test cases · Regression · Bug tracking", skills: "Analysis, documentation, defect prioritization" },
  { name: "Selenium Automation", code: "PROJECT / 002", description: "Basic browser automation scripts for repetitive test scenarios.", tools: "Selenium · Visual Studio", skills: "Automation exposure, repeatability" },
  { name: "GoHighLevel CRM Implementation", code: "PROJECT / 003", description: "CRM configuration and marketing automation systems for client workflows.", tools: "GoHighLevel · DNS · SMTP", skills: "Configuration, onboarding, troubleshooting" },
  { name: "AutoCount POS Technical Support", code: "PROJECT / 004", description: "Hands-on support across POS software, terminals and peripherals.", tools: "AutoCount · Printers · Scanners", skills: "Root-cause analysis, technical support" },
];

const skillDescriptions: Record<string, string> = {
  "Manual Functional Testing": "Validating software behavior against expected requirements and user flows.",
  "Test Case Design & Execution": "Turning requirements into repeatable, traceable checks.",
  "Regression Testing": "Rechecking existing behavior after a change or fix.",
  "Defect / Bug Tracking": "Documenting clear, reproducible issues for resolution.",
  "Selenium Basic Automation": "Initial browser automation scripts for repetitive scenarios.",
  AutoCount: "Troubleshooting POS workflows, terminals and connected peripherals.",
  GoHighLevel: "CRM configuration across funnels, forms, calendars and campaigns.",
  SQL: "Working with structured data in a testing and support context.",
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [openExperience, setOpenExperience] = useState(2);
  const [qaTab, setQaTab] = useState("Functional Testing");
  const [seleniumRan, setSeleniumRan] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [githubProjects, setGithubProjects] = useState<GithubProject[]>([]);
  const [githubLoading, setGithubLoading] = useState(true);
  const [githubError, setGithubError] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: "-30% 0px -60%" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/Syahid-Oz/repos?sort=updated&direction=desc&per_page=6", { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } })
      .then((response) => { if (!response.ok) throw new Error("GitHub request failed"); return response.json() as Promise<GithubProject[]>; })
      .then((repositories) => setGithubProjects(repositories.filter((repository) => !repository.archived)))
      .catch((error: Error) => { if (error.name !== "AbortError") setGithubError(true); })
      .finally(() => setGithubLoading(false));
    return () => controller.abort();
  }, []);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return (
    <main>
      <nav className="nav-shell" aria-label="Primary navigation">
        <button className="brand" onClick={() => scrollTo("home")} aria-label="Back to top"><span className="brand-mark">SH</span><span>SYAHID <i>QA</i></span></button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">☰</button>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>{["home", "about", "skills", "experience", "build-project", "projects", "contact"].map((item) => <button className={active === item ? "active" : ""} key={item} onClick={() => scrollTo(item)}>{item === "home" ? "// HOME" : item === "build-project" ? "BUILD PROJECT" : item.toUpperCase()}</button>)}</div>
        <a className="nav-status" href={resumeUrl} download><span className="status-dot" /> Resume PDF</a>
      </nav>

      <section id="home" className="hero section-pad">
        <div className="hero-grid" />
        <div className="hero-copy reveal"><p className="eyebrow"><span className="status-dot" /> OPEN TO WORK <span className="eyebrow-line" /> MERSING, JOHOR, MALAYSIA</p><p className="kicker">QA / SOFTWARE TESTING OPERATIVE</p><h1>Syahid Hidayatullah<br /><span>Bin Rayalli</span></h1><p className="hero-role">QA Manual Tester <b>|</b> Software Tester <b>|</b> IT Specialist</p><p className="hero-desc">QA Manual Tester and IT Specialist with 2+ years of experience in software testing, IT support, and CRM/marketing automation. Experienced in manual functional testing, test case design, regression testing, defect tracking, Selenium automation exposure, and technical troubleshooting.</p><div className="hero-actions"><button className="button primary" onClick={() => scrollTo("experience")}>View My Experience <span>↗</span></button><a className="button secondary" href={resumeUrl} download>Download Resume <span>↓</span></a><button className="button text-button" onClick={() => scrollTo("contact")}>Contact Me <span>→</span></button></div></div>
        <ProfileCard />
        <div className="hero-foot"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>01 / 07</span></div>
      </section>

      <section id="about" className="section-pad split-section"><SectionLabel index="01" title="PLAYER PROFILE" /><div className="about-copy"><p className="lead">A tester who thinks beyond the checkbox.</p><p>Syahid is a QA Manual Tester and IT Specialist with experience across software testing, IT support, CRM implementation, technical troubleshooting and POS systems.</p><p>He brings a practical eye to identifying defects, documenting issues, troubleshooting technical problems, and working directly with clients and users. His foundation includes manual testing, QA documentation, and basic Selenium automation.</p><div className="stat-row"><div><strong>2+</strong><span>YEARS EXPERIENCE</span></div><div><strong>15%</strong><span>FEWER POST-DEPLOYMENT BUGS</span></div><div><strong>CTFL</strong><span>ISTQB CERTIFIED</span></div></div></div></section>

      <section id="skills" className="section-pad dark-section"><SectionLabel index="02" title="SKILL TREE" /><div className="skills-grid">{skills.map((group) => <div className="skill-group" key={group.category}><div className="group-heading"><span className="node-icon">+</span><h3>{group.category}</h3><span>{String(group.items.length).padStart(2, "0")}</span></div><div className="skill-list">{group.items.map((skill, index) => <button className="skill-card" key={skill} title={skillDescriptions[skill] ?? `Working knowledge of ${skill}.`}><span className="skill-index">0{index + 1}</span><span>{skill}</span><span className="skill-arrow">↗</span></button>)}</div></div>)}</div></section>

      <section id="experience" className="section-pad"><SectionLabel index="03" title="MISSION LOG" /><div className="timeline">{experiences.map((item, index) => <article className={`timeline-item ${item.featured ? "featured" : ""}`} key={item.role}><div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div><button className="timeline-head" onClick={() => setOpenExperience(openExperience === index ? -1 : index)} aria-expanded={openExperience === index}><div><p className="timeline-date">{item.date}</p><h3>{item.role}</h3><p className="company">{item.company}</p></div><span className="expand-icon">{openExperience === index ? "−" : "+"}</span></button>{openExperience === index && <div className="timeline-body"><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></div>}</article>)}</div></section>

      <section id="lab" className="section-pad dark-section lab-section"><SectionLabel index="" title="QA TEST LAB" /><p className="section-intro">Portfolio demonstrations of the testing mindset, clearly labeled as sample work and not real company data.</p><div className="qa-tabs">{["Functional Testing", "Regression Testing", "Bug Reporting", "Test Case Management", "Selenium"].map((tab) => <button key={tab} className={qaTab === tab ? "selected" : ""} onClick={() => { setQaTab(tab); if (tab !== "Selenium") setSeleniumRan(false); }}>{tab}</button>)}</div><div className="qa-panel"><div className="qa-panel-top"><span className="terminal-dot" /><span className="terminal-dot" /><span className="terminal-dot" /><span className="demo-label">PORTFOLIO DEMONSTRATION / DEMO-001</span></div>{qaTab === "Functional Testing" && <div className="qa-flow"><DemoStep label="Test Scenario" text="User logs in with valid credentials" /><span>→</span><DemoStep label="Test Case" text="Enter email + password, submit" /><span>→</span><DemoStep label="Expected Result" text="Dashboard loads successfully" /><span>→</span><DemoStep label="Actual Result" text="Dashboard loads successfully" /><strong className="pass">PASS</strong></div>}{qaTab === "Regression Testing" && <div className="regression"><div><strong>REGRESSION SUITE</strong><span>Last run · portfolio demo</span></div><div className="progress"><span style={{ width: "86%" }} /></div><div className="regression-stats"><b>24 <small>EXECUTED</small></b><b className="pass-text">22 <small>PASS</small></b><b className="warn-text">02 <small>REVIEW</small></b></div></div>}{qaTab === "Bug Reporting" && <div className="bug-ticket"><div><span>BUG ID</span><b>BUG-001</b></div><div><span>SEVERITY</span><b className="high">HIGH</b></div><div><span>PRIORITY</span><b className="high">HIGH</b></div><div><span>STATUS</span><b className="open">OPEN</b></div><p><span>ENVIRONMENT</span> Windows / Web</p><p><span>DESCRIPTION</span> Example login validation issue</p></div>}{qaTab === "Test Case Management" && <div className="test-table"><div className="table-row table-header"><span>ID</span><span>SCENARIO</span><span>EXPECTED RESULT</span><span>STATUS</span></div>{[["TC-001", "Valid login", "Dashboard opens", "PASS"], ["TC-002", "Invalid password", "Error is shown", "PASS"], ["TC-003", "Empty fields", "Validation appears", "REVIEW"]].map((row) => <div className="table-row" key={row[0]}>{row.map((cell) => <span key={cell} className={cell === "PASS" ? "pass-text" : cell === "REVIEW" ? "warn-text" : ""}>{cell}</span>)}</div>)}</div>}{qaTab === "Selenium" && <div className="selenium-demo"><div className="selenium-heading"><div><p className="kicker">AUTOMATION MODULE</p><h3>Basic Selenium Automation</h3></div><span className={seleniumRan ? "run-status complete" : "run-status"}>{seleniumRan ? "● PASS" : "○ READY"}</span></div><p>Automated repetitive browser test scenarios with an emphasis on predictable, repeatable checks.</p><div className="code-line"><span>01</span><code>driver.get(<em>&quot;/login&quot;</em>);</code></div><div className="code-line"><span>02</span><code>assert dashboard.isDisplayed();</code></div><button className="run-demo" onClick={() => setSeleniumRan(true)}>{seleniumRan ? "Run Again" : "Run Automation Demo"} <span>▶</span></button>{seleniumRan && <div className="selenium-result"><strong>✓ EXECUTION PASSED</strong><span>2 steps completed · Login flow verified · 0 defects in demo run</span></div>}</div>}</div></section>

      <section id="build-project" className="section-pad build-project-section"><SectionLabel index="04" title="BUILD PROJECT" /><div className="build-project-intro"><div><p className="lead">What is shipping on GitHub?</p><p>Live public repositories from Syahid-Oz, sorted by the most recently updated. Update a repository on GitHub and this section will reflect the latest project activity automatically.</p></div><a className="button secondary" href={githubProfileUrl} target="_blank" rel="noreferrer">Open GitHub Profile <span>↗</span></a></div>{githubLoading && <div className="github-state"><span className="status-dot" /> Scanning public repositories...</div>}{githubError && <div className="github-state error">GitHub projects are temporarily unavailable. <a href={githubProfileUrl} target="_blank" rel="noreferrer">View profile directly ↗</a></div>}{!githubLoading && !githubError && githubProjects.length === 0 && <div className="github-state">No public repositories found yet. <a href={githubProfileUrl} target="_blank" rel="noreferrer">Open GitHub to see updates ↗</a></div>}{githubProjects.length > 0 && <div className="github-projects">{githubProjects.map((project, index) => <a className="github-project-card" href={project.html_url} target="_blank" rel="noreferrer" key={project.id}><div className="github-card-top"><span className="project-code">BUILD 0{index + 1}</span><span className="github-arrow">↗</span></div><h3>{project.name.replace(/[-_]/g, " ")}</h3><p>{project.description || "Public project repository from Syahid-Oz."}</p><div className="github-meta"><span>{project.language || "Repository"}</span><span>★ {project.stargazers_count}</span><span>Updated {new Date(project.updated_at).toLocaleDateString("en-MY", { month: "short", year: "numeric" })}</span></div></a>)}</div>}</section>

      <section id="projects" className="section-pad"><SectionLabel index="05" title="PROJECT LOADOUT" /><div className="projects-grid">{projects.map((project, index) => <article className="project-card" key={project.name}><span className="project-code">{project.code}</span><div className="project-number">0{index + 1}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-meta"><span>{project.tools}</span><span>{project.skills}</span></div><button className="detail-link" onClick={() => setSelectedProject(project)}>View Details <span>↗</span></button></article>)}</div></section>

      <section id="achievements" className="section-pad dark-section"><SectionLabel index="06" title="ACHIEVEMENTS" /><div className="achievement-layout"><div className="achievement-feature"><span className="badge-icon">★</span><p className="kicker">RECOGNITION UNLOCKED</p><h3>WorldSkills 2021</h3><p>Represented German-Malaysian Institute in the Software Technology Category.</p></div><div className="credentials"><Credential title="ISTQB CTFL" detail="Certified Tester Foundation Level" /><Credential title="CompTIA A+" detail="Certification" /><Credential title="CompTIA Network+" detail="Certification" /><Credential title="CNAA" detail="Certification" /><Credential title="Diploma in Software Engineering" detail="German-Malaysian Institute · 2023" /><Credential title="Malaysian Skills Certificate" detail="Juruteknik Sistem Komputer · GIATMARA Kluang · 2020" /></div></div></section>

      <section id="contact" className="section-pad contact-section"><SectionLabel index="07" title="CONTACT TERMINAL" /><div className="contact-grid"><div><p className="lead">Ready for the next test cycle?</p><p className="contact-copy">For QA testing, software testing and IT support opportunities, reach Syahid directly.</p><div className="contact-actions"><a className="button primary" href="mailto:syahidhidayatullah.rayalli@yahoo.com">Email Me <span>↗</span></a><a className="button secondary" href="https://wa.me/message/SYJ7LTUFPOAMJ1" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a><a className="button secondary" href="https://www.linkedin.com/in/syahid-hidayatullah-rayalli-b65879194/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a className="button secondary" href="https://github.com/Syahid-Oz" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a className="button text-button" href={resumeUrl} download>Download Resume <span>↓</span></a></div></div><div className="contact-details"><p><span>LOCATION</span> Mersing, Johor, Malaysia</p><p><span>PHONE</span> <a href="tel:+60114530310">+60 11-4530 3101</a></p><p><span>EMAIL</span> <a href="mailto:syahidhidayatullah.rayalli@yahoo.com">syahidhidayatullah.rayalli@yahoo.com</a></p><p><span>LINKEDIN</span> <a href="https://www.linkedin.com/in/syahid-hidayatullah-rayalli-b65879194/" target="_blank" rel="noreferrer">syahid-hidayatullah-rayalli</a></p><p><span>GITHUB</span> <a href="https://github.com/Syahid-Oz" target="_blank" rel="noreferrer">Syahid-Oz</a></p></div></div></section>

      <footer><span>© 2026 SYAHID HIDAYATULLAH BIN RAYALLI</span><span>QA MANUAL TESTER / SOFTWARE TESTER</span><button onClick={() => scrollTo("home")} aria-label="Back to top">↑ BACK TO TOP</button></footer>
      <button className="back-top" onClick={() => scrollTo("home")} aria-label="Back to top">↑</button>
      {selectedProject && <div className="modal-backdrop" onClick={() => setSelectedProject(null)}><div className="project-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">×</button><p className="kicker">{selectedProject.code} / DETAILS</p><h2>{selectedProject.name}</h2><p>{selectedProject.description}</p><div className="modal-data"><span><b>TOOLS</b>{selectedProject.tools}</span><span><b>SKILLS DEMONSTRATED</b>{selectedProject.skills}</span></div><p className="demo-note">This portfolio demonstration contains no private company data or invented external project links.</p></div></div>}
    </main>
  );
}

function SectionLabel({ index, title }: { index: string; title: string }) { return <div className="section-label"><span>{index}</span><h2>{title}</h2><i /></div>; }
function ProfileCard() { return <div className="profile-card reveal"><div className="card-top"><span>PROFILE / 001</span><span className="card-signal">● LIVE</span></div><div className="avatar"><Image src={profileImageUrl} alt="Portrait of Syahid Hidayatullah Bin Rayalli" fill sizes="84px" priority /></div><h2>Syahid Hidayatullah<br />Bin Rayalli</h2><p className="profile-role">QA MANUAL TESTER</p><div className="profile-fields"><p><span>STATUS</span><b><i className="status-dot" /> Open to Work</b></p><p><span>LOCATION</span><b>Malaysia</b></p><p><span>EXPERIENCE</span><b>2+ Years</b></p><p><span>CERTIFICATION</span><b>ISTQB CTFL</b></p></div><div className="card-foot"><span>QUALITY // SYSTEMS</span><span>↗</span></div></div>; }
function DemoStep({ label, text }: { label: string; text: string }) { return <div className="demo-step"><span>{label}</span><b>{text}</b></div>; }
function Credential({ title, detail }: { title: string; detail: string }) { return <div className="credential"><span>✓</span><div><h3>{title}</h3><p>{detail}</p></div></div>; }
