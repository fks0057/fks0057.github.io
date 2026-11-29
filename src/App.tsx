
import { HashRouter, Routes, Route } from "react-router";
import Home from "./pages/Home";
import WeatherML from "./pages/WeatherML";
import FullStack from "./pages/FullStack";
import RAG from "./pages/RAG";
import OpenGL from "./pages/OpenGL";
import "./App.css";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/projects/weather-ml"
          element={<WeatherML />}
        />
        <Route
          path="/projects/fullstack"
          element={<FullStack />}
        />
        <Route path="/projects/rag" element={<RAG />} />
        <Route
          path="/projects/opengl"
          element={<OpenGL />}
        />
      </Routes>
    </HashRouter>
  );
}
