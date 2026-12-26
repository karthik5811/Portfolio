import React, { useState, useEffect } from "react";
import Field from "./components/Field";
import ProjectList from "./components/ProjectList";
import { profile } from "./data/profile";
export default function App() {
  const [menu, toggle] = useState(false);
  const [copied, copy] = useState("");
  useEffect(() => {
    document
      .getElementById(location.hash.slice(1))
      ?.scrollIntoView({ behavior: "instant" });
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add("seen");
      }),
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <main>
      <section
        id="top"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            toggle(false);
            document.querySelector(".menu").focus();
          }
        }}
      >
        <header>
          <a
            className="brand"
            href="#top"
            aria-label={profile.name}
            onClick={() => toggle(false)}
          >
            {profile.name.split(" ").map((x) => x[0])}.
          </a>
          <nav className={menu ? "open" : ""}>
            {["Work", "Expertise", "About"].map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                onClick={() => toggle(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <a className="talk" href="#contact" onClick={() => toggle(false)}>
            Let’s talk <span>↗</span>
          </a>
          <button
            className="menu"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? "Close" : "Menu"}
          </button>
        </header>
        <div className="intro">
          <div className="status">
            <i />
            {profile.status}
          </div>
          <h1>
            {profile.name.split(" ").map((n) => (
              <span key={n}>{n}</span>
            ))}
          </h1>
          <p>
            AI Integration Specialist
            <br />& Software Developer
          </p>
        </div>
        <Field />
        <a className="scroll" href="#work">
          ↓ <span>Scroll to explore</span>
        </a>
      </section>
      <div className="paper">
        <ProjectList />
        <section id="expertise" className="split reveal">
          <h2>Expertise</h2>
          <div>
            {[
              [
                "AI integration",
                "I connect language models to your documents and internal systems, with review steps for sensitive decisions.",
              ],
              [
                "Custom software",
                "I build customer portals, internal dashboards and the APIs behind them.",
              ],
              [
                "Automation",
                "I connect forms, inboxes and databases so your team can review exceptions without copying data between tools.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <section className="split reveal" id="about">
        <h2>About me</h2>
        <p>
          I’m {profile.name}, an independent developer working with teams
          worldwide. I handle both the interface people use and the integrations
          running behind it.
        </p>
      </section>
      <section className="split reveal">
        <h2>How I work</h2>
        <p>
          We start with a walkthrough of one workflow. I build a small prototype
          for your team to test, then refine it with real examples before
          rollout and handover.
        </p>
      </section>
      <section id="contact">
        <h2>Let’s talk</h2>
        <a href={"mailto:" + profile.email}>{profile.email} ↗</a>
        <button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(profile.email);
              copy("Copied");
            } catch {
              copy("Select the address to copy");
            }
            setTimeout(() => copy(""), 2500);
          }}
        >
          {copied || "Copy email"}
        </button>
      </section>
      <footer>
        {profile.name}
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
