import { useEffect, useLayoutEffect, useRef } from 'react';

/** Vertical dot rail on the right edge with a glowing runner that follows the current page. */
export default function PageRail({ pages, current, goTo }) {
  const runner = useRef(null);
  const items = useRef([]);

  const moveRunner = () => {
    const item = items.current[current];
    if (item && runner.current) runner.current.style.top = `${item.offsetTop + item.offsetHeight / 2}px`;
  };

  useLayoutEffect(moveRunner, [current]);
  useEffect(() => {
    window.addEventListener('resize', moveRunner);
    return () => window.removeEventListener('resize', moveRunner);
  });

  return (
    <div className="page-index" id="pageIndex">
      <div className="page-index-runner" ref={runner} />
      {pages.map((p, i) => (
        <button
          key={p.id}
          ref={(el) => { items.current[i] = el; }}
          className={`page-index-item${i === current ? ' active' : ''}`}
          data-label={p.label}
          aria-label={`Go to ${p.label}`}
          onClick={() => goTo(i)}
        />
      ))}
    </div>
  );
}
