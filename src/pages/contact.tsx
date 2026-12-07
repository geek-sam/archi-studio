import ContactPageHero from "../components/sections/contact/ContactPageHero";
import ContactSection from "../components/sections/contact/ContactSection";

const ContactPage: React.FC = () => {
  return (
    <>
      <main>
        <ContactPageHero />
        <ContactSection />
      </main>
    </>
  );
};

export default ContactPage;
