import AboutSection from "../components/sections/home/AboutSection";
import ArchitectureMarquee from "../components/sections/home/ArchitectureMarquee";
import AwardsSection from "../components/sections/home/AwardsSection";
import BlogSection from "../components/sections/home/BlogSection";
import HeroSection from "../components/sections/home/HeroSection";
import PortfolioSection from "../components/sections/home/PortfolioSection";
import ServicesSection from "../components/sections/home/ServicesSection";
import TestimonialSection from "../components/sections/home/TestimonialSection";

const Homepage: React.FC = () => {
  return (
    <>
      <main>
        <HeroSection />
        <AboutSection />
        <PortfolioSection />
        <ServicesSection />
        <AwardsSection />
        <TestimonialSection />
        <ArchitectureMarquee />
        <BlogSection />
      </main>
    </>
  );
};

export default Homepage;
