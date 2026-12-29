import { useState } from "react";
import Dialog from "./Dialog";
import { BRIEF, LINKS } from "../data/profile";

export default function Brief({ onClose, onResume }) {
  const [said, setSaid] = useState("");
  const copy = async () => {
    const text = ["Prikshit Gautam", ...BRIEF.map(([k, v]) => `${k}: ${v}`), `Email: ${LINKS.email}`, `LinkedIn: ${LINKS.linkedin}`, `GitHub: ${LINKS.github}`].join("\n");
    try { await navigator.clipboard.writeText(text); setSaid("Copied. Paste it into your notes or tracker."); }
    catch { setSaid("Your browser blocked copying. Select the text above instead."); }
  };
  return (
    <Dialog title="Prikshit in 30 seconds" onClose={onClose}>
      <dl className="brief copy-allowed">{BRIEF.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      <div className="actions">
        <button className="btn ink" onClick={copy}>Copy the brief</button>
        <button className="btn line" onClick={onResume}>View resume</button>
        <a className="btn line" href={`mailto:${LINKS.email}`}>Email Prikshit</a>
      </div>
      <p role="status" className="small">{said}</p>
    </Dialog>
  );
}
