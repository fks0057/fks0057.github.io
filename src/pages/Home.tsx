
import { Link } from "react-router";
import HeadImg from "../assets/capybara.JPG";

const projects = [
  {
    title: "Online Weather Prediction",
    description:
      "Online machine learning for umbrella and clothing layer prediction under concept drift.",
    path: "/projects/weather-ml",
    tech: "Python · Scikit-learn · Online ML",
  },
  {
    title: "Full-Stack Portfolio",
    description:
      "A containerized React and FastAPI application with a MySQL database.",
    path: "/projects/fullstack",
    tech: "React · FastAPI · MySQL · Docker",
  },
  {
    title: "Document RAG System",
    description:
      "A document processing and retrieval-augmented generation project.",
    path: "/projects/rag",
    tech: "Python · FastAPI · PyMuPDF",
  },
  {
    title: "OpenGL Graphics",
    description:
      "Computer graphics and visual effects using GPU shader programming.",
    path: "/projects/opengl",
    tech: "OpenGL · GLSL · GPU Rendering",
  },
];

export default function Home() {
  return (
    <main className="home">
      <h1>Yu-Yu Chiang</h1>
      <p>Computer Science Student @ OSU</p>

      <img
        src={HeadImg}
        alt="Capybara chilling"
        width={300}
      />

      <section className="projects">
        <h2>My Projects</h2>

        <div className="project-grid">
          {projects.map((project) => (
            <Link
              to={project.path}
              className="project-card"
              key={project.path}
            >
              <h3>{project.title}</h3>
              <p className="project-tech">{project.tech}</p>
              <p>{project.description}</p>
              <span>View Project →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
