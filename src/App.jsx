import Packages from "./components/Packages";
import React, { useState, useEffect } from "react";
import Showcase from "./components/Showcase";
import ProjectList from "./components/ProjectList";
import { profile } from "./data/profile";
export default function App() {
  const [menu, toggle] = useState(false);
  const [plan, setPlan] = useState(null);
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
            {profile.name}.
          </a>
          <nav className={menu ? "open" : ""}>
            {["Work", "Expertise", "Packages", "About"].map((n) => (
              <a
                key={n}
                href={"#" + n.toLowerCase()}
                onClick={() => toggle(false)}
              >
                {n === "Packages" ? "Compare plans" : n}
              </a>
            ))}
          </nav>
          <a
            className="talk"
            href="#contact"
            onClick={() => {
              toggle(false);
              setPlan(null);
            }}
          >
            Get in touch <span>↗</span>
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
            <span>AI &amp;</span>
            <span>software</span>
            <span>studio</span>
          </h1>
          <p>
            We build custom software and connect AI to the tools your business
            uses every day.
          </p>
        </div>
        <Showcase />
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
                "We add AI to the tools your team already uses. It can answer questions from your documents, summarise long conversations and draft replies for your team to review.",
              ],
              [
                "Custom software",
                "We design and build web applications around how your business works. From customer portals to internal dashboards, we tailor what each person can see and do to their role.",
              ],
              [
                "Automation",
                "We connect your business tools so routine tasks happen automatically. A new enquiry can update your customer records, notify the right person and schedule a follow-up without anyone retyping the details.",
              ],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <Packages onSelect={setPlan} />
      </div>
      <section className="split reveal" id="about">
        <h2>About the studio</h2>
        <p>
          {profile.name} helps businesses replace manual work with software. We
          design the screens your team uses and connect the systems behind them.
        </p>
      </section>
      <section className="split reveal">
        <h2>How we work</h2>
        <p>
          We start with one workflow and build a prototype your team can test.
          Together we review real examples, refine the software and plan the
          rollout.
        </p>
      </section>
      <section id="contact">
        <h2>Let’s talk</h2>
        <p>
          {plan
            ? plan.name + " · " + plan.prompt
            : "Tell us what you want to build or automate."}
        </p>
        <a
          href={
            "mailto:" +
            profile.email +
            (plan
              ? "?subject=" +
                encodeURIComponent("Quote request for " + plan.name)
              : "")
          }
        >
          {profile.email} ↗
        </a>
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
