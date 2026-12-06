import { useCallback, useEffect, useRef, useState } from 'react';

const TRANSITION_MS = 950;   // matches the 0.8s CSS slide plus a safety margin
const REVEAL_DELAY_MS = 520; // text starts animating once the page has mostly settled
const WHEEL_COOLDOWN = 900;

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));

/**
 * Full-page vertical slider. Each page has a state that maps to a CSS class:
 *   idle | active | enter-bottom | enter-top | leaving-up | leaving-down
 * `blocked` lets overlays (e.g. the recruiter modal) pause wheel/touch/keyboard paging.
 */
export function usePageSlider(count, blocked = false) {
  const [current, setCurrent] = useState(0);
  const [states, setStates] = useState(() => Array.from({ length: count }, (_, i) => (i === 0 ? 'active' : 'idle')));
  const [revealed, setRevealed] = useState(() => Array(count).fill(false));
  const [sweepKey, setSweepKey] = useState(0);

  const currentRef = useRef(0);
  const animating = useRef(false);
  const lastWheel = useRef(0);
  const pageEls = useRef([]);
  const blockedRef = useRef(blocked);
  blockedRef.current = blocked;

  const registerPage = useCallback((index, el) => { pageEls.current[index] = el; }, []);

  const goTo = useCallback((target) => {
    const index = clamp(target, 0, count - 1);
    const outgoing = currentRef.current;
    if (index === outgoing || animating.current) return;

    const down = index > outgoing;
    animating.current = true;
    currentRef.current = index;
    setCurrent(index);
    setSweepKey((k) => k + 1);

    // 1) park the incoming page just off-screen (no transition), keep the outgoing one visible
    setStates((prev) => prev.map((_, i) => {
      if (i === outgoing) return 'active';
      if (i === index) return down ? 'enter-bottom' : 'enter-top';
      return 'idle';
    }));

    // 2) two frames later, let both pages animate: outgoing leaves, incoming becomes active
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setStates((prev) => prev.map((s, i) => {
        if (i === outgoing) return down ? 'leaving-up' : 'leaving-down';
        if (i === index) return 'active';
        return s;
      }));
    }));

    // 3) headline + content stagger in
    setTimeout(() => setRevealed((prev) => prev.map((r, i) => (i === index ? true : r))), REVEAL_DELAY_MS);

    // 4) clean up the page that left
    setTimeout(() => {
      setStates((prev) => prev.map((s, i) => (i === outgoing ? 'idle' : s)));
      setRevealed((prev) => prev.map((r, i) => (i === outgoing ? false : r)));
      animating.current = false;
    }, TRANSITION_MS);
  }, [count]);

  // Wheel / touch / keyboard paging. Scroll inside a tall page first, then change page at its edge.
  useEffect(() => {
    const inner = () => pageEls.current[currentRef.current]?.querySelector('.page-inner');
    const edges = () => {
      const el = inner();
      if (!el) return { atTop: true, atBottom: true };
      return {
        atTop: el.scrollTop <= 1,
        atBottom: el.scrollTop + el.clientHeight >= el.scrollHeight - 1,
      };
    };

    const onWheel = (e) => {
      if (blockedRef.current) return;
      if (Math.abs(e.deltaY) < 6) return;
      const { atTop, atBottom } = edges();
      const now = Date.now();
      if (e.deltaY > 0 && atBottom) {
        e.preventDefault();
        if (now - lastWheel.current < WHEEL_COOLDOWN) return;
        lastWheel.current = now;
        goTo(currentRef.current + 1);
      } else if (e.deltaY < 0 && atTop) {
        e.preventDefault();
        if (now - lastWheel.current < WHEEL_COOLDOWN) return;
        lastWheel.current = now;
        goTo(currentRef.current - 1);
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e) => { touchStartY = e.touches[0].clientY; };
    const onTouchEnd = (e) => {
      if (blockedRef.current) return;
      const diff = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diff) < 60) return;
      const { atTop, atBottom } = edges();
      if (diff > 0 && atBottom) goTo(currentRef.current + 1);
      else if (diff < 0 && atTop) goTo(currentRef.current - 1);
    };

    const onKey = (e) => {
      if (blockedRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goTo(currentRef.current + 1); }
      if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(currentRef.current - 1); }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
    };
  }, [goTo]);

  return { current, states, revealed, sweepKey, goTo, registerPage };
}
