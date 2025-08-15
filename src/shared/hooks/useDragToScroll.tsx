import { useEffect, useRef } from 'react';

export const useDragToScroll = (
  scrollRef: React.RefObject<HTMLElement | null>
) => {
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) return;

    let isDown = false;
    let startX: number;
    let scrollLeft: number;

    const preventClick = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDown = true;
      isDraggingRef.current = false;
      element.classList.add('active');
      startX = e.pageX - element.offsetLeft;
      scrollLeft = element.scrollLeft;
      element.addEventListener('click', preventClick, { capture: true });
    };

    const handleMouseLeave = () => {
      isDown = false;
      element.classList.remove('active');
      element.removeEventListener('click', preventClick, { capture: true });
    };

    const handleMouseUp = () => {
      isDown = false;
      element.classList.remove('active');
      setTimeout(() => {
        element.removeEventListener('click', preventClick, { capture: true });
      }, 0);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - element.offsetLeft;
      const walk = x - startX;

      if (Math.abs(walk) > 5) {
        isDraggingRef.current = true;
      }

      element.scrollLeft = scrollLeft - walk * 2;
    };

    element.addEventListener('mousedown', handleMouseDown as EventListener);
    element.addEventListener('mouseleave', handleMouseLeave as EventListener);
    element.addEventListener('mouseup', handleMouseUp as EventListener);
    element.addEventListener('mousemove', handleMouseMove as EventListener);

    return () => {
      element.removeEventListener(
        'mousedown',
        handleMouseDown as EventListener
      );
      element.removeEventListener(
        'mouseleave',
        handleMouseLeave as EventListener
      );
      element.removeEventListener('mouseup', handleMouseUp as EventListener);
      element.removeEventListener(
        'mousemove',
        handleMouseMove as EventListener
      );
      element.removeEventListener('click', preventClick, { capture: true });
    };
  }, [scrollRef]);
};
