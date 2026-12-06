import { useEffect, useRef } from 'react';
import { Btn } from './motion';
import { asset } from '../utils/asset';

/** One-screen summary for busy recruiters. Closes with the X, a backdrop click, or Escape. */
export default function RecruiterModal({ open, onClose }) {
  const card = useRef(null);

  // lock page scroll while open, and close on Escape
  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.classList.add('locked');
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.classList.remove('locked');
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  // stop wheel scrolling at the card's edges from chaining to the page behind it
  useEffect(() => {
    const el = card.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      const atTop = el.scrollTop <= 0;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) e.preventDefault();
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  return (
    <div
          className={`rv-backdrop${open ? ' open' : ''}`}
          id="recruiterView"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
      <div className="rv-card" ref={card}>
        <button className="rv-close" id="rvClose" aria-label="Close recruiter view" onClick={onClose}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <div className="rv-head">
          <div>
            <div className="rv-eyebrow">Recruiter quick view</div>
            <div className="rv-name">Arivoli S</div>
            <div className="rv-role">Software Engineer</div>
          </div>
        </div>
        <p className="rv-pitch">Software Engineer with two internships shipping React/Node applications, RESTful APIs, and ML-integrated web tools — with measured results, not just claims.</p>
        <div className="rv-stats">
          <div className="rv-stat">
            <b>30%</b>
            <span>Faster loads</span>
          </div>
          <div className="rv-stat">
            <b>40%</b>
            <span>Pipeline efficiency</span>
          </div>
          <div className="rv-stat">
            <b>35%</b>
            <span>Search speed</span>
          </div>
          <div className="rv-stat">
            <b>25%</b>
            <span>ML accuracy</span>
          </div>
        </div>
        <div className="rv-section">
          <div className="rv-label">Core skills</div>
          <div className="chip-row">
            <div className="chip">React.js</div>
            <div className="chip">Node.js</div>
            <div className="chip">JavaScript</div>
            <div className="chip">Python</div>
            <div className="chip">SQL / MySQL</div>
            <div className="chip">Java</div>
          </div>
        </div>
        <div className="rv-section">
          <div className="rv-label">Highlights</div>
          <ul className="rv-list">
            <li>Led a 4-person team through agile sprints as a Full Stack Intern at Internzvalley</li>
            <li>{"Built a full-stack vehicle records & service platform with normalized relational schema design"}</li>
            <li>Optimized indexed MySQL queries for 35% faster search across 100+ legal records</li>
          </ul>
        </div>
        <div className="rv-actions">
          <Btn href={asset("Arivoli_Resume.pdf")} download className="btn btn-primary">Download Resume</Btn>
          <Btn href="mailto:arivoli42@gmail.com" className="btn btn-ghost">Email Me</Btn>
        </div>
        <div className="rv-links">
          <a href="https://www.linkedin.com/in/arivoli-sankar-5345a52a1/" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a href="https://github.com/arivoli42" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </div>
  );
}
