import { useEffect, useState } from 'react';

/** مسار حالي مبني على الهاش — بدون مكتبات إضافية */
export function useRoute() {
  const [route, setRoute] = useState<string>(() => window.location.hash.replace(/^#/, '') || '/');

  useEffect(() => {
    const onChange = () => setRoute(window.location.hash.replace(/^#/, '') || '/');
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [route]);

  return route;
}

export function go(path: string) {
  window.location.hash = path.startsWith('#') ? path : '#' + path;
}
