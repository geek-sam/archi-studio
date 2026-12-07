import CTASection from "../components/sections/about/CTASection";
import ServicesSection from "../components/sections/home/ServicesSection";
import ServicePageHero from "../components/sections/service/ServicePageHero";

const ServicePage: React.FC = () => {
  return (
    <>
      <main>
        <ServicePageHero />
        <ServicesSection />
        <CTASection />
      </main>
    </>
  );
};

export default ServicePage;
