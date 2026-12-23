import { useEffect, useRef, useState } from "react";

const START = ["What are his strongest projects?", "Has he deployed a model?", "When does he graduate?"];

export default function Ask({ onClose }) {
  const [log, setLog] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const end = useRef(null), input = useRef(null);
  useEffect(() => { input.current.focus({ preventScroll: true }); }, []);
  useEffect(() => { const b = end.current; b.scrollTop = b.scrollHeight; }, [log, busy, error]);

  const send = async (q) => {
    const content = q.trim();
    if (!content || busy) return;
    const next = [...log, { role: "user", content }];
    setLog(next); setText(""); setError(""); setBusy(true);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next }) });
      if (!r.ok) throw new Error(r.status);
      const { reply } = await r.json();
      setLog([...next, { role: "assistant", content: reply }]);
    } catch {
      setLog(log); setText(content);
      setError("The assistant didn't answer. Send it again, or use the contact form.");
    } finally { setBusy(false); }
  };

  return (
    <aside className="ask" aria-label="Ask about Prikshit" onKeyDown={(e) => { if (e.key === "Escape") onClose(); }}>
      <div className="bar"><h2>Ask about Prikshit</h2><button className="chip" onClick={onClose}>Close</button></div>
      <div className="talk" ref={end} aria-live="polite">
        <p className="bot">I'm an AI that knows Prikshit's portfolio. What would you like to know?</p>
        {log.map((m, i) => <p key={i} className={m.role === "user" ? "me" : "bot"}>{m.content}</p>)}
        {busy && <p className="bot">Thinking…</p>}
        {error && <p className="small">{error}</p>}
        {!log.length && <div className="chips">{START.map((s) => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}</div>}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); send(text); }}>
        <input ref={input} value={text} onChange={(e) => setText(e.target.value)} aria-label="Your question" placeholder="Type a question" maxLength={500} />
        <button className="btn ink" disabled={busy || !text.trim()}>Ask</button>
      </form>
    </aside>
  );
}
