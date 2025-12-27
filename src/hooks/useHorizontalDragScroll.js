import React from "react";

export default function useHorizontalDragScroll() {
  const ref = React.useRef(null);
  const state = React.useRef({
    isDown: false,
    startX: 0,
    scrollLeftStart: 0,
  });

  const onWheel = React.useCallback((e) => {
    const el = ref.current;
    if (!el) return;

    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }, []);

  const onMouseDown = React.useCallback((e) => {
    const el = ref.current;
    if (!el) return;

    state.current.isDown = true;
    state.current.startX = e.pageX - el.offsetLeft;
    state.current.scrollLeftStart = el.scrollLeft;
  }, []);

  const onMouseLeave = React.useCallback(() => {
    state.current.isDown = false;
  }, []);

  const onMouseUp = React.useCallback(() => {
    state.current.isDown = false;
  }, []);

  const onMouseMove = React.useCallback((e) => {
    const el = ref.current;
    if (!el || !state.current.isDown) return;

    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - state.current.startX) * 1.5;
    el.scrollLeft = state.current.scrollLeftStart - walk;
  }, []);

  return { ref, onWheel, onMouseDown, onMouseLeave, onMouseUp, onMouseMove };
}
