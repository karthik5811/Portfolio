import React from "react";
import projects from "../data/projects.js";
export default function ProjectList() {
  return (
    <section id="work">
      <div className="split reveal">
        <h2>Selected work</h2>
        <p>
          Sample projects from other teams. Select a homepage to visit the live
          site.
        </p>
      </div>
      <div className="projects">
        {projects.map(({ name, category, url, image }) => (
          <a
            className="reveal"
            key={url}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={"Visit " + name + " (opens in a new tab)"}
          >
            <div className="preview">
              <img
                src={image}
                alt={name + " homepage"}
                width="1280"
                height="800"
              />
            </div>
            <div className="caption">
              <div>
                <h3>{name}</h3>
                <small>{category}</small>
              </div>
              <span>Visit site ↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
