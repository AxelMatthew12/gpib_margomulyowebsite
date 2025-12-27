import React from "react";
import { Typography } from "@material-tailwind/react";
import useRevealonScroll from "@/widgets/layout/useRevealonScroll";

export default function HeroSection() {
  const titleRef = useRevealonScroll({ threshold: 0.35, repeat: true });
  const verseRef = useRevealonScroll({ threshold: 0.35, repeat: true });

  return (
    <div className="relative flex h-screen content-center items-center justify-center pt-16 pb-32">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <iframe
          className="absolute top-1/2 left-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2"
          src="https://www.youtube.com/embed/ol5OWICKnsU?autoplay=1&mute=1&controls=0&showinfo=0&modestbranding=1&rel=0&playsinline=1&loop=1&playlist=ol5OWICKnsU"
          title="YouTube video background"
          frameBorder="0"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>

      <div className="absolute inset-0 bg-black/70" />

      <div className="max-w-8xl container relative mx-auto">
        <div className="flex flex-wrap items-center">
          <div className="ml-auto mr-auto w-full px-8 text-center lg:w-8/12">
            <Typography
              ref={titleRef}
              variant="h1"
              color="white"
              className="mb-6 font-black reveal"
            >
              GPIB Margo Mulyo Batu
            </Typography>

            <Typography
              ref={verseRef}
              variant="lead"
              color="white"
              className="opacity-80 reveal reveal-delay-200"
            >
              "Aku ini, TUHAN, telah memanggil engkau untuk maksud penyelamatan,
              telah memegang tanganmu; Aku telah membentuk engkau dan memberi
              engkau menjadi perjanjian bagi umat manusia, menjadi terang untuk
              bangsa-bangsa"
              <br />
              <span className="font-semibold opacity-90">Yesaya 42:5-7</span>
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
}
