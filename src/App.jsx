import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  BrainCircuit,
  Database,
  Code2,
  BarChart3,
  ExternalLink,
  GraduationCap,
  MapPin,
  BriefcaseBusiness,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const GITHUB_URL = 'https://github.com/PrajwalGN-35';
const LINKEDIN_URL = 'https://www.linkedin.com/in/prajwal-g-n-2b85b8359/';
const EMAIL = 'prajwalgnprajwal7@gmail.com';

const projects = [
  {
    number: '01',
    title: 'Enterprise Data Reconciliation Engine',
    category: 'DATA ENGINEERING · DATA QUALITY',
    description:
      'A data quality and cross-system reconciliation platform designed to identify inconsistencies, validate records, generate candidate matches, resolve ambiguity and prioritize data issues.',
    tags: [
      'Python',
      'Pandas',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Pytest',
    ],
    status: 'Active Development',
    github: 'https://github.com/PrajwalGN-35/enterprise-data-reconciliation-engine',
    icon: Database,
  },
  {
    number: '02',
    title: 'Nova Studio',
    category: 'ARTIFICIAL INTELLIGENCE · GENERATIVE AI',
    description:
      'An AI-powered business and startup strategy advisor designed to help users explore ideas, evaluate opportunities and approach business decisions with structured AI assistance.',
    tags: [
      'Artificial Intelligence',
      'LLM Integration',
      'Next.js',
      'React',
      'TypeScript',
      'API Development',
    ],
    status: 'In Development',
    github: 'https://github.com/PrajwalGN-35/NOVASTUDIO',
    icon: BrainCircuit,
  },
];

const skillGroups = [
  {
    title: 'Artificial Intelligence',
    icon: BrainCircuit,
    skills: [
      'Artificial Intelligence',
      'Generative AI',
      'LLM Integration',
      'AI Agents',
      'Prompt Engineering',
      'Machine Learning Fundamentals',
    ],
  },
  {
    title: 'Data Science & Engineering',
    icon: BarChart3,
    skills: [
      'Python',
      'NumPy',
      'Pandas',
      'Data Analysis',
      'Data Visualization',
      'PostgreSQL',
      'MySQL',
    ],
  },
  {
    title: 'Programming & Development',
    icon: Code2,
    skills: [
      'C',
      'C++',
      'Python',
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'FastAPI',
      'REST APIs',
    ],
  },
  {
    title: 'Tools & Technologies',
    icon: Database,
    skills: [
      'Git & GitHub',
      'SQLAlchemy',
      'Pytest',
      'Database Management',
      'API Testing',
      'Data Processing',
      'HTML',
      'CSS',
    ],
  },
];

const certifications = [
  {
    title: 'Develop an Agent with Integrated Tools',
    issuer: 'Microsoft Applied Skills',
  },
  {
    title: 'GenAI Job Simulation',
    issuer: 'Prwatech',
  },
  {
    title: 'Technology Job Simulation',
    issuer: 'Deloitte · Forage',
  },
  {
    title: 'Data Analysis Using Python',
    issuer: 'IBM',
  },
  {
    title: 'Data Visualization Using Python',
    issuer: 'IBM',
  },
  {
    title: 'GenAI Powered Data Analytics',
    issuer: 'Tata · Forage',
  },
];

