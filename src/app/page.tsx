import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import VisiMisiSection from "@/components/sections/VisiMisiSection";
import DepartemenPreview from "@/components/sections/DepartemenPreview";
import LatestBlogSection from "@/components/sections/LatestBlogSection";


export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <VisiMisiSection />
      <DepartemenPreview />
      <LatestBlogSection />
    </>
  );
}
