import { useEffect, useRef, useState } from "react";
import * as pdfjs from "pdfjs-dist";
import Dialog from "./Dialog";

// Copied into /public by the prebuild and prestart scripts, so it always matches the installed version.
pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

export default function ResumeViewer({ onClose }) {
  const box = useRef(null);
  const [state, setState] = useState("loading");
  useEffect(() => {
    let off = false;
    const task = pdfjs.getDocument({ url: "/resume.pdf" });
    (async () => {
      try {
        const pdf = await task.promise, pages = [];
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i), viewport = page.getViewport({ scale: 2 });
          const c = document.createElement("canvas");
          c.width = viewport.width; c.height = viewport.height;
          await page.render({ canvas: c, canvasContext: c.getContext("2d"), viewport }).promise;
          pages.push(c);
        }
        if (!off) { box.current.replaceChildren(...pages); setState("done"); }
      } catch (e) { if (!off) setState("failed"); }
    })();
    return () => { off = true; task.destroy(); };
  }, []);
  return (
    <Dialog title="Resume" className="resume" onClose={onClose}>
      {state === "loading" && <p role="status">Opening the resume…</p>}
      {state === "failed" && <p role="status">The resume didn't open. Close this and try again, or ask for a copy through the contact form.</p>}
      <div ref={box} role="img" aria-label="Resume of Prikshit Gautam" />
      <p className="small">For a copy to download, ask through the contact form.</p>
    </Dialog>
  );
}
