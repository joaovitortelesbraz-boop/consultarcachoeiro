import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

const OVERLAY_MS = 420;

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

export function PageTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;

    window.scrollTo(0, 0);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setTransitioning(true);
    const timeout = setTimeout(() => setTransitioning(false), OVERLAY_MS);
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  return (
    <>
      {transitioning && (
        <div className="page-transition" aria-hidden="true">
          <span className="page-transition__shape page-transition__shape--navy" />
          <span className="page-transition__shape page-transition__shape--orange-a" />
          <span className="page-transition__shape page-transition__shape--orange-b" />
        </div>
      )}
      <div key={location.pathname} className="page-enter">
        {children}
      </div>
    </>
  );
}
