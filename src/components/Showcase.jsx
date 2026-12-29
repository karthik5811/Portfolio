import React, { useState } from "react";
import projects from "../data/projects";
import "../styles/showcase.css";

export default function Showcase() {
  const [index, setIndex] = useState(0);
  if (!projects.length) return null;
  const { name, url, image, category } = projects[index];
  const move = (step) =>
    setIndex((i) => (i + step + projects.length) % projects.length);
  return (
    <section
      className="showcase"
      aria-label="Featured projects"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          move(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <a
        className="stage"
        href={url}
        aria-haspopup="dialog"

        aria-label={"Open " + name + " project details"}
      >
        <div className="laptop">
          <div className="display">
            <img
              key={url}
              src={image}
              alt={name + " homepage"}
              width="1280"
              height="800"
            />
          </div>
          <div className="base" />
        </div>
      </a>
      <div className="showcase-bar">
        <div aria-live="polite" aria-atomic="true">
          <small>
            {category} · {index + 1} of {projects.length}
          </small>
          <a href={url} aria-haspopup="dialog">
            {name} <span aria-hidden="true">→</span>
          </a>
        </div>
        {projects.length > 1 && (
          <div className="switcher">
            <button aria-label="Previous project" onClick={() => move(-1)}>
              ←
            </button>
            <button aria-label="Next project" onClick={() => move(1)}>
              →
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
