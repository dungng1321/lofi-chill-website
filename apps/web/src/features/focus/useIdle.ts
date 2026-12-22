import { useEffect, useState } from 'react';

const IDLE_MS = 5000;

// True after a few seconds without any mouse, touch or keyboard activity
const useIdle = (enabled: boolean) => {
  const [isIdle, setIsIdle] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    let timeout: ReturnType<typeof setTimeout>;
    const wake = () => {
      setIsIdle(false);
      clearTimeout(timeout);
      timeout = setTimeout(() => setIsIdle(true), IDLE_MS);
    };
    // Touches wake on the final click, not on the first contact: otherwise
    // the same tap would also press the control that reappears under it
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') wake();
    };

    wake();
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('click', wake);
    window.addEventListener('keydown', wake);
    window.addEventListener('input', wake);
    return () => {
      clearTimeout(timeout);
      setIsIdle(false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', wake);
      window.removeEventListener('keydown', wake);
      window.removeEventListener('input', wake);
    };
  }, [enabled]);

  return isIdle;
};

export default useIdle;
