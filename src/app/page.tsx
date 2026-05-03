import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import VisiMisiSection from "@/components/sections/VisiMisiSection";
import DepartemenPreview from "@/components/sections/DepartemenPreview";
import LatestBlogSection from "@/components/sections/LatestBlogSection";
import { getPublishedPosts, getDepartments, getOrgStats } from "@/lib/db";

export const revalidate = 300; // 5-minute ISR cache

export default async function HomePage() {
  const [posts, departments, stats] = await Promise.all([
    getPublishedPosts({ limit: 3 }),
    getDepartments(),
    getOrgStats(),
  ]);

  return (
    <>
      <HeroSection stats={stats} />
      <AboutSection />
      <VisiMisiSection />
      <DepartemenPreview departments={departments} />
      <LatestBlogSection posts={posts} />
    </>
  );
}
