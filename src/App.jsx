import {
  ArrowUpRight,
  Mail,
  Brain,
  Database,
  Code2,
  BarChart3,
  Github,
  Linkedin,
  ExternalLink,
} from "lucide-react";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/prajwal-g-n-2b85b8359/";

const GITHUB_URL = "https://github.com/PrajwalGN-35";

const EMAIL = "prajwalgnprajwal7@gmail.com";

const projects = [
  {
    number: "01",
    title: "Enterprise Data Reconciliation Engine",
    subtitle: "DATA ENGINEERING · DATA QUALITY",
    description:
      "An enterprise-focused data quality and cross-system reconciliation platform designed to identify inconsistencies, validate records, resolve matching ambiguities, and prioritize data discrepancies across systems.",
    tags: [
      "Python",
      "Pandas",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Pytest",
    ],
    status: "Active Development",
    github:
      "https://github.com/PrajwalGN-35/enterprise-data-reconciliation-engine",
  },
  {
    number: "02",
    title: "Nova Studio / Nova AI",
    subtitle: "ARTIFICIAL INTELLIGENCE · GENERATIVE AI",
    description:
      "An AI-powered business and startup strategy platform designed to help users evaluate ideas, develop strategies, and make informed business decisions through LLM-powered intelligence.",
    tags: [
      "Artificial Intelligence",
      "LLM Integration",
      "Next.js",
      "React",
      "TypeScript",
      "API Development",
    ],
    status: "In Development",
    github: "https://github.com/PrajwalGN-35/NOVASTUDIO",
  },
];

const skills = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    items: [
      "Artificial Intelligence",
      "Generative AI",
      "LLM Integration",
      "AI Agents",
      "Prompt Engineering",
      "Microsoft Foundry",
    ],
  },
  {
    icon: Database,
    title: "Data Science & Engineering",
    items: [
      "Python",
      "Pandas",
      "NumPy",
      "Data Analysis",
      "Data Visualization",
      "PostgreSQL",
      "MySQL",
    ],
  },
  {
    icon: Code2,
    title: "Programming & Development",
    items: [
      "Python",
      "C / C++",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "FastAPI",
      "REST APIs",
    ],
  },
  {
    icon: BarChart3,
    title: "Tools & Technologies",
    items: [
      "Git & GitHub",
      "SQLAlchemy",
      "Pytest",
      "Database Management",
      "API Testing",
      "Machine Learning",
      "Data Processing",
    ],
  },
];

const certifications = [
  {
    title: "Microsoft Applied Skills",
    description: "Develop an agent with integrated tools",
  },
  {
    title: "GenAI Job Simulation",
    description: "AI-powered financial chatbot and data analysis",
  },
  {
    title: "Deloitte Technology Job Simulation",
    description: "Data processing and telemetry analysis",
  },
  {
    title: "Data Analysis Using Python",
    description: "IBM",
  },
  {
    title: "Data Visualization Using Python",
    description: "IBM",
  },
  {
    title: "GenAI Powered Data Analytics",
    description: "Tata / Forage",
  },
];

