
import { Link } from "react-router-dom";

export default function RAG() {
  return (
    <main className="project-detail">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <h1>Document RAG System</h1>
      <p>Python, FastAPI, PDF Processing, and Retrieval</p>

      <h2>Project Overview</h2>
      <p>
        A Retrieval-Augmented Generation project designed
        to process documents and support question answering
        using retrieved information.
      </p>

      <h2>Architecture</h2>
      <p>
        PDF Upload → Text Extraction → Chunking →
        Retrieval → Response Generation
      </p>

      <h2>Implemented Components</h2>
      <ul>
        <li>FastAPI backend</li>
        <li>PDF upload endpoint</li>
        <li>Text extraction using PyMuPDF</li>
        <li>Document chunking</li>
      </ul>

      <h2>Future Improvements</h2>
      <p>
        Add vector database integration, semantic retrieval,
        and a React user interface.
      </p>
    </main>
  );
}
