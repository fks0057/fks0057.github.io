
import { Link } from "react-router";

export default function FullStack() {
  return (
    <main className="project-detail">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <h1>Full-Stack Portfolio</h1>
      <p>React, TypeScript, FastAPI, MySQL, and Docker</p>

      <h2>Project Overview</h2>
      <p>
        A containerized full-stack application combining a
        React frontend, Python FastAPI backend, and MySQL
        database.
      </p>

      <h2>Architecture</h2>
      <p>React → REST API → FastAPI → SQLAlchemy → MySQL</p>

      <h2>Key Features</h2>
      <ul>
        <li>React and TypeScript frontend</li>
        <li>RESTful API implemented with FastAPI</li>
        <li>MySQL database integration with SQLAlchemy</li>
        <li>CRUD endpoints for Todo management</li>
        <li>Docker Compose for multi-container development</li>
      </ul>

      <h2>Repository</h2>
      <a
        href="https://github.com/fks0057/react-portfolio"
        target="_blank"
        rel="noopener noreferrer"
      >
        View Source Code on GitHub
      </a>
    </main>
  );
}