function App() {
  return (
    <div className="site-shell">
      {/* Navigation */}

      <nav className="nav">
        <div className="nav-inner">
          <a href="#home" className="logo">
            PGN<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}

        <section className="hero" id="home">
          <div className="hero-inner">
            <div className="hero-label">
              <span className="status-dot"></span>
              AI · DATA SCIENCE · SOFTWARE DEVELOPMENT
            </div>

            <h1>
              Building with
              <br />
              <em>technology.</em>
              <br />
              Thinking with <em>AI.</em>
            </h1>

            <div className="hero-bottom">
              <p className="hero-description">
                I'm Prajwal G N, an AI, Data Science and Software
                Development enthusiast focused on building practical
                solutions, intelligent systems and technology-driven
                applications.
              </p>

              <div className="hero-actions">
                <a href="#projects" className="button button-primary">
                  Explore Projects
                  <ArrowUpRight size={18} />
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-secondary"
                >
                  <Github size={18} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}

        <section className="projects-section" id="projects">
          <div className="section-header">
            <div>
              <span className="section-number">01</span>
              <h2>Featured Projects</h2>
            </div>

            <p>
              Two major projects reflecting my interests in
              Data Engineering, Artificial Intelligence and
              Software Development.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">
                  {project.number}
                </div>

                <div className="project-content">
                  <span className="project-category">
                    {project.subtitle}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <span className="project-status">
                      {project.status}
                    </span>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github size={17} />
                      View Repository
                      <ExternalLink size={15} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills Section */}

        <section className="skills-section" id="skills">
          <div className="section-header">
            <div>
              <span className="section-number">02</span>
              <h2>Technical Skills</h2>
            </div>

            <p>
              Technologies, programming languages and tools
              I work with and continuously develop.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <article className="skill-card" key={skill.title}>
                  <div className="skill-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{skill.title}</h3>

                  <ul>
                    {skill.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* About Section */}

        <section className="about-section" id="about">
          <div className="section-header">
            <div>
              <span className="section-number">03</span>
              <h2>About Me</h2>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="large-text">
                I'm a B.Tech Artificial Intelligence and Data
                Science student interested in developing
                intelligent applications and solving practical
                problems through technology.
              </p>

              <p>
                My technical interests span Artificial Intelligence,
                Data Science, Machine Learning and Software
                Development. I work with Python, databases,
                APIs and modern development technologies.
              </p>

              <p>
                I believe in learning by building. Through
                independent projects and practical experiences,
                I'm continuously strengthening my technical
                foundations and preparing for real-world
                engineering challenges.
              </p>
            </div>

            <div className="about-details">
              <div>
                <span>Primary Focus</span>
                <strong>AI & Data Science</strong>
              </div>

              <div>
                <span>Development Interest</span>
                <strong>Software Engineering</strong>
              </div>

              <div>
                <span>University</span>
                <strong>REVA University</strong>
              </div>

              <div>
                <span>Location</span>
                <strong>Bengaluru, India</strong>
              </div>

              <div>
                <span>CGPA</span>
                <strong>8.3 / 10</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}

        <section className="education-section" id="education">
          <div className="section-header">
            <div>
              <span className="section-number">04</span>
              <h2>Education</h2>
            </div>
          </div>

          <div className="education-card">
            <div className="education-year">
              2025 — 2029
            </div>

            <div>
              <h3>
                B.Tech — Artificial Intelligence & Data Science
              </h3>

              <p>REVA University · Bengaluru</p>
            </div>

            <div className="education-score">
              <span>Current CGPA</span>
              <strong>8.3 / 10</strong>
            </div>
          </div>
        </section>

        {/* Certifications Section */}

        <section
          className="certifications-section"
          id="certifications"
        >
          <div className="section-header">
            <div>
              <span className="section-number">05</span>
              <h2>Certifications & Simulations</h2>
            </div>
          </div>

          <div className="certifications-grid">
            {certifications.map((certification, index) => (
              <article
                className="certification-card"
                key={certification.title}
              >
                <div className="certification-index">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3>{certification.title}</h3>
                  <p>{certification.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}

        <section className="contact-section" id="contact">
          <div className="contact-inner">
            <span className="section-number">06</span>

            <h2>
              Let's build
              <br />
              something <em>meaningful.</em>
            </h2>

            <p>
              I'm open to internship opportunities,
              collaborations and projects in Artificial
              Intelligence, Data Science and Software Development.
            </p>

            <div className="contact-actions">
              <a
                href={`mailto:${EMAIL}`}
                className="button button-primary"
              >
                <Mail size={18} />
                Email Me
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >
                <Linkedin size={18} />
                LinkedIn
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >
                <Github size={18} />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}

      <footer className="footer">
        <span>© 2026 Prajwal G N</span>

        <span>
          AI · Data Science · Software Development
        </span>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
          <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}

export default App;
