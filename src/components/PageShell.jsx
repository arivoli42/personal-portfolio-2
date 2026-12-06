import { PageContext } from './PageContext';

const STATE_CLASS = {
  idle: '',
  active: ' is-active',
  'enter-bottom': ' is-enter-from-bottom',
  'enter-top': ' is-enter-from-top',
  'leaving-up': ' is-leaving-up',
  'leaving-down': ' is-leaving-down',
};

/** One full-screen page: applies the transition class for its current state. */
export default function PageShell({ index, id, label, state, base, revealed, goTo, registerPage, children }) {
  return (
    <section
      ref={(el) => registerPage(index, el)}
      className={`page${STATE_CLASS[state]}`}
      id={id}
      data-label={label}
      style={state.startsWith('enter') ? { visibility: 'visible' } : undefined}
    >
      <PageContext.Provider value={{ revealed, base, goTo }}>{children}</PageContext.Provider>
    </section>
  );
}
