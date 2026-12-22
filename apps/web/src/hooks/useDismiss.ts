import { RefObject, useEffect, useRef } from 'react';

// While open, calls onClose on a press outside of the element or on Escape
const useDismiss = (
  element: RefObject<HTMLElement | null>,
  isOpen: boolean,
  onClose: () => void
) => {
  const latest = useRef(onClose);
  useEffect(() => {
    latest.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return;
    // Not "click": dragging a slider and letting go outside also ends in one
    const onPointerDown = (e: PointerEvent) => {
      if (!element.current?.contains(e.target as Node)) latest.current();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') latest.current();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [element, isOpen]);
};

export default useDismiss;
