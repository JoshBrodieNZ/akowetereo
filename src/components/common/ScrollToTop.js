import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// This component will scroll to top only when the pathname changes
const ScrollToTop = () => {
  const { pathname } = useLocation();
  const prevPathname = useRef(pathname);

  useEffect(() => {
    // Skip scroll to top if navigating between grammar pages (e.g. selecting a term)
    // This allows the user to browse the grammar list without losing their place
    const isGrammarNavigation = pathname.startsWith('/grammar') && prevPathname.current.startsWith('/grammar');
    
    // Update previous pathname for next change
    prevPathname.current = pathname;
    
    if (isGrammarNavigation) {
      return;
    }

    // Use setTimeout to delay the scroll to top until after the page transition
    const timeoutId = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
    
    return () => clearTimeout(timeoutId);
  }, [pathname]);

  return null;
};

export default ScrollToTop;