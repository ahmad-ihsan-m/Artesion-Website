import Hero from "@/components/home/Hero";
import HomeFeatureShowcase from "@/components/home/HomeFeatureShowcase";
import HomeDepartmentGallery from "@/components/home/HomeDepartmentGallery";
import LatestBlogSection from "@/components/sections/LatestBlogSection";
import { getPublishedPosts, getOrgStats } from "@/lib/db";

export const revalidate = 300; // 5-minute ISR cache

export default async function HomePage() {
  const [posts, stats] = await Promise.all([
    getPublishedPosts({ limit: 3 }),
    getOrgStats(),
  ]);

  return (
    <>
      <Hero stats={stats} />
      <HomeFeatureShowcase />
      <HomeDepartmentGallery />
      <LatestBlogSection posts={posts} />
    </>
  );
}
