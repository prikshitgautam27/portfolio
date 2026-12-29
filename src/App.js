import { lazy, Suspense, useEffect, useState } from "react";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Activity from "./components/Activity";
import Contact from "./components/Contact";
import Brief from "./components/Brief";
import CopyProtection from "./components/CopyProtection";
import { AttemptsDemo, WordsDemo } from "./components/Demos";
import { EXPERIENCE, LINKS, PROJECTS, RECOGNITION, SKILLS, STANFORD_APPS } from "./data/profile";

const ResumeViewer = lazy(() => import("./components/ResumeViewer"));
const Ask = lazy(() => import("./components/Ask"));

const out = { target: "_blank", rel: "noopener noreferrer" };
const savedTheme = () => { try { return localStorage.getItem("theme") === "dark"; } catch { return false; } };

export default function App() {
  const [dark, setDark] = useState(savedTheme);
  const [filter, setFilter] = useState(null);
  const [open, setOpen] = useState("5g");
  const [demo, setDemo] = useState("words");
  const [panel, setPanel] = useState(null); // "brief" | "resume"
  const [ask, setAsk] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage is optional */ }
  }, [dark]);

  const showSkill = (skill) => {
    setFilter({ skill }); setOpen(PROJECTS.find((p) => p.stack.includes(skill)).id);
    document.getElementById("work").scrollIntoView();
  };

  return (
    <>
      <CopyProtection />
      <a className="skip" href="#work">Skip to projects</a>
      <nav aria-label="Main">
        <a href="#home" className="me">Prikshit Gautam</a>
        <div>
          <a href="#work">Work</a><a href="#stanford">Stanford</a><a href="#experience">Experience</a><a href="#skills">Skills</a><a href="#contact">Contact</a>
        </div>
        <button className="chip" onClick={() => setDark(!dark)}>{dark ? "Light mode" : "Dark mode"}</button>
      </nav>

      <Hero onBrief={() => setPanel("brief")} onResume={() => setPanel("resume")} onProject={(id) => { setFilter(null); setOpen(id); }} />

      <main>
        <Work filter={filter} setFilter={setFilter} open={open} setOpen={setOpen} />

        <section id="stanford" className="stanford">
          <div className="wrap">
            <h2>Seven apps on how AI handles chance</h2>
            <p className="lede">I built these in Stanford University's Probability for AI, a remote course I finished in November 2026. Two of the ideas are playable right here.</p>
            <div className="two">
              <div>
                <div className="chips" role="group" aria-label="Choose a demo">
                  <button className="chip" aria-pressed={demo === "words"} onClick={() => setDemo("words")}>Word Detective</button>
                  <button className="chip" aria-pressed={demo === "tries"} onClick={() => setDemo("tries")}>Inference time</button>
                </div>
                {demo === "words" ? <WordsDemo /> : <AttemptsDemo />}
              </div>
              <div>
                <ul className="apps">{STANFORD_APPS.map(([n, d, h]) => <li key={n}><a href={h} {...out}>{n}</a><span>{d}</span></li>)}</ul>
                <p><a href={LINKS.stanford} {...out}>See the verified portfolio at Stanford</a></p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="wrap">
          <h2>Experience</h2>
          <ol className="jobs">
            {EXPERIENCE.map((j) => (
              <li key={j.title}>
                <p className="when">{j.when}</p>
                <div><h3>{j.title}</h3><p className="where">{j.where}</p>{j.points.map((p) => <p key={p}>{p}</p>)}{j.link && <a href={j.link[1]} {...out}>{j.link[0]}</a>}</div>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" className="wrap">
          <h2>Pick a skill, see the proof</h2>
          <p className="lede">Each button filters the projects above to the ones that use it.</p>
          <dl className="skills">
            {SKILLS.map(([g, list]) => (
              <div key={g}><dt>{g}</dt><dd className="chips">{list.map((s) => {
                const n = PROJECTS.filter((p) => p.stack.includes(s)).length;
                return n ? <button key={s} className="chip" onClick={() => showSkill(s)}>{s} <b aria-label={`${n} projects`}>{n}</b></button> : <span key={s} className="plain">{s}</span>;
              })}</dd></div>
            ))}
          </dl>
        </section>

        <Activity dark={dark} />

        <section id="recognition" className="wrap two">
          <div>
            <h2>Recognition</h2>
            <ul className="wins">{RECOGNITION.map(([n, d, h]) => <li key={d}><b>{n}</b><span>{h ? <a href={h} {...out}>{d}</a> : d}</span></li>)}</ul>
          </div>
          <figure>
            <img src="/media/award.webp" width="1000" height="367" loading="lazy" decoding="async" alt="Prikshit receiving an award on stage" />
            <figcaption>Academic excellence award, St. Soldier Divine Public School</figcaption>
          </figure>
        </section>

        <Contact />
      </main>

      <footer className="wrap"><p>© 2026 Prikshit Gautam</p><a href="#home">Back to top</a></footer>

      {!ask && <button className="btn gold askbtn" onClick={() => setAsk(true)}>Ask my AI</button>}
      <Suspense fallback={null}>
        {ask && <Ask onClose={() => setAsk(false)} />}
        {panel === "resume" && <ResumeViewer onClose={() => setPanel(null)} />}
      </Suspense>
      {panel === "brief" && <Brief onClose={() => setPanel(null)} onResume={() => setPanel("resume")} />}
    </>
  );
}
