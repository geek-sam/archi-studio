import AboutPageHero from "../components/sections/about/AboutPageHero";
import CTASection from "../components/sections/about/CTASection";
import PhilosophySection from "../components/sections/about/PhilosophySection";
import TeamSection from "../components/sections/about/TeamSection";
import ValuesSection from "../components/sections/about/ValuesSection";

const AboutPage: React.FC = () => {
  return (
    <>
      <main>
        <AboutPageHero />
        <PhilosophySection />
        <ValuesSection />
        <TeamSection />
        <CTASection />
      </main>
    </>
  );
};

export default AboutPage;
