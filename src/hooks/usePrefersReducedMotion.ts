import { useEffect, useMemo, useState } from 'react';

export function usePrefersReducedMotion() {
  const query = useMemo(
    () => window.matchMedia('(prefers-reduced-motion: reduce)'),
    [],
  );
  const [reduced, setReduced] = useState<boolean>(() => query.matches);

  useEffect(() => {
    const onChange = () => setReduced(query.matches);
    onChange();
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [query]);

  return reduced;
}
