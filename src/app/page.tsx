import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import VisiMisiSection from "@/components/sections/VisiMisiSection";
import DepartemenPreview from "@/components/sections/DepartemenPreview";
import StrukturSection from "@/components/sections/StrukturSection";
import LatestBlogSection from "@/components/sections/LatestBlogSection";
import CTASection from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <VisiMisiSection />
      <DepartemenPreview />
      <StrukturSection />
      <LatestBlogSection />
      <CTASection />
    </>
  );
}
