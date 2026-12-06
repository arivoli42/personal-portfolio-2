import { createContext, useContext } from 'react';

// Each page shares: whether its entrance animation has been triggered,
// the base delay for its staggered reveals, and the slider's goTo().
export const PageContext = createContext({ revealed: false, base: 0, goTo: () => {} });
export const usePage = () => useContext(PageContext);
