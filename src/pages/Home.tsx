import { useState } from "react";
import { Link } from "react-router";
import HeadImg from "../assets/capybara.JPG";

type Category = "All" | "Software" | "AI/ML" | "Graphics";

const projects: {title:string; description:string; tech:string; category:Exclude<Category,"All">; path:string; monogram:string}[] = [
  { title: "Online Weather Prediction", description: "Online learning for umbrella and clothing-layer predictions under concept drift.", tech: "Python · scikit-learn · Online ML", category: "AI/ML", path: "/projects/weather-ml", monogram: "ML" },
  { title: "Full-Stack Portfolio", description: "Dockerized React and FastAPI application with SQLAlchemy and MySQL.", tech: "React · FastAPI · MySQL · Docker", category: "Software", path: "/projects/fullstack", monogram: "FS" },
  { title: "Document RAG System", description: "PDF upload, text extraction and chunking; retrieval capabilities are in development.", tech: "Python · FastAPI · PyMuPDF", category: "AI/ML", path: "/projects/rag", monogram: "RAG" },
  { title: "OpenGL Graphics", description: "GPU rendering and programmable shader-based visual effects.", tech: "OpenGL · GLSL · Rendering", category: "Graphics", path: "/projects/opengl", monogram: "GL" },
];
function scrollToSection(sectionId: string) {
  document.getElementById(sectionId)?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}
export default function Home() {
  const [filter, setFilter] = useState<Category>("All");
  const [dark, setDark] = useState(false);
  const filtered = projects.filter(p => filter === "All" || p.category === filter);

  return (
    <div className={`portfolio-theme${dark ? " portfolio-dark" : ""}`}>
      <header className="site-header">
        <nav className="site-nav" aria-label="Main navigation">
          <button className="theme-toggle" type="button" aria-label="Toggle color theme" aria-pressed={dark} onClick={() => setDark(d => !d)}>
            {dark ? "Light mode" : "Dark mode"}
          </button>
          <div className="nav-links">
            {[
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
                className="nav-scroll-link"
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>

        </nav>
      </header>

      <main id="main-content" className="site-main">
        <section className="hero-section" id="home">
          
          <div className="hero-copy">
            
            <h1>Yu-Yu Chiang's Portfolio</h1>
            <p className="eyebrow">Software engineering · M.Eng. Computer Science</p>
            <p className="hero-description">I build software and machine learning systems, with interests in full-stack development, data-driven applications, and practical problem solving.</p>
            <div className="hero-actions">
              <button
                type="button"
                className="primary-action"
                onClick={() => scrollToSection("projects")}
              >
                Explore my work ↗
              </button>
              <a className="secondary-action" href="https://github.com/fks0057" target="_blank" rel="noopener noreferrer">GitHub profile ↗</a>
            </div>
            <div className="tracks"><span>Full-stack</span><span>Machine learning</span><span>Computer graphics</span></div>
          </div>
          <div className="hero-image">
            <img
              src={HeadImg}
              alt="Capybara portrait used on Yu-Yu Chiang's portfolio"
            />
          </div>
        </section>

        <div className="quick-facts" aria-label="At a glance">
          <div><strong>Oregon State</strong><small>University</small></div>
          <div><strong>M.Eng.</strong><small>Computer Science</small></div>
          <div><strong>4 projects</strong><small>Selected work</small></div>
          <div><strong>React · Python</strong><small>Core technologies</small></div>
        </div>

        <section className="site-section" id="projects">
          <h2 className="section-number-title">
            01 / Selected Work
          </h2>
          <hr className="section-divider" />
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
        <button
          type="button"
          className="section-home-button"
          onClick={() => scrollToSection("home")}
        >
          Home ↑
        </button>
        <section className="site-section about-section" id="about">
          <h2 className="section-number-title">
            02 / About
          </h2>
          <hr className="section-divider" />
          <h2>Engineering with purpose.</h2>
          <p>I am a Computer Science graduate student at Oregon State University. I enjoy connecting algorithms, software architecture, and usable interfaces to build projects that solve practical problems.</p>
          <blockquote>Understand the problem. Build thoughtfully. Test what matters.</blockquote>
        </section>
        <button
          type="button"
          className="section-home-button"
          onClick={() => scrollToSection("home")}
        >
          Home ↑
        </button>
        <section className="site-section" id="experience">
          {/* Experience */}
          <h2 className="section-number-title">
            03 / Experience
          </h2>
          <hr className="section-divider" />
          <div className="timeline-item"><span>Graduate work</span><div><h3>Oregon State University</h3><p>Software engineering, machine learning, computer graphics, and systems projects. Add verified work experience here as your portfolio develops.</p></div></div>
        </section>
        <button
          type="button"
          className="section-home-button"
          onClick={() => scrollToSection("home")}
        >
          Home ↑
        </button>
        <section className="site-section" id="skills">
          {/* Skills */}
          <h2 className="section-number-title">
            04 / Toolkit
          </h2>
          <hr className="section-divider" /><h2>Technical skills</h2>
          <div className="skills-grid">
            <div><h3>Languages</h3><p>Python · C++ · Java · TypeScript · JavaScript · SQL</p></div>
            <div><h3>Web & APIs</h3><p>React · Vite · FastAPI · REST APIs</p></div>
            <div><h3>Data & ML</h3><p>MySQL · SQLAlchemy · scikit-learn · Pandas</p></div>
            <div><h3>Tools</h3><p>Docker · Docker Compose · Git · GitHub · OpenGL</p></div>
          </div>
        </section>
        <button
          type="button"
          className="section-home-button"
          onClick={() => scrollToSection("home")}
        >
          Home ↑
        </button>
        <section className="site-section" id="education">
          {/* Education */}
          <h2 className="section-number-title">
            05 / Education
          </h2>
          <hr className="section-divider" /><h2>Academic background</h2>
          <div className="education-card"><h3>Oregon State University</h3><p>Master of Engineering in Computer Science</p></div>
        </section>
        <button
          type="button"
          className="section-home-button"
          onClick={() => scrollToSection("home")}
        >
          Home ↑
        </button>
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
