import { useSyncExternalStore } from 'react';

const tablet = '(min-width: 768px)';
const desktop = '(min-width: 1440px)';

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(tablet), window.matchMedia(desktop)];
  queries.forEach((query) => query.addEventListener('change', onChange));

  return () => {
    queries.forEach((query) => query.removeEventListener('change', onChange));
  };
}

function getPageSize() {
  if (window.matchMedia(desktop).matches) return 12;
  if (window.matchMedia(tablet).matches) return 9;
  return 6;
}

export function useAuthorsPageSize() {
  return useSyncExternalStore(subscribe, getPageSize, () => undefined);
}
