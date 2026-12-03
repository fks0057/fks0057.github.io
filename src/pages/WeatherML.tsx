
import { Link } from "react-router-dom";

function WeatherML() {
  return (
    <main className="project-detail">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <h1>Online Weather-Based Decision Making</h1>

      <p>
        Umbrella and Clothing Layer Prediction under Concept Drift
      </p>

      <h2>Project Overview</h2>
      <p>
        This project uses online machine learning to historical
        weather data to predict whether an umbrella is needed and
        which clothing layer is appropriate.
      </p>

      <h2>Technologies</h2>
      <p>Python, Scikit-learn, Pandas, NumPy</p>

      <h2>Methods</h2>
      <p>
        Online SGD, Exponential Forgetting, Sliding Window,
        and Hedge Expert Ensemble.
      </p>

      <h2>Results</h2>
      <p>
        The Hedge Expert Ensemble achieved an umbrella prediction
        accuracy of 93.2% and an F1-score of 0.745.
      </p>
      <h2>Source Code & Implementation</h2>

      <p>
        Explore the Python Jupyter Notebook containing the
        online machine learning implementation and experiments.
      </p>

      <a
        href="https://github.com/fks0057/Online-ML/blob/main/AI543_Final%20Projcet%20Code%20(weather)_Yu-Yu%20Chiang.ipynb"
        target="_blank"
        rel="noopener noreferrer"
        className="github-link"
      >
        View Jupyter Notebook on GitHub ↗
      </a>

      
      <Link to="/" className="back-link">
        ← Return to Projects
      </Link>
    </main>
  );
}

export default WeatherML;
