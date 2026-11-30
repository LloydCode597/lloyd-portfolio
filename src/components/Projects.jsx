import { useState } from "react";
import { projects } from "../data.js";

const TABS = [
  { id: "web", label: "Web" },
  { id: "game", label: "Games" },
];

export default function Projects() {
  const [tab, setTab] = useState("web");
  const list = projects.filter((p) => p.category === tab);
  const featured = list.filter((p) => p.featured);
  const rest = list.filter((p) => !p.featured);

  const onKey = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      setTab(tab === "web" ? "game" : "web");
    }
  };

  return (
    <section id="work" className="section">
      <h2>Projects</h2>

      <div className="tabs" role="tablist" aria-label="Project type" onKeyDown={onKey}>
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls="project-panel"
            tabIndex={tab === t.id ? 0 : -1}
            className="tab"
            onClick={() => setTab(t.id)}
          >
            {t.label}
            <span className="count mono">{projects.filter((p) => p.category === t.id).length}</span>
          </button>
        ))}
      </div>

      <div id="project-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        <div className="grid">
          {featured.map((p) => (
            <a key={p.title} className="card" href={p.href} target="_blank" rel="noopener noreferrer">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <div className="chips">
                {p.stack.map((s) => (
                  <span key={s} className="chip mono">{s}</span>
                ))}
              </div>
            </a>
          ))}
        </div>

        {rest.length > 0 && (
          <div className="more">
            <h3 className="sub">Smaller experiments</h3>
            {rest.map((p) => (
              <a key={p.title} className="row" href={p.href} target="_blank" rel="noopener noreferrer">
                <b>{p.title}</b>
                <span>{p.description}</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
