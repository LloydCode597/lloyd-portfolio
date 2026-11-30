import { useState } from "react";

export default function Nav() {
  const [override, setOverride] = useState(null);

  const toggleTheme = () => {
    const isDark =
      override !== null
        ? override === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = isDark ? "light" : "dark";
    setOverride(next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <nav className="nav" aria-label="Primary">
      <b className="mono">lloyd.allen</b>
      <div className="nav-links">
        <a href="#work">Work</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <button className="ghost mono" onClick={toggleTheme} aria-label="Toggle light or dark theme">
          Theme
        </button>
      </div>
    </nav>
  );
}
