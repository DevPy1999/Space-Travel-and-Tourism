'use client';

import {useEffect} from 'react';

let warmingStarted = false;

export function DevRouteWarmer({routes}:{routes:string[]}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development' || warmingStarted) return;

    warmingStarted = true;
    const routesToWarm = routes.filter(route => route !== window.location.pathname);

    void Promise.allSettled(
      routesToWarm.map(route => fetch(route, {
        cache: 'no-store',
        credentials: 'same-origin',
        headers: {'X-Route-Warmup': '1'},
      })),
    );
  }, [routes]);

  return null;
}
