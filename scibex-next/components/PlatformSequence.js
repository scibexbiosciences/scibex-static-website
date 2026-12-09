"use client";

import { useEffect, useState } from "react";

const stages = [
  {
    title: "Connected health intelligence",
    points: ["AI health ecosystem", "Future wearable integration", "Future biosensor ecosystem"],
  },
  {
    title: "Personal health intelligence",
    points: ["Personal health intelligence", "Biomarker intelligence roadmap", "Health risk monitoring vision"],
  },
  {
    title: "Preventive, personalised care",
    points: ["Predictive healthcare vision", "Personalised care intelligence", "Preventive care technology"],
  },
];

function ConceptDiagram({ stage }) {
  return (
    <div className={`concept-diagram concept-diagram-${stage + 1}`} aria-hidden="true">
      <svg viewBox="0 0 480 380">
        <g className="concept-grid">
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`h${i}`} d={`M32 ${42 + i * 38}H448`} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`v${i}`} d={`M${48 + i * 38} 30V350`} />
          ))}
        </g>
        <g className="concept-links">
          <path d="M92 186 188 104l102 61 88-78M92 186l96 92 102-113 88 71M188 104l12 174M290 165l-4 0M378 87l8 129" />
        </g>
        {[
          [92, 186], [188, 104], [290, 165], [378, 87], [188, 278], [286, 165], [386, 216],
        ].map(([cx, cy], index) => (
          <g key={`${cx}-${cy}`}>
            <circle className="concept-node-halo" cx={cx} cy={cy} r={index === stage + 1 ? 18 : 11} />
            <circle className="concept-node" cx={cx} cy={cy} r={index === stage + 1 ? 5 : 3.5} />
          </g>
        ))}
      </svg>
      <span className="concept-diagram-label">Conceptual illustration · roadmap, not a finished product</span>
    </div>
  );
}

export default function PlatformSequence() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const observed = document.querySelectorAll("[data-platform-stage]");
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveStage(Number(visible.target.dataset.platformStage));
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );
    observed.forEach((stage) => observer.observe(stage));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="platform-sequence">
      <div className="platform-stage-list">
        {stages.map((stage, index) => (
          <article
            id={`platform-stage-${index + 1}`}
            key={stage.title}
            className={`platform-stage ${activeStage === index ? "is-active" : ""}`}
            data-platform-stage={index}
            aria-labelledby={`platform-stage-title-${index + 1}`}
          >
            <a className="platform-stage-index" href={`#platform-stage-${index + 1}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{activeStage === index ? "Current stage" : "Roadmap stage"}</span>
            </a>
            <h3 id={`platform-stage-title-${index + 1}`}>{stage.title}</h3>
            <ul>
              {stage.points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <div className="platform-mobile-diagram">
              <ConceptDiagram stage={index} />
            </div>
          </article>
        ))}
      </div>
      <aside className="platform-visual" aria-label="Conceptual roadmap illustration">
        <ConceptDiagram stage={activeStage} />
        <p>Illustrative system view · no clinical or product performance claim</p>
      </aside>
    </div>
  );
}
