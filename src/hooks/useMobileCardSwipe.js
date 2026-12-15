import { useRef, useState } from 'react';

/**
 * Enables smooth horizontal pointer/touch drag and trackpad sliding for mobile cards
 * (active below the 960px breakpoint so desktop layouts remain untouched).
 */
export function useMobileCardSwipe({ onPrev, onNext, threshold = 32 }) {
  const startRef = useRef(null);
  const wheelLockRef = useRef(0);

  const [dragX, setDragX] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [slideDir, setSlideDir] = useState(1);

  const resetDrag = () => {
    startRef.current = null;
    setDragX(0);
    setIsSwiping(false);
  };

  const onPointerDown = (e) => {
    if (window.innerWidth > 960) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('a, button')) return;

    startRef.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      lockedHorizontal: false,
    };
  };

  const onPointerMove = (e) => {
    const start = startRef.current;
    if (!start || e.pointerId !== start.id) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (!start.lockedHorizontal) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        start.lockedHorizontal = true;
        setIsSwiping(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore if capture is unsupported
        }
      } else if (Math.abs(dy) > 14 && Math.abs(dy) > Math.abs(dx)) {
        // User is scrolling vertically; release horizontal tracking
        startRef.current = null;
        return;
      } else {
        return;
      }
    }

    setDragX(Math.max(-96, Math.min(96, dx * 0.7)));
  };

  const onPointerUp = (e) => {
    const start = startRef.current;
    if (!start || e.pointerId !== start.id) {
      resetDrag();
      return;
    }

    const dx = e.clientX - start.x;
    const didLock = start.lockedHorizontal;

    if (didLock) {
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }

    resetDrag();

    if (didLock && Math.abs(dx) >= threshold) {
      if (dx < 0) {
        setSlideDir(1);
        onNext();
      } else {
        setSlideDir(-1);
        onPrev();
      }
    }
  };

  const onWheel = (e) => {
    if (window.innerWidth > 960) return;
    if (Math.abs(e.deltaX) > 28 && Math.abs(e.deltaX) > Math.abs(e.deltaY) * 1.2) {
      const now = Date.now();
      if (now - wheelLockRef.current < 420) return;
      wheelLockRef.current = now;
      if (e.deltaX > 0) {
        setSlideDir(1);
        onNext();
      } else {
        setSlideDir(-1);
        onPrev();
      }
    }
  };

  return {
    dragX,
    isSwiping,
    slideDir,
    setSlideDir,
    swipeHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: resetDrag,
      onWheel,
    },
  };
}
