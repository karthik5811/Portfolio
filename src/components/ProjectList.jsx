import React, { useEffect, useRef, useState } from "react";
import Reviews from "./Reviews";
import projects from "../data/projects";

function LiveDemo({ url, name }) {
  if (!url) return null;
  return (
    <a
      className="live-demo"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"View live demo of " + name + " (opens in a new tab)"}
    >
      View live demo <span aria-hidden="true">&#8599;</span>
    </a>
  );
}

export default function ProjectList({ onSelect }) {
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
        {projects.map(
          ({ name, category, url, liveUrl, image, headline, summary }) => (
            <article className="reveal" key={url}>
              <a
                className="preview"
                href={url}
                aria-haspopup="dialog"
                aria-label={"Explore " + name + " project"}
              >
                <img
                  src={image}
                  alt={name + " homepage"}
                  width="1440"
                  height="900"
                />
              </a>
              <div className="caption">
                <small>{category}</small>
                <h3>{name}</h3>
                <p className="project-lead">{headline}</p>
                <p>{summary}</p>
                <div className="project-actions">
                  <a href={url} aria-haspopup="dialog">
                    Explore project →
                  </a>
                  <LiveDemo url={liveUrl} name={name} />
                </div>
              </div>
            </article>
          ),
        )}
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
            <LiveDemo url={active.liveUrl} name={active.name} />
            <img src={active.image} alt={active.name + " homepage"} />
            {active.details.map(([title, body]) => (
              <section key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </section>
            ))}
            <section>
              <h3>Business benefits</h3>
              <ul>
                {active.benefits.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
            <small>{active.stack}</small>
            <div>
              <a
                className="build-similar"
                href="#contact"
                onClick={() => {
                  onSelect(active.category);
                  dialog.current.close();
                }}
              >
                Build something like this →
              </a>
            </div>
          </>
        )}
      </dialog>
      <Reviews />
    </section>
  );
}
