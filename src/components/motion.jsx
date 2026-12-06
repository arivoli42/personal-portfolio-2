import { Fragment, useEffect, useRef, useState } from 'react';
import { usePage } from './PageContext';

/** Fades/slides its children in once the page has settled. `i` is the stagger order. */
export function Reveal({ i = 0, as: Tag = 'div', className = '', style, children, ...rest }) {
  const { revealed, base } = usePage();
  const merged = revealed ? { transitionDelay: `${base + i * 80}ms`, ...style } : style;
  return (
    <Tag className={`${className} reveal${revealed ? ' in' : ''}`.trim()} style={merged} {...rest}>
      {children}
    </Tag>
  );
}

/** Eyebrow + headline whose words rise out of a mask one after another. */
export function SectionHead({ i = 0, eyebrow, title, style }) {
  const { revealed } = usePage();
  const words = title.split(' ').filter(Boolean);
  return (
    <Reveal i={i} className="section-head" style={style}>
      <div
        className={`eyebrow${revealed ? ' text-pop' : ''}`}
        style={revealed ? { transitionDelay: '0ms' } : undefined}
      >
        {eyebrow}
      </div>
      <h2
        className={revealed ? 'text-pop' : undefined}
        style={revealed ? { transitionDelay: '90ms' } : undefined}
      >
        {words.map((word, wi) => (
          <Fragment key={wi}>
            {wi > 0 && ' '}
            <span className="word-mask">
              <span
                className={`word-inner${revealed ? ' word-in' : ''}`}
                style={revealed ? { transitionDelay: `${140 + wi * 55}ms` } : undefined}
              >
                {word}
              </span>
            </span>
          </Fragment>
        ))}
      </h2>
    </Reveal>
  );
}

/** Counts from 0 to `to` the first time its page is revealed. */
export function CountUp({ to, suffix = '' }) {
  const { revealed } = usePage();
  const [value, setValue] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (!revealed || done.current) return undefined;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / 1400, 1);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
      else done.current = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [revealed, to]);

  return <div className="metric-num">{value}{suffix}</div>;
}

/** Link/button that gently follows the cursor on devices with a fine pointer. */
export function Btn({ className = '', children, ...props }) {
  const ref = useRef(null);
  const finePointer = () => window.matchMedia('(pointer: fine)').matches;

  const onMove = (e) => {
    if (!finePointer()) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    ref.current.style.transform = `translate(${x * 0.22}px, ${y * 0.35 - 3}px)`;
  };
  const onLeave = () => { ref.current.style.transform = ''; };

  return (
    <a ref={ref} className={className} onMouseMove={onMove} onMouseLeave={onLeave} {...props}>
      {children}
    </a>
  );
}
