
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import { Sun, Moon } from "lucide-react";

import Home from "./pages/Home";
import WeatherML from "./pages/WeatherML";
import FullStack from "./pages/FullStack";
import RAG from "./pages/RAG";
import OpenGL from "./pages/OpenGL";

import "./App.css";

type ProjectLayoutProps = {
  dark: boolean;
  setDark: (value: boolean) => void;
  children: ReactNode;
};

function ProjectLayout({
  dark,
  setDark,
  children,
}: ProjectLayoutProps) {
  return (
    <div
      className={`portfolio-theme project-page-shell${
        dark ? " portfolio-dark" : ""
      }`}
    >
      <header className="project-theme-bar">
        <button
          type="button"
          className="theme-toggle"
          onClick={() => setDark(!dark)}
          aria-label={
            dark ? "Switch to light mode" : "Switch to dark mode"
          }
          title={dark ? "Light Mode" : "Dark Mode"}
        >
          {dark ? <Sun size={22} /> : <Moon size={22} />}
        </button>
      </header>

      {children}
    </div>
  );
}

export default function App() {
const [dark, setDark] = useState<boolean>(() => {
  return localStorage.getItem("portfolio-theme") === "dark";
});

  useEffect(() => {
    localStorage.setItem(
      "portfolio-theme",
      dark ? "dark" : "light"
    );
  }, [dark]);

  return (
    <HashRouter>
      <Routes>
      <Route
        path="/"
        element={<Home dark={dark} setDark={setDark} />}
      />

        <Route
          path="/projects/weather-ml"
          element={
            <ProjectLayout dark={dark} setDark={setDark}>
              <WeatherML />
            </ProjectLayout>
          }
        />

        <Route
          path="/projects/fullstack"
          element={
            <ProjectLayout dark={dark} setDark={setDark}>
              <FullStack />
            </ProjectLayout>
          }
        />

        <Route
          path="/projects/rag"
          element={
            <ProjectLayout dark={dark} setDark={setDark}>
              <RAG />
            </ProjectLayout>
          }
        />

      <Route
        path="/projects/opengl"
        element={
          <ProjectLayout dark={dark} setDark={setDark}>
            <OpenGL />
          </ProjectLayout>
        }
      />
      </Routes>
    </HashRouter>
  );
}
