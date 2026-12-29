import { useEffect, useRef } from "react";

export default function Dialog({ title, onClose, className = "", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d.open) d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog ref={ref} className={className} aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === ref.current) onClose(); }}>
      <div className="sheet">
        <div className="bar"><h2>{title}</h2><button className="chip" onClick={onClose}>Close</button></div>
        {children}
      </div>
    </dialog>
  );
}
