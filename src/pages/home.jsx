import React from "react";
import { Footer } from "@/widgets/layout";
import HeroSection from "@/sections/home/HeroSection";
import FeaturesSection from "@/sections/home/FeaturesSection";
import VisiMisiSejarahSection from "@/sections/home/VisiMisiSejarahSection";
import JadwalIbadahSection from "@/sections/home/JadwalIbadahSection";
import PelkatSection from "@/sections/home/PelkatSection";
import ContactSection from "@/sections/home/ContactSection";
import ImageCurchSection from "@/sections/home/ImageCurchSection";
import ImageBuildingCurch from "@/sections/home/ImageBuildingCurch";

export function Home() {
  return (
    <>
      <HeroSection />

      <section className="-mt-32 bg-white px-4 pb-20">
        <div className="container mx-auto">
          <FeaturesSection />
          <VisiMisiSejarahSection />
        </div>
      </section>

      <JadwalIbadahSection />
      <PelkatSection />
      <ImageCurchSection />
      <ContactSection />

      <div className="bg-white">
        <Footer />
      </div>
    </>
  );
}
export default Home;

