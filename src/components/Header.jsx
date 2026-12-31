import React from "react";
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export function Header({ copy, language, onLanguage }) {
  const links = Object.keys(copy.nav);
  const [open, toggle] = useState(false),
    [active, set] = useState("Home");
  useEffect(() => {
    function track() {
      set(
        links
          .filter(
            (l) =>
              document.getElementById(l).getBoundingClientRect().top <
              innerHeight * 0.45,
          )
          .pop() || "Home",
      );
    }
    track();
    addEventListener("scroll", track);
    return () => removeEventListener("scroll", track);
  }, [copy]);
  return (
    <header onKeyDown={(e) => e.key === "Escape" && toggle(false)}>
      <div className="wrap flex justify-between items-center h-full">
        <a href="#Home" className="logo" onClick={() => toggle(false)}>
          AK<span>.</span>
        </a>
        <nav className={open ? "open" : ""}>
          {links.map((l) => (
            <a
              key={l}
              href={"#" + l}
              aria-current={active === l ? "location" : undefined}
              onClick={() => toggle(false)}
            >
              {copy.nav[l]}
            </a>
          ))}
        </nav>
        <a
          href="#Contact"
          className="talk flex items-center"
          onClick={() => toggle(false)}
        >
          <i>
            <ArrowUpRight size={19} />
          </i>
          {copy.talk}
        </a>
        <select aria-label={copy.language} value={language}
          onChange={event => onLanguage(event.target.value)}>
          <option lang="en" value="en">English</option>
          <option lang="ta" value="ta">தமிழ்</option>
        </select>
        <button
          className="lg:hidden flex items-center gap-1 text-xs"
          aria-label={copy.toggle}
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {copy.menu} {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
