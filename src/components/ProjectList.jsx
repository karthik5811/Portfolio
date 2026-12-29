import React, { useEffect, useRef, useState } from "react";
import Reviews from "./Reviews";
import projects from "../data/projects";

export default function ProjectList() {
  const dialog = useRef(null);
  const [active, select] = useState(null);
  useEffect(() => {
    const sync = () => {
      const project = projects.find((p) => p.url === location.hash);
      if (project) select(project);
      else dialog.current.close();
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    if (active) {
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
    }
  }, [active]);
  return (
    <section id="work">
      <div className="split reveal">
        <h2>Selected work</h2>
        <p>
          Try on a shirt, reimagine a room or book a dental visit. Explore how
          each demo takes a customer from a question to a decision.
        </p>
      </div>
      <div className="projects">
        {projects.map(({ name, category, url, image, headline, summary }) => (
          <article className="reveal" key={url}>
            <a href={url} aria-haspopup="dialog">
              <div className="preview">
                <img
                  src={image}
                  alt={name + " homepage"}
                  width="1440"
                  height="900"
                />
              </div>
              <div className="caption">
                <small>{category}</small>
                <h3>{name}</h3>
                <p className="project-lead">{headline}</p>
                <p>{summary}</p>
                <span>Explore project →</span>
              </div>
            </a>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClose={() => {
          if (projects.some((p) => p.url === location.hash))
            history.replaceState(null, "", location.pathname + location.search);
          select(null);
        }}
      >
        {active && (
          <>
            <form method="dialog">
              <small>{active.category} · Demo</small>
              <button>Close ×</button>
            </form>
            <h2 id="project-title">{active.name}</h2>
            <p className="project-lead">{active.headline}</p>
            <img src={active.image} alt={active.name + " homepage"} />
            {active.details.map(([title, body]) => (
              <section key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </section>
            ))}
            <small>{active.stack}</small>
          </>
        )}
      </dialog>
      <Reviews />
    </section>
  );
}
