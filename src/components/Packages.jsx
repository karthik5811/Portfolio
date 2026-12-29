import React from "react";
import "./Packages.css";

const packages = [
  {
    name: "Prototype",
    goal: "Test an idea before investing in development.",
    scope:
      "We map one important task and build a clickable prototype with sample data. Your team can test the flow and decide what belongs in the first release.",
    outcome: "Interactive prototype and build plan",
    prompt: "What should people be able to do in the prototype?",
  },
  {
    name: "Product launch",
    goal: "Put a working first version in customers’ hands.",
    scope:
      "We build the core features, connect the agreed services and test the full journey on desktop and mobile. We deploy the product and show your team how to manage it.",
    outcome: "Live application, source code and handover guide",
    prompt: "Who will use the product, and what must work on launch day?",
  },
  {
    name: "Ongoing support",
    goal: "Keep an existing product running and improve it.",
    scope:
      "We review user feedback, prioritise fixes and agree on a monthly list of improvements. Each release includes a summary of what changed and what to tackle next.",
    outcome: "Monthly maintenance plan and release notes",
    prompt: "What is already live, and where does your team need help?",
  },
];

export default function Packages({ onSelect }) {
  return (
    <section id="packages" aria-labelledby="package-title">
      <div className="split reveal">
        <h2 id="package-title">Packages</h2>
        <p>
          Start at the stage that fits your project. We’ll agree on the scope,
          timeline and price before work begins.
        </p>
      </div>
      {packages.map((plan) => (
        <article className="plan reveal" key={plan.name}>
          <div>
            <h3>{plan.name}</h3>
            <p>{plan.goal}</p>
          </div>
          <div>
            <p>{plan.scope}</p>
            <p className="outcome">{plan.outcome}</p>
          </div>
          <a
            href="#contact"
            aria-label={"Request a quote for " + plan.name}
            onClick={() => onSelect(plan)}
          >
            Request a quote ↗
          </a>
        </article>
      ))}
    </section>
  );
}
