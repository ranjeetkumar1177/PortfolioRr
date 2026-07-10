import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUp,
  Bug,
  Cloud,
  Code2,
  Download,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Phone,
  Radar,
  Shield,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import "./index.css";

const skillGroups = [
  { title: "Programming Languages", items: ["Java", "Python", "JavaScript", "C", "SQL", "HTML", "CSS"] },
  { title: "Frameworks & Libraries", items: ["React.js", "Node.js", "Express.js"] },
  { title: "Database", items: ["MongoDB", "MySQL"] },
  {
    title: "Cybersecurity",
    items: [
      "Ethical Hacking",
      "SQL Injection",
      "Cross-Site Scripting (XSS)",
      "Web Application Security",
      "Linux",
      "Kali Linux",
      "OWASP Top 10",
      "Identity & Access Management (IAM)",
      "Network Security",
      "Burp Suite",
      "Wireshark",
      "Nmap",
      "Capture The Flag (CTF)",
      "TryHackMe Labs",
    ],
  },
  { title: "Cloud", items: ["AWS Basics", "IAM", "EC2", "S3", "Cloud Computing"] },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Eclipse IDE", "IntelliJ IDEA", "Postman", "Docker", "Kali Linux", "Linux Terminal"],
  },
];

const projects = [
  {
    title: "SkillVigo",
    type: "web",
    description: "A full-stack skill development platform that allows users to explore and manage learning content.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
    features: ["User Authentication", "Responsive Design", "Dashboard", "Course Management", "Database Integration"],
  },
  {
    title: "Tech Savy",
    type: "web",
    description:
      "A modern web application designed to provide users with technology-related resources, tools, and information through an intuitive and responsive interface.",
    tech: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB"],
    features: ["Responsive UI", "Interactive Design", "Modern User Experience", "Dynamic Content Management"],
  },
  {
    title: "Dockerized SQL Training",
    type: "security",
    description: "Developed a Docker-based environment for practicing SQL Injection techniques in a safe and isolated setup.",
    tech: ["Docker", "SQL", "Linux"],
    features: ["SQL Injection Practice", "Docker Environment", "Security Testing", "Learning Platform"],
  },
  {
    title: "Cybersecurity Lab",
    type: "security",
    description:
      "A collection of penetration testing exercises, vulnerability assessments, and Capture The Flag write-ups demonstrating hands-on cybersecurity skills.",
    tech: ["Kali Linux", "Burp Suite", "Wireshark", "Nmap"],
    features: ["Penetration Testing", "Vulnerability Assessment", "CTF Write-ups", "Security Notes"],
  },
];

