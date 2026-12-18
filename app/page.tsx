import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import MissionSection from "@/components/sections/MissionSection";
import PoweredBySection from "@/components/sections/PoweredBySection";
import GallerySection from "@/components/sections/GallerySection";
import RosterSection from "@/components/sections/RosterSection";
import StaffSection from "@/components/sections/StaffSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <RosterSection />
      <StaffSection />
      <PoweredBySection />
      <GallerySection />
      <ContactSection />
    </>
  );
}
