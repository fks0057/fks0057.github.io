
import { Link } from "react-router-dom";
import VortexImg from "../assets/shaderfinal.png";
export default function OpenGL() {
  return (
    <main className="project-detail">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <h1>OpenGL Graphics Project</h1>
      <p>Computer Graphics, OpenGL, and GLSL</p>

      <h2>Project Overview</h2>
      <p>
        A computer graphics project exploring
        GPU-based rendering and programmable shaders.
      </p>

      <h2>Technologies</h2>
      <ul>
        <li>OpenGL</li>
        <li>GLSL shaders</li>
        <li>GPU rendering</li>
      </ul>

      <h2>Technical Highlights</h2>
      <p>
        Implemented visual effects using shader programming
        and graphics rendering techniques.
      </p>

      <h2>Visual Demonstration</h2>
      <p>
        <figure className="graphics-figure">
          <img
            src={VortexImg}
            alt="OpenGL final project shader rendering"
            className="graphics-screenshot"
          />
          <figcaption>
            OpenGL Final Project — Rendering Result
          </figcaption>
        </figure>
      </p>
      <a
        href="https://github.com/fks0057/Computer-Graphic"
        target="_blank"
        rel="noopener noreferrer"
        className="github-link"
      >
        View Source code on GitHub ↗
      </a>
    </main>
  );
}
