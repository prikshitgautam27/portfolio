import { useState } from "react";
import StitchField from "./StitchField";
import { LINKS } from "../data/profile";

const VIEWS = [
  { id: "name", label: "My name", note: "The same stitches make every picture here. Move across them, or pick another." },
  { id: "latency", label: "5G delay", note: "A sketch of the delay pattern I forecast on a real 5G network. The pink part stands for the forecast.", link: ["See the 5G project", "#work"] },
  { id: "city", label: "Night city", note: "Each window is lit or dark by chance, so every press draws a new street.", link: ["Open Small Art Model", `${LINKS.stanford}/small-art-model`] },
  { id: "planet", label: "Planet transit", note: "A planet crosses its star and the light dips. That dip is how Kepler found planets.", link: ["Open Planet hunters", `${LINKS.stanford}/planet-hunters`] },
];

export default function Hero({ onBrief, onResume, onProject }) {
  const [view, setView] = useState("name");
  const [seed, setSeed] = useState(0);
  const v = VIEWS.find((x) => x.id === view);
  return (
    <header className="hero" id="home">
      <StitchField shape={view} seed={seed} />
      <div className="views wrap">
        <div className="chips" role="group" aria-label="Change the picture">
          {VIEWS.map((x) => (
            <button key={x.id} className="chip" aria-pressed={x.id === view} onClick={() => { setView(x.id); setSeed(seed + 1); }}>{x.label}</button>
          ))}
        </div>
        <p aria-live="polite">
          {v.note}{" "}
          {v.link && <a href={v.link[1]} onClick={v.id === "latency" ? () => onProject("5g") : undefined} {...(v.link[1][0] === "#" ? {} : { target: "_blank", rel: "noopener noreferrer" })}>{v.link[0]}</a>}
        </p>
      </div>
      <div className="intro wrap">
        <div>
          <h1>I'm Prikshit Gautam. I build machine learning systems and measure whether they work.</h1>
          <p className="lede">Final-year Electronics and Computer Engineering student at Thapar Institute, graduating in May 2027. Open to internships and full-time roles.</p>
          <div className="actions">
            <button className="btn gold" onClick={onBrief}>Read the 30-second brief</button>
            <button className="btn line" onClick={onResume}>View resume</button>
          </div>
        </div>
        <img src="/media/profile.webp" width="640" height="800" alt="Prikshit Gautam" fetchPriority="high" />
      </div>
    </header>
  );
}
