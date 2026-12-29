import { useRef, useState } from "react";
import { LINKS } from "../data/profile";

const BLOCKED_TERMS = ["bullshit", "idiot", "stupid", "loser", "scam", "viagra", "crypto investment", "seo services", "backlink", "casino", "forex", "click here", "make money fast"];
const EMPTY = { name: "", email: "", message: "", company: "" };
const HELP = {
  rate: "You sent a message less than a minute ago. Wait a moment, then send this one.",
  short: "Add a little more detail so Prikshit knows what it's about.",
  terms: "This looks like spam to the filter. Reword it, or email directly.",
  links: "Keep it to one link, then send it again.",
};

const lastSent = () => { try { return Number(localStorage.getItem("lastContactSubmit") || 0); } catch { return 0; } };

function problem(d, opened) {
  if (d.company.trim() || Date.now() - opened < 3000) return "bot"; // hidden field filled, or sent impossibly fast
  if (Date.now() - lastSent() < 60000) return "rate";
  if (d.message.trim().length < 10) return "short";
  const all = `${d.name} ${d.message}`.toLowerCase();
  if (BLOCKED_TERMS.some((t) => all.includes(t))) return "terms";
  if ((d.message.match(/https?:\/\/|www\./gi) || []).length > 1) return "links";
  return null;
}

export default function Contact() {
  const [d, setD] = useState(EMPTY);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const opened = useRef(Date.now());
  const set = (e) => setD({ ...d, [e.target.name]: e.target.value });

  const send = async (e) => {
    e.preventDefault();
    const p = problem(d, opened.current);
    if (p === "bot") { setNote("Message sent."); setD(EMPTY); return; }
    if (p) { setNote(HELP[p]); return; }
    setBusy(true); setNote("");
    try {
      const { default: emailjs } = await import("emailjs-com");
      await emailjs.send("service_77tpu5b", "template_2vtfs46", { name: d.name, email: d.email, message: d.message }, "CTKtIbWNKL7aEJ02v");
      try { localStorage.setItem("lastContactSubmit", String(Date.now())); } catch { /* storage is optional */ }
      setD(EMPTY); setNote("Message sent. Prikshit will reply by email.");
    } catch { setNote(`The message didn't send. Try again, or email ${LINKS.email}.`); }
    setBusy(false);
  };
  const copy = async () => { try { await navigator.clipboard.writeText(LINKS.email); setNote("Email address copied."); } catch { setNote("Your browser blocked copying. Select the address instead."); } };

  return (
    <section id="contact" className="contact">
      <div className="wrap two">
        <div>
          <h2>Tell me what you're building</h2>
          <p className="lede">I'm looking for internships and full-time roles in machine learning, GenAI and backend engineering.</p>
          <ul className="reach copy-allowed">
            <li><a href={`mailto:${LINKS.email}`}>{LINKS.email}</a> <button className="chip" onClick={copy}>Copy</button></li>
            <li><a href={`tel:${LINKS.phone.replace(/ /g, "")}`}>{LINKS.phone}</a></li>
            <li><a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={LINKS.medium} target="_blank" rel="noopener noreferrer">Medium</a></li>
          </ul>
        </div>
        <form onSubmit={send}>
          <input className="trap" name="company" value={d.company} onChange={set} tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <label>Name<input name="name" required autoComplete="name" value={d.name} onChange={set} /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" value={d.email} onChange={set} /></label>
          <label>Message<textarea name="message" rows="5" required value={d.message} onChange={set} /></label>
          <button className="btn gold" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
          <p role="status">{note}</p>
        </form>
      </div>
    </section>
  );
}
