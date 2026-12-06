import { useCallback, useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import Header from './components/Header';
import PageShell from './components/PageShell';
import PageRail from './components/PageRail';
import RecruiterModal from './components/RecruiterModal';
import { usePageSlider } from './hooks/usePageSlider';

import Hero from './pages/Hero';
import Metrics from './pages/Metrics';
import About from './pages/About';
import Internships from './pages/Internships';
import Work from './pages/Work';
import Education from './pages/Education';
import Contact from './pages/Contact';

// `base` is the delay (ms) before a page's first staggered reveal: pages with a headline
// wait for it (400), the contact card has none (220), the hero animates on load (0).
const PAGES = [
  { id: 'page-hero', label: 'Hero', Component: Hero, base: 0 },
  { id: 'page-metrics', label: 'Impact', Component: Metrics, base: 400 },
  { id: 'page-about', label: 'About', Component: About, base: 400 },
  { id: 'page-experience', label: 'Internships', Component: Internships, base: 400 },
  { id: 'page-work', label: 'Work', Component: Work, base: 400 },
  { id: 'page-education', label: 'Education', Component: Education, base: 400 },
  { id: 'page-contact', label: 'Contact', Component: Contact, base: 220 },
];
const LAST = PAGES.length - 1;

export default function App() {
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [sweeping, setSweeping] = useState(false);

  // paging pauses while the recruiter modal is open
  const { current, states, revealed, sweepKey, goTo, registerPage } = usePageSlider(PAGES.length, recruiterOpen);

  const openRecruiter = useCallback(() => setRecruiterOpen(true), []);
  const closeRecruiter = useCallback(() => setRecruiterOpen(false), []);

  // brief colour sweep across the screen on every page change
  useEffect(() => {
    if (!sweepKey) return undefined;
    setSweeping(true);
    const t = setTimeout(() => setSweeping(false), 850);
    return () => clearTimeout(t);
  }, [sweepKey]);

  const onLast = current === LAST;

  return (
    <>
      <Preloader />
      <div id="transitionSweep" className={sweeping ? 'sweep-active' : undefined} />

      <RecruiterModal open={recruiterOpen} onClose={closeRecruiter} />

      <a className="float-mail" href="mailto:arivoli42@gmail.com" aria-label="Email Arivoli">
        <span className="ring"></span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      </a>

      <Header current={current} goTo={goTo} onRecruiter={openRecruiter} />

      <div id="pagesContainer">
        <div id="pagesTrack">
          {PAGES.map(({ id, label, Component, base }, i) => (
            <PageShell
              key={id}
              index={i}
              id={id}
              label={label}
              state={states[i]}
              base={base}
              revealed={revealed[i]}
              goTo={goTo}
              registerPage={registerPage}
            >
              <Component />
            </PageShell>
          ))}
        </div>
      </div>

      <div className={`page-nav-cue${onLast ? ' hidden' : ''}`} id="pageCue" aria-hidden="true" onClick={() => goTo(current + 1)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>

      <button className={`back-top${onLast ? ' show' : ''}`} id="backTop" aria-label="Back to top" onClick={() => goTo(0)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>

      <PageRail pages={PAGES} current={current} goTo={goTo} />
    </>
  );
}
