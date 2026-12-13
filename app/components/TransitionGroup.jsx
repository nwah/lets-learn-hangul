import React, { createContext, useEffect, useRef } from 'react';

// True for children rendered with their TransitionGroup's first render
// ("appearing"), false for children added later ("entering").
export const AppearContext = createContext(true);

// Stand-in for the old react-addons-transition-group. Children animate
// themselves in from componentDidMount, reading AppearContext; none of them ever
// animated out, so a child that leaves is simply removed.
export default function TransitionGroup({ children, className }) {
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; }, []);

  return (
    <AppearContext value={!mounted.current}>
      <span className={className}>{children}</span>
    </AppearContext>
  );
}