const navigation = [
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['About', '#about'],
  ['Education', '#education'],
  ['Certifications', '#certifications'],
  ['Contact', '#contact'],
];

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="app">
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">P</span>
          <span>Prajwal G N<span className="brand-dot">.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {navigation.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>

        <a className="nav-contact" href={`mailto:${EMAIL}`}>
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </header>

      <main>
        <section className="hero section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              AI & Data Science Student
            </div>

            <p className="hero-intro">HELLO, I'M PRAJWAL G N</p>

            <h1>
              Building with technology.
              <br />
              <span>Thinking with AI.</span>
            </h1>

            <p className="hero-description">
              I am an Artificial Intelligence and Data Science student
              interested in building intelligent systems, understanding data
              and developing practical software solutions.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a className="button button-secondary" href={GITHUB_URL} target="_blank" rel="noreferrer">
                <Github size={18} /> GitHub
              </a>
            </div>

            <div className="hero-socials">
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={19} />
              </a>
              <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={19} />
              </a>
              <a href={`mailto:${EMAIL}`} aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="visual-card">
              <div className="visual-card-top">
                <span className="visual-label">CURRENT FOCUS</span>
                <span className="visual-indicator">● ACTIVE</span>
              </div>

              <div className="visual-icon">
                <BrainCircuit size={58} strokeWidth={1.2} />
              </div>

              <h3>Exploring Intelligence</h3>
              <p>Turning ideas, data and technology into meaningful solutions.</p>

              <div className="visual-divider" />

              <div className="focus-list">
                <span><BrainCircuit size={16} /> Artificial Intelligence</span>
                <span><BarChart3 size={16} /> Data Science</span>
                <span><Code2 size={16} /> Software Engineering</span>
              </div>
            </div>

            <div className="floating-tag tag-one">Python</div>
            <div className="floating-tag tag-two">AI / ML</div>
            <div className="floating-tag tag-three">Data</div>
          </div>
        </section>

        <section className="stats-strip section-container">
          <div>
            <strong>8.3/10</strong>
            <span>Current CGPA</span>
          </div>
          <div>
            <strong>AI & DS</strong>
            <span>Academic Focus</span>
          </div>
          <div>
            <strong>Building</strong>
            <span>Real-world Projects</span>
          </div>
          <div>
            <strong>Learning</strong>
            <span>Every Step Forward</span>
          </div>
        </section>

        <section className="section-container content-section" id="projects">
          <SectionHeading
            label="WHAT I'M BUILDING"
            title="Featured Projects"
            description="A selection of projects where I apply programming, data engineering and AI concepts to practical problems."
          />

          <div className="project-grid">
            {projects.map((project) => {
              const ProjectIcon = project.icon;

              return (
                <article className="project-card" key={project.number}>
                  <div className="project-top">
                    <span className="project-number">{project.number}</span>
                    <ProjectIcon size={25} />
                  </div>

                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-bottom">
                    <span className="project-status">
                      <span className="status-dot" />
                      {project.status}
                    </span>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      View Project <ArrowUpRight size={17} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="center-action">
            <a className="text-link" href={GITHUB_URL} target="_blank" rel="noreferrer">
              Explore more on GitHub <ExternalLink size={16} />
            </a>
          </div>
        </section>

        <section className="section-container content-section" id="skills">
          <SectionHeading
            label="MY TOOLKIT"
            title="Technical Skills"
            description="Technologies and concepts I work with and continue to develop."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => {
              const SkillIcon = group.icon;

              return (
                <article className="skill-card" key={group.title}>
                  <div className="skill-heading">
                    <div className="skill-icon">
                      <SkillIcon size={23} />
                    </div>
                    <h3>{group.title}</h3>
                  </div>

                  <div className="tag-list">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-container about-grid">
            <div>
              <SectionHeading
                label="A LITTLE ABOUT ME"
                title="Curiosity drives my work."
              />
              <p className="about-description">
                I am pursuing a B.Tech in Artificial Intelligence and Data
                Science at REVA University, Bengaluru. My interests lie in
                understanding how intelligent systems work, extracting value
                from data and creating software that solves meaningful
                problems.
              </p>
              <p className="about-description">
                I enjoy learning by building. Through projects, experimentation
                and continuous improvement, I aim to strengthen my technical
                foundation and grow as an AI and Data Science professional.
              </p>

              <a className="button button-primary" href={`mailto:${EMAIL}`}>
                Get in Touch <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="about-details">
              <div className="detail-item">
                <GraduationCap size={22} />
                <div>
                  <span>EDUCATION</span>
                  <strong>B.Tech · Artificial Intelligence & Data Science</strong>
                </div>
              </div>

              <div className="detail-item">
                <MapPin size={22} />
                <div>
                  <span>LOCATION</span>
                  <strong>Bengaluru, India</strong>
                </div>
              </div>

              <div className="detail-item">
                <BriefcaseBusiness size={22} />
                <div>
                  <span>INTERESTS</span>
                  <strong>AI · Data Science · Software Development</strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-container content-section" id="education">
          <SectionHeading
            label="ACADEMIC BACKGROUND"
            title="Education"
          />

          <article className="education-card">
            <div className="education-icon">
              <GraduationCap size={27} />
            </div>
            <div className="education-content">
              <span className="education-period">2025 — 2029</span>
              <h3>Bachelor of Technology</h3>
              <p>Artificial Intelligence and Data Science</p>
              <span className="education-institution">REVA University · Bengaluru</span>
            </div>
            <div className="education-score">
              <strong>8.3</strong>
              <span>CGPA / 10</span>
            </div>
          </article>
        </section>

        <section className="section-container content-section" id="certifications">
          <SectionHeading
            label="CONTINUOUS LEARNING"
            title="Certifications & Simulations"
            description="Courses and practical job simulations that have contributed to my learning."
          />

          <div className="certification-grid">
            {certifications.map((certification, index) => (
              <article className="certification-card" key={certification.title}>
                <span className="certification-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{certification.title}</h3>
                  <p>{certification.issuer}</p>
                </div>
                <ArrowUpRight size={18} />
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-container contact-inner">
            <span className="eyebrow">HAVE AN IDEA OR OPPORTUNITY?</span>
            <h2>Let's build something meaningful.</h2>
            <p>
              I'm open to connecting, exchanging ideas and exploring
              opportunities in AI, Data Science and software development.
            </p>

            <a className="button button-primary" href={`mailto:${EMAIL}`}>
              <Mail size={18} /> Get in Touch <ArrowUpRight size={18} />
            </a>

            <div className="contact-socials">
              <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                <Github size={19} /> GitHub
              </a>
              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                <Linkedin size={19} /> LinkedIn
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail size={19} /> Email
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-container footer-inner">
          <a className="brand" href="#home">
            <span className="brand-mark">P</span>
            <span>Prajwal G N<span className="brand-dot">.</span></span>
          </a>
          <p>Designed and developed by Prajwal G N.</p>
          <span>© {new Date().getFullYear()} All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
