import React from "react";
import { Typography } from "@material-tailwind/react";
import useHorizontalDragScroll from "@/hooks/useHorizontalDragScroll";

export default function PelkatCarousel({ items }) {
  const { ref, onWheel, onMouseDown, onMouseLeave, onMouseUp, onMouseMove } =
    useHorizontalDragScroll();

  return (
    <>
      {/* kalau kamu mau: pindahkan ini ke css global biar makin clean */}
      <style>{`
        .pelkat-scroll::-webkit-scrollbar { display: none; }
        .pelkat-scroll { -ms-overflow-style: none; scrollbar-width: none; }
        .pelkat-scroll, .pelkat-scroll * { -webkit-user-select: none; user-select: none; }
      `}</style>

      <div
        ref={ref}
        onWheel={onWheel}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        className="
          pelkat-scroll
          flex w-full max-w-full gap-6 overflow-x-auto pb-6
          snap-x snap-mandatory scroll-smooth
          cursor-grab active:cursor-grabbing
          touch-pan-x select-none
        "
      >
        {items.map(({ img, name, position }, index) => (
          <div
            key={`${name}-${index}`}
            className="
              snap-center select-none
              flex min-w-[320px] flex-col items-center
              rounded-3xl border border-blue-gray-50 bg-white
              p-8 shadow-md transition
              hover:-translate-y-1 hover:shadow-xl
            "
          >
            <img
              src={img}
              alt={name}
              draggable={false}
              className="pointer-events-none h-44 w-44 object-contain transition duration-300 hover:scale-105"
            />

            <div className="pointer-events-none">
              <Typography variant="h5" className="mt-6 font-bold text-blue-gray-900 text-center">
                {name}
              </Typography>
              <Typography className="mt-1 text-sm text-blue-gray-500 text-center">
                {position}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
