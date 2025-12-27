import React from "react";
import { Typography } from "@material-tailwind/react";
import useRevealonScroll from "@/widgets/layout/useRevealonScroll";
import { teamData } from "@/data";
import PelkatCarousel from "@/components/home/PelkatCarousel";

export default function PelkatSection() {
  const smallRef = useRevealonScroll({ threshold: 0.25, repeat: true });
  const titleRef = useRevealonScroll({ threshold: 0.25, repeat: true });
  const descRef = useRevealonScroll({ threshold: 0.25, repeat: true });

  return (
    <section className="px-4 pt-20 pb-48 overflow-hidden bg-white">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <Typography
            ref={smallRef}
            variant="small"
            className="reveal mb-3 font-semibold uppercase tracking-wider text-blue-gray-900/80"
          >
            Unit Pelayanan
          </Typography>

          <Typography
            ref={titleRef}
            variant="h2"
            className="reveal mb-6 font-black text-blue-gray-900 drop-shadow-[0_10px_22px_rgba(0,0,0,0.10)]"
          >
            Pelayanan Kategorial
          </Typography>

          <Typography
            ref={descRef}
            className="reveal reveal-delay-200 text-lg leading-relaxed text-blue-gray-500"
          >
            Pelkat adalah kelompok pelayanan berdasarkan kategori usia dan peran dalam jemaat.
            Masing-masing Pelkat bertujuan untuk membina iman, mempererat persekutuan, dan
            mengembangkan pelayanan sesuai tahap hidup anggotanya.
          </Typography>
        </div>

        <div className="relative mt-20">
          <PelkatCarousel items={teamData} />

          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
