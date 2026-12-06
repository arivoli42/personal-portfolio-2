import { useEffect, useState } from 'react';

const SHEETS = 4;
const REST_ROTATIONS = [-2.4, 1.8, -1.3, 0.7];
const LEAVE_TRANSFORMS = [
  'translate(-65%, -15%) rotate(-16deg)',
  'translate(68%, -10%) rotate(14deg)',
  'translate(-45%, 85%) rotate(-10deg)',
  'translate(55%, 90%) rotate(11deg)',
];

/** Ink-fill wordmark + percentage, then four paper sheets peel away to reveal the site. */
export default function Preloader({ onDone }) {
  const [percent, setPercent] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);
  const [left, setLeft] = useState(() => Array(SHEETS).fill(false));

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('locked');

    const finish = () => {
      root.classList.remove('locked');
      document.body.classList.add('loaded'); // releases the hero entrance animations
      setGone(true);
      onDone?.();
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return undefined;
    }

    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const duration = 1700;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = p < 1 ? 1 - Math.pow(1 - p, 2) : 1;
      setPercent(Math.round(eased * 100));
      if (p < 1) { raf = requestAnimationFrame(tick); return; }

      later(() => {
        setExiting(true);
        later(() => {
          for (let i = 0; i < SHEETS; i++) {
            later(() => setLeft((prev) => prev.map((v, j) => (j === i ? true : v))), i * 170);
          }
          later(finish, SHEETS * 170 + 850);
        }, 350);
      }, 300);
    };
    raf = requestAnimationFrame(tick);

    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, [onDone]);

  if (gone) return null;

  return (
    <>
      <div id="plStack">
        {Array.from({ length: SHEETS }, (_, i) => (
          <div
            key={i}
            className={`pl-sheet${left[i] ? ' pl-leave' : ''}`}
            style={{
              zIndex: SHEETS - i,
              transform: left[i] ? LEAVE_TRANSFORMS[i] : `rotate(${REST_ROTATIONS[i]}deg)`,
            }}
          />
        ))}
      </div>
      <div id="preloader" className={exiting ? 'pl-exit' : undefined}>
        <div className="pl-eyebrow">Portfolio loading</div>
        <div className="pl-word" aria-hidden="true">
          ARIVOLI
          <span className="pl-word-fill" style={{ clipPath: `inset(${100 - percent}% 0 0 0)` }}>ARIVOLI</span>
        </div>
        <div className="pl-meta">
          <div className="pl-tagline">Software Engineer</div>
          <div className="pl-count">{String(percent).padStart(2, '0')}%</div>
        </div>
        <div className="pl-bar"><div className="pl-bar-fill" style={{ width: `${percent}%` }} /></div>
      </div>
    </>
  );
}
