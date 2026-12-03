import { Sun, Moon, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const HeadImg = "/capybara.JPG";

type Category = "All" | "Software" | "AI/ML" | "Graphics";

const projects: {title:string; description:string; tech:string; category:Exclude<Category,"All">; path:string; monogram:string}[] = [
  { title: "Online Weather Prediction", description: "Online learning for umbrella and clothing-layer predictions under concept drift.", tech: "Python · scikit-learn · Online ML", category: "AI/ML", path: "/projects/weather-ml", monogram: "ML"},
  { title: "Full-Stack Portfolio", description: "Dockerized React and FastAPI application with SQLAlchemy and MySQL.", tech: "React · FastAPI · MySQL · Docker", category: "Software", path: "/projects/fullstack", monogram: "FS" },
  { title: "Document RAG System", description: "PDF upload, text extraction and chunking; retrieval capabilities are in development.", tech: "Python · FastAPI · PyMuPDF", category: "AI/ML", path: "/projects/rag", monogram: "RAG" },
  { title: "OpenGL Graphics", description: "GPU rendering and programmable shader-based visual effects.", tech: "OpenGL · GLSL · Rendering", category: "Graphics", path: "/projects/opengl", monogram: "GL" },
];
type HomeProps = {
  dark: boolean;
  setDark: (value: boolean) => void;
};


export default function Home({ dark, setDark }: HomeProps) {
  const [filter, setFilter] = useState<Category>("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const filtered = projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });

    setMenuOpen(false);
  };

  useEffect(() => {
    const sectionIds = [
      "home",
      "projects",
      "about",
      "experience",
      "skills",
      "education",
      "contact",
    ];

    const updateActiveSection = () => {
      const offset = 130;
      let current = "home";

      for (const id of sectionIds) {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          current = id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (atBottom) {
        current = "contact";
      }

      setActiveSection(current);
    };

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveSection);

    updateActiveSection();

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  // 保留原本的 return (...) JSX



  return (
    <div className={`portfolio-theme${dark ? " portfolio-dark" : ""}`}>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Light Mode" : "Dark Mode"}
          >
            {dark ? <Sun size={22} /> : <Moon size={22} />}
          </button>
          <h2 className="nav-title">Yu-Yu Chiang</h2>
          <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="portfolio-nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
          <div
            id="portfolio-nav-links"
            className={`nav-links${menuOpen ? " nav-links-open" : ""}`}
          >
            {[
              { label: "Top", id: "home" },
              { label: "Projects", id: "projects" },
              { label: "About", id: "about" },
              { label: "Experience", id: "experience" },
              { label: "Skills", id: "skills" },
              { label: "Education", id: "education" },
              { label: "Contact", id: "contact" },
            ].map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-scroll-link ${
              activeSection === item.id ? "nav-active" : ""
            }`}
            aria-current={activeSection === item.id ? "location" : undefined}
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
          </button>
          
            ))}
            {/* Resume Download */}
            <a
              href="/YuYuChiang_Resume_L.pdf"
              download="YuYuChiang_Resume_L.pdf"
              className="resume-nav-button"
              aria-label="Download Resume"
              title="Download Resume"
            >
              Resume <Download size={20} />
            </a>
          </div>

        </nav>
                    {/* Resume Download */}

      </header>

      <main id="main-content" className="site-main">

      <section className="hero-section" id="home">

        {/* Left: Personal Introduction */}


        {/* Right: Capybara + Quick Facts */}
        <div className="hero-media">

          <div className="hero-image">
            <img
              src={HeadImg}
              alt="Capybara portrait used on Yu-Yu Chiang's portfolio"
            />
          </div>

          <div className="quick-facts" aria-label="At a glance">
            <div>
              <strong>Oregon State</strong>
              <small>University</small>
            </div>

            <div>
              <strong>M.Eng.</strong>
              <small>Computer Science</small>
            </div>

            <div>
              <strong>4 projects</strong>
              <small>Selected work</small>
            </div>

            <div>
              <strong>React · Python</strong>
              <small>Core technologies</small>
            </div>
          </div>

        </div>

                <div className="hero-copy">


          <h1>Yu-Yu Chiang</h1>

          <p className="hero-description">
            I build software and machine learning systems,
            with interests in full-stack development,
            data-driven applications, and practical problem solving.
          </p>
          
          <div className="hero-actions">

            <a
              className="secondary-action"
              href="https://github.com/fks0057"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub profile ↗
            </a>

          </div>

          <div className="tracks">
            <span> Full-stack  | </span>
            <span> Machine learning  | </span>
            <span> Computer graphics </span>
          </div>
        </div>

      </section>



        <hr className="section-divider" />
        <section className="site-section" id="projects">
          <h2 className="section-number-title">
            01 / Selected Work
          </h2>
          
          <div className="project-filters" role="group" aria-label="Filter projects">
            {(["All", "Software", "AI/ML", "Graphics"] as Category[]).map(category =>
              <button key={category} type="button" aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>
            )}
          </div>
          <p className="project-count">{filtered.length} {filtered.length === 1 ? "project" : "projects"}</p>
          <div className="portfolio-project-grid">
            {filtered.map((project) => (
              <article className="portfolio-card" key={project.path}>
                <div className="project-art" aria-hidden="true">{project.monogram}</div>
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <p className="project-stack">{project.tech}</p>
                <Link className="project-button" to={project.path}>View project ↗</Link>
              </article>
            ))}
          </div>
        </section>
        <hr className="section-divider" />
        <section className="site-section about-section" id="about">
          <h2 className="section-number-title">
            02 / About
          </h2>
          
          <h2>Engineering with purpose.</h2>
          <p>
            Organized and dedicatedcomputer science graduatestudent at Oregon State University pursuing a master\’s degree
          with a strong foundation in application development and collaboration. Completed course work in Computer Graphics
          and Database Management, complemented by hands on experience through academic projects. Proficient in multiple
          programming languages and environments, ready to leverage solid skills in implementation and development as a
          Software Engineer Eager to contribute to team success while demonstrating exceptional problem solving, teamwork,
          and time management abilities in an entry-level Staff Officer position within the TWN military sector.
          </p>
          <blockquote>Understand the problem | Build thoughtfully | Test what matters</blockquote>
        </section>

        <section className="site-section" id="experience">
        <hr className="section-divider" />
          {/* Experience */}
          <h2 className="section-number-title">
            03 / Experience
          </h2>
          {/* Military Experience */}
            <div className="timeline-item">
              <span className="experience-organization">
                Information Communication Electronic Force,
                Ministry of National Defense (ICEF, MND)
              </span>

              <div className="experience-heading">
                <h3>● Staff Officer</h3>
                <span className="experience-date">
                  July 2014 – July 2024
                </span>
              </div>

              <p>
                - Completed cybersecurity training in 2019,
                gaining foundational knowledge of Python
                and cybersecurity.
              </p>
              <p>
                - Supported communication between U.S.
                and Taiwanese officials to facilitate
                collaboration.
              </p>
            </div>

            {/* Graduate Work */}
            <div className="timeline-item">
              <span className="experience-organization">
                 Oregon State University
              </span>

              <div className="experience-heading">
                <h3>● Graduate Student in Master of Engineering on Computer Science</h3>
                <span className="experience-date">
                  August 2024 – Present
                </span>
              </div>

              <p>
                - Software engineering, machine learning,
                computer graphics, and systems projects.
              </p>
              <p>
                - Relevant Coursework: Database Management, Computer Graphics, Machine Learning, Deep Learning,
                Algorithms.
              </p>
            </div>
        </section>
        <hr className="section-divider" />
        <section className="site-section" id="skills">
          {/* Skills */}
          <h2 className="section-number-title">
            04 / Technical skills
          </h2>
          <div className="skills-grid">
            <div><h3>● Languages</h3><p>Python · C++ · Java · TypeScript · JavaScript · SQL</p></div>
            <div><h3>● Web & APIs</h3><p>React · Vite · FastAPI · REST APIs</p></div>
            <div><h3>● Data & ML</h3><p>MySQL · SQLAlchemy · scikit-learn · Pandas</p></div>
            <div><h3>● Tools</h3><p>Docker · Docker Compose · Git · GitHub · OpenGL</p></div>
          </div>
        </section>
        <hr className="section-divider" />
        <section className="site-section" id="education">
          {/* Education */}
          <h2 className="section-number-title">
            05 / Education
          </h2>
          <h2>Academic background</h2>
            <div className="education-card">
              <div className="education-heading">
                <h3>
                  ● Chung Cheng Institute of Technology,
                  National Defense University, Taiwan
                </h3>
                <span className="experience-date">
                  July 2010 – July 2014
                </span>
              </div>

              <p>Bachelor of Engineering in Computer Science</p>
            </div>
            <div className="education-card">
              <div className="education-heading">
                <h3>● Oregon State University</h3>
                <span className="experience-date">
                  August 2024 – Present
                </span>
              </div>

              <p>Master of Engineering in Computer Science</p>
            </div>
         
        </section>
        <hr className="section-divider" />
        <section className="site-section" id="contact">
          <h2>Let's connect.</h2>
          <p>Interested in software engineering and AI/ML opportunities.</p>

          <a className="secondary-action" href="https://github.com/fks0057" target="_blank" rel="noopener noreferrer">Explore GitHub ↗</a>
        </section>
      </main>
      <footer className="site-footer">© {new Date().getFullYear()} Yu-Yu Chiang · Portfolio</footer>
    </div>
  );
}
