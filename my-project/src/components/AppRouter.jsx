import { useCallback, useEffect, useState } from 'react';
import { RouterContext, useAppRouter } from '../hooks/useAppRouter';

function normalizePath(rawPath) {
  const pathnameOnly = (rawPath || '/').split('?')[0].split('#')[0].toLowerCase();
  if (pathnameOnly === '/index.html' || pathnameOnly === '') return '/';
  return pathnameOnly;
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    if (!to) return;
    if (to.startsWith('http') || to.startsWith('mailto:') || to.startsWith('#')) {
      window.location.href = to;
      return;
    }
    const nextPath = normalizePath(to);
    if (nextPath !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', to);
    }
    setPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function AppLink({ href, onClick, children, ...rest }) {
  const { navigate } = useAppRouter();

  const handleClick = (event) => {
    if (onClick) onClick(event);
    if (
      event.defaultPrevented
      || event.button !== 0
      || event.metaKey
      || event.altKey
      || event.ctrlKey
      || event.shiftKey
      || rest.target === '_blank'
      || !href
      || href.startsWith('http')
      || href.startsWith('mailto:')
      || href.startsWith('#')
    ) {
      return;
    }
    event.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
