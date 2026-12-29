import React from "react";
import "./Packages.css";

const plans = [
  {
    name: "Prototype",
    type: "Design",
    goal: "Test one idea with your team before you build it.",
    includes: [
      "One key user journey",
      "Clickable demo with sample data",
      "First release plan",
    ],
    pricing: "Quoted by screen count and complexity",
    prompt: "What should people be able to do in the prototype?",
  },
  {
    name: "Product launch",
    type: "Build",
    goal: "Launch a working product your customers can use.",
    includes: [
      "Core features and integrations",
      "Desktop and mobile testing",
      "Deployment, source code and guide",
    ],
    pricing: "Quoted by features and integrations",
    prompt: "Who will use the product, and what must work on launch day?",
  },
  {
    name: "Ongoing support",
    type: "Maintain",
    goal: "Keep your live product running and improve it each month.",
    includes: [
      "Feedback review and priorities",
      "Bug fixes and improvements",
      "Release notes and next steps",
    ],
    pricing: "Monthly quote based on workload",
    prompt: "What is already live, and where does your team need help?",
  },
];

export default function Packages({ onSelect }) {
  return (
    <section id="packages" aria-labelledby="package-title">
      <div className="split reveal">
        <h2 id="package-title">Compare plans</h2>
        <p>
          Choose a starting point. We’ll confirm the scope, timeline and price
          before work begins.
        </p>
      </div>
      <div className="plan-grid">
        {plans.map((plan, i) => (
          <article className="plan reveal" key={plan.name}>
            <div className="plan-label">
              {plan.type}
              <svg
                width="52"
                height="42"
                viewBox="0 0 52 42"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                {[0, 1, 2].map((j) => (
                  <path
                    key={j}
                    d={`M2 ${12 + j * 9}l24 -10 24 10 -24 10Z`}
                    fill={i === j ? "currentColor" : "none"}
                  />
                ))}
              </svg>
            </div>
            <h3>{plan.name}</h3>
            <p>{plan.goal}</p>
            <ul>
              {plan.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="quote-basis">{plan.pricing}</p>
            <a
              href="#contact"
              aria-label={"Request a quote for " + plan.name}
              onClick={() => onSelect(plan)}
            >
              Request a quote <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
