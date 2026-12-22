import { useEffect, useRef } from 'react';

const isTyping = (element: Element) =>
  element.matches(
    'textarea, select, [contenteditable="true"], ' +
      'input:not([type="range"]):not([type="checkbox"])'
  );

// Runs the handler when one of the keys is pressed anywhere on the page
const useShortcut = (keys: string[], handler: () => void) => {
  const latest = useRef({ keys, handler });
  useEffect(() => {
    latest.current = { keys, handler };
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!latest.current.keys.includes(e.key.toLowerCase())) return;

      const target = e.target instanceof Element ? e.target : document.body;
      if (isTyping(target)) return;
      // Space already activates the focused control
      if (e.key === ' ') {
        if (target.matches('button, a, input')) return;
        e.preventDefault();
      }
      latest.current.handler();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
};

export default useShortcut;
