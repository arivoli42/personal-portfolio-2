import { useRef } from 'react';
import { Btn } from '../components/motion';
import { usePage } from '../components/PageContext';
import { asset } from '../utils/asset';

/** Portrait that tilts toward the cursor (pointer devices only). */
function PhotoFrame() {
  const frame = useRef(null);
  const fine = () => window.matchMedia('(pointer: fine)').matches;

  const onMove = (e) => {
    if (!fine()) return;
    const r = frame.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    frame.current.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  };
  const onLeave = () => { frame.current.style.transform = 'rotateY(0deg) rotateX(0deg)'; };

  return (
    <div className="photo-frame" id="photoFrame" ref={frame} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="photo-media">
        <img src={asset('image.jpeg')} alt="Arivoli S" />
        <div className="duotone-overlay"></div>
      </div>
      <div className="photo-badge">
        <span className="dot"></span>
        Open to opportunities
      </div>
    </div>
  );
}

export default function Hero() {
  const { goTo } = usePage();
  return (
    <>
      <div className="hero-grain"></div>
      <div className="page-inner">
        <div className="wrap hero-inner">
          <div className="hero-grid">
            <div>
              <div className="eyebrow">Coimbatore, Tamil Nadu — Available for opportunities</div>
              <h1 className="hero-name">Arivoli S</h1>
              <div className="hero-role-wrap">
                <span className="hero-role">Software Engineer</span>
                <svg className="mark-underline" viewBox="0 0 300 20" preserveAspectRatio="none">
                  <path d="M2,12 C60,18 140,4 298,10" />
                </svg>
              </div>
              <p className="hero-sub">{"B.Tech Artificial Intelligence & Data Science student who builds scalable web apps with React, Node.js and Java — then measures whether they actually got faster. Two internships in, still counting the percentages."}</p>
              <div className="hero-actions">
                <Btn href="#work" className="btn btn-primary" onClick={(e) => { e.preventDefault(); goTo(4); }}>
                  {"View my work "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </Btn>
                <Btn href={asset("Arivoli_Resume.pdf")} download className="btn btn-ghost">
                  {"Download resume "}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 3v12m0 0l4-4m-4 4l-4-4M4 21h16" />
                  </svg>
                </Btn>
              </div>
            </div>
            <div className="hero-photo">
              <PhotoFrame />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
