import HeroSectionAbout from "@/components/sections/HeroSectionAbout";
import StorySection from "@/components/sections/StorySection";
import StatsSection from "@/components/sections/StatsSection";
import FoundationsSection from "@/components/sections/FoundationsSection";
import LeadershipSection from "@/components/sections/LeadershipSection";

export const metadata = {
  title: "About Us | LuxNest",
  description: "Our legacy of excellence in curated luxury travel since 2012.",
};

export default function AboutPage() {
  return (
    <main>
      {/* <Navbar /> */}
      <HeroSectionAbout />
      <StorySection />
      <StatsSection />
      <FoundationsSection />
      <LeadershipSection />
      {/* <Footer /> */}
    </main>
  );
}