
import { Link } from "react-router";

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
        Screenshots and video demonstrations will be
        added to showcase rendering results.
      </p>
    </main>
  );
}
