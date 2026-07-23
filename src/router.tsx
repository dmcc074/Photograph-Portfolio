import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Route = 'home' | 'about' | 'work' | 'contact';

const routeFromPath = (): Route => {
  const p = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (p === 'about' || p === 'work' || p === 'contact') return p;
  return 'home';
};

const pathFor = (r: Route) => (r === 'home' ? '/' : `/${r}`);

interface RouterCtx {
  route: Route;
  navigate: (r: Route) => void;
  hrefFor: (r: Route) => string;
}

const Ctx = createContext<RouterCtx>({
  route: 'home',
  navigate: () => {},
  hrefFor: pathFor,
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(routeFromPath);

  useEffect(() => {
    const onPop = () => setRoute(routeFromPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = (r: Route) => {
    const target = pathFor(r);
    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
    }
    setRoute(r);
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  };

  return (
    <Ctx.Provider value={{ route, navigate, hrefFor: pathFor }}>
      {children}
    </Ctx.Provider>
  );
}

export const useRoute = () => useContext(Ctx);
export type { Route };