const certifications = [
  "Tata Cybersecurity Analyst Virtual Experience (Forage)",
  "Cisco Introduction to Cybersecurity",
  "Cisco Networking Basics",
  "Cisco Cyber Threat Management",
  "Cisco Junior Cybersecurity Analyst",
  "Cisco Endpoint Security",
  "Cisco Ethical Hacker",
  "TryHackMe Learning Paths",
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

function App() {
  return (
    <div>
      <canvas id="particle-canvas" aria-hidden="true" />
      <canvas id="matrix-canvas" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <Dashboard />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <GitHubSection />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <ScrollTop />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home">
        <span>RK</span>
        <strong>Ranjeet Kumar</strong>
      </a>
      <nav>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation">
          <span />
          <span />
          <span />
        </button>
        <ul className="nav-links">
          {["About", "Skills", "Experience", "Projects", "Certifications", "Contact"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`}>{item}</a>
            </li>
          ))}
        </ul>
      </nav>
      <button className="icon-btn" id="theme-toggle" type="button" aria-label="Toggle theme">
        ◐
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero section">
      <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.1 }} className="hero-panel tilt-card">
        <div className="floating-icons" aria-hidden="true">
          <Shield />
          <Lock />
          <Cloud />
          <Code2 />
        </div>
        <div className="profile-frame">
          <img src="/assets/profile-cyber.png" alt="Professional cyber-themed portrait of Ranjeet Kumar" />
        </div>
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" animate="show" className="hero-content">
        <p className="eyebrow">Cybersecurity + Web Development</p>
        <h1>Ranjeet Kumar</h1>
        <p className="hero-description">
          Passionate Computer Science Engineering student with a strong interest in Cybersecurity, Ethical Hacking, Web
          Security, Cloud Computing, and Web Development. I enjoy building secure web applications, solving Capture The
          Flag challenges, and continuously learning modern technologies to solve real-world problems.
        </p>
        <div className="hero-highlights">
          <article>
            <strong>CTF</strong>
            <span>Hands-on practice</span>
          </article>
          <article>
            <strong>Security</strong>
            <span>Secure web apps</span>
          </article>
          <article>
            <strong>Cloud</strong>
            <span>AWS fundamentals</span>
          </article>
        </div>
        <div className="hero-actions">
          <a className="btn btn-primary" href="/assets/Ranjeet-Kumar-Resume.txt" download>
            <Download size={18} /> Download Resume
          </a>
          <a className="btn btn-secondary" href="#projects">
            <Terminal size={18} /> View Projects
          </a>
          <a className="btn btn-ghost" href="#contact">
            <Mail size={18} /> Contact Me
          </a>
        </div>
        <div className="social-row">
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github />
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin />
          </a>
          <a href="mailto:your.email@example.com" aria-label="Email">
            <Mail />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

function Dashboard() {
  const items = [
    [ShieldCheck, "Security Score", "96%"],
    [Activity, "Firewall Status", "Active"],
    [Radar, "Threat Detection", "Live"],
    [Bug, "Vulnerability Scanner", "Ready"],
  ];
  return (
    <section className="metrics section">
      {items.map(([Icon, label, value]) => (
        <motion.article className="metric-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} key={label}>
          <Icon />
          <p>{label}</p>
          <strong>{value}</strong>
        </motion.article>
      ))}
    </section>
  );
}

function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Secure by mindset. Curious by nature. Practical by execution." split>
      <div className="glass-panel">
        <p>
          I am a Computer Science Engineering student at GLA University, Mathura, graduating in 2027. I am passionate
          about cybersecurity, ethical hacking, secure software development, cloud computing, and modern web technologies.
        </p>
        <p>
          I enjoy learning new security concepts, solving CTF challenges, and developing secure, scalable applications.
        </p>
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <Heading eyebrow="Skills Matrix" title="Technical capabilities across development, security, cloud, and tools." />
      <div className="skills-grid">
        {skillGroups.map((group) => (
          <motion.article className="skill-card tilt-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} key={group.title}>
            <h3>{group.title}</h3>
            <ul>{group.items.map((item, index) => <li style={{ "--level": `${92 - index * 4}%` }} key={item}><span>{item}</span></li>)}</ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Tata Cybersecurity Analyst Virtual Experience" split>
      <div className="timeline glass-panel">
        <article><span>IAM</span><p>Worked on Identity and Access Management.</p></article>
        <article><span>Risk</span><p>Applied cybersecurity consulting principles and performed risk assessment.</p></article>
        <article><span>Docs</span><p>Prepared security documentation and followed cybersecurity best practices.</p></article>
      </div>
    </Section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <Heading eyebrow="Projects" title="Secure builds and practical learning labs." />
      <div className="project-grid">
        {projects.map((project) => (
          <motion.article className="project-card tilt-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} key={project.title}>
            <div className="project-meta"><span>{project.type}</span><span>{project.tech[0]}</span></div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
            <div className="feature-list">{project.features.map((item) => <span key={item}>{item}</span>)}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section id="certifications" className="section">
      <Heading eyebrow="Certifications" title="Learning paths and industry simulations." />
      <div className="cert-grid">
        {certifications.map((cert, index) => (
          <motion.article className="cert-card tilt-card" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} key={cert}>
            <span>0{index + 1}</span>
            <h3>{cert}</h3>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function GitHubSection() {
  return (
    <section id="github" className="section">
      <Heading eyebrow="GitHub Intelligence" title="Repository activity and coding profile." />
      <div className="github-grid">
        <article className="github-card contribution-card"><h3>Contribution Graph</h3><div className="contribution-grid" id="contribution-grid" /></article>
        <article className="github-card"><h3>GitHub Streak</h3><strong>28</strong><p>day learning and build streak</p></article>
        <article className="github-card"><h3>Most Used Languages</h3><div className="language-bars"><span style={{ "--value": "82%" }}>JavaScript</span><span style={{ "--value": "74%" }}>HTML/CSS</span><span style={{ "--value": "68%" }}>Python</span><span style={{ "--value": "58%" }}>Java</span></div></article>
        <article className="github-card"><h3>Repository Statistics</h3><ul className="mini-list"><li><span>Repositories</span><strong>12</strong></li><li><span>Security Labs</span><strong>4</strong></li><li><span>Web Apps</span><strong>6</strong></li></ul></article>
      </div>
    </section>
  );
}

function Education() {
  return (
    <Section eyebrow="Education" title="Bachelor of Technology in Computer Science Engineering" split>
      <div className="glass-panel education-card"><h3>GLA University, Mathura</h3><p>Expected Graduation: 2027</p></div>
    </Section>
  );
}

function Achievements() {
  const items = [
    "Solved multiple Capture The Flag challenges",
    "Hands-on experience with Linux and Kali Linux",
    "Built secure web applications",
    "Completed cybersecurity simulations and virtual experiences",
    "Continuously learning ethical hacking and penetration testing",
  ];
  return (
    <section className="section">
      <Heading eyebrow="Achievements" title="Evidence of consistent hands-on learning." />
      <div className="achievement-grid">{items.map((item) => <article key={item}>{item}</article>)}</div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <p className="eyebrow">Contact</p>
        <h2>Let us connect and build something secure.</h2>
        <p>Open to internships, cybersecurity learning opportunities, web development projects, and technical collaboration.</p>
        <div className="contact-details">
          <a href="mailto:ranjeetkr11055@gmail.com"><Mail /> ranjeetkr11055@gmail.com</a>
          <a href="tel:6206857460"><Phone /> 6206857460</a>
          <a href="https://github.com" target="_blank" rel="noreferrer"><Github /> GitHub</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
          <span><MapPin /> Mathura, India</span>
        </div>
      </div>
    </section>
  );
}

function Section({ id, eyebrow, title, children, split }) {
  return <section id={id} className={`section ${split ? "split" : ""}`}><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{children}</section>;
}

function Heading({ eyebrow, title }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>;
}

function ScrollTop() {
  return <button className="scroll-top" id="scroll-top" type="button" aria-label="Scroll to top"><ArrowUp /></button>;
}

function Footer() {
  return <footer className="site-footer"><p>Designed & Developed by Ranjeet Kumar</p><blockquote>"Securing the Digital World, One Line of Code at a Time."</blockquote><small>{new Date().getFullYear()} | Visitor Counter: <span id="visitor-count">001337</span></small></footer>;
}

createRoot(document.getElementById("root")).render(<App />);
