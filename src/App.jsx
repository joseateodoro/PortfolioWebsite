import "./App.css";

const projects = [
  {
    title: "Network Traffic Analysis",
    description:
      "Analyzed packet captures to identify protocols, suspicious traffic patterns, and indicators of compromise.",
    tools: "Wireshark, tcpdump, Linux",
  },
  {
    title: "Security Audit Lab",
    description:
      "Documented a mock security audit using structured controls, risk observations, and remediation notes.",
    tools: "NIST, documentation, spreadsheets",
  },
  {
    title: "SIEM Detection Lab",
    description:
      "Reviewed logs and alerts in a simulated SOC workflow and documented detection steps.",
    tools: "Splunk, Suricata, Chronicle",
  },
  {
    title: "Python Log Parser",
    description:
      "Built a Python script to parse logs and extract suspicious events for faster review.",
    tools: "Python, Regex, CSV",
  },
];

const skills = [
  "Linux",
  "Windows",
  "Python",
  "Bash",
  "Wireshark",
  "tcpdump",
  "Splunk",
  "Suricata",
  "SQL",
  "Incident Response",
  "Digital Forensics",
  "Network Security",
];

function Navbar() {
  return (
    <nav className="nav">
      <h1>Your Name</h1>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        {/* <a href="#skills">Skills</a> */}
        <a href="#certs">Certs</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="hero">
      <Navbar />
      <div className="hero-content">
        <p className="tag">Cyber Security Student • SOC / Analyst Track</p>
        <h2>Building hands-on cybersecurity skills through labs, investigations, and technical projects.</h2>
        <p>
          I document practical work in Linux, network defense, digital forensics,
          SIEM workflows, and scripting.
        </p>
        <div className="buttons">
          <a className="btn" href="#projects">View Projects</a>
          <a className="btn btn-outline" href="/resume.pdf" target="_blank" rel="noreferrer">
            Resume
          </a>
        </div>
      </div>
    </header>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <h3>About Me</h3>
      <p>
        I am a cybersecurity student focused on hands-on labs, technical documentation,
        and practical security problem solving. My interests include SOC work,
        Linux, network traffic analysis, incident response, and digital forensics.
      </p>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section">
      <h3>Featured Projects</h3>
      <div className="card-grid">
        {projects.map((project, index) => (
          <article className="card" key={index}>
            <h4>{project.title}</h4>
            <p>{project.description}</p>
            <p><strong>Tools:</strong> {project.tools}</p>
            <a href="#">Read More</a>
          </article>
        ))}
      </div>
    </section>
  );
}

// function Skills() {
//   return (
//     <section id="skills" className="section">
//       <h3>Tools & Skills</h3>
//       <ul className="skills">
//         {skills.map((skill, index) => (
//           >{skill}</li>
//         ))}
//       </ul>
//     </section>
//   );
// }

function Certifications() {
  return (
    <section id="certs" className="section">
      <h3>Certifications & Labs</h3>
      <div className="card-grid">
        <article className="card">
          <h4>Google Cybersecurity Certificate</h4>
          <p>Add your completed or in-progress certification here.</p>
        </article>
        <article className="card">
          <h4>CTFs & Writeups</h4>
          <p>Show completed labs, rooms, or challenge writeups with lessons learned.</p>
        </article>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section">
      <h3>Contact</h3>
      <p>Email: yourname@email.com</p>
      <p>GitHub: <a href="https://github.com/yourusername">yourusername</a></p>
      <p>LinkedIn: <a href="https://linkedin.com/in/yourprofile">yourprofile</a></p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 Your Name • Cybersecurity Portfolio</p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      {/* <Skills /> */}
      <Certifications />
      <Contact />
      <Footer />
    </>
  );
}
