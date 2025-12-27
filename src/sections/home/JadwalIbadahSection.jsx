import React from "react";
import { Typography } from "@material-tailwind/react";
import { jadwalIbadah } from "@/data/jadwalIbadah-data";
import useRevealOnScroll from "@/widgets/layout/useRevealonScroll";
import JadwalDayCard from "@/components/home/JadwalDayCard";

export default function JadwalIbadahSection() {
  const smallRef = useRevealOnScroll({ threshold: 0.25, repeat: true });
  const titleRef = useRevealOnScroll({ threshold: 0.25, repeat: true });
  const descRef = useRevealOnScroll({ threshold: 0.25, repeat: true });

  return (
    <section className="px-4 pt-20 pb-24 bg-white">
      <div className="container mx-auto">
        <div className="mx-auto max-w-4xl text-center">
          <Typography
            ref={smallRef}
            variant="small"
            className="reveal mb-3 font-semibold uppercase tracking-wider text-blue-gray-900/80"
          >
            Informasi Jemaat
          </Typography>

          <Typography
            ref={titleRef}
            variant="h2"
            className="reveal mb-6 font-black text-blue-gray-900 drop-shadow-[0_10px_22px_rgba(0,0,0,0.10)]"
          >
            Jadwal Ibadah
          </Typography>

          <Typography
            ref={descRef}
            className="reveal reveal-delay-200 text-lg leading-relaxed text-blue-gray-500"
          >
            Berikut jadwal ibadah dan pelayan firman. Silakan hadir tepat waktu dan mempersiapkan diri
            dalam doa.
          </Typography>
        </div>

        <div className="mt-14 space-y-10">
          {jadwalIbadah.map((day, idx) => (
            <JadwalDayCard key={idx} day={day} />
          ))}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-blue-gray-500">
          Catatan: Jadwal dapat berubah sesuai kebutuhan pelayanan. Informasi terbaru akan diumumkan melalui warta jemaat.
        </p>
      </div>
    </section>
  );
}
