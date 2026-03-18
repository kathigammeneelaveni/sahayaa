import Hero from "../components/home/Hero";
import DisasterSection from "../components/home/DisasterSection";
import SmallHelpsSection from "../components/home/SmallHelpsSection";
import CausesSection from "../components/home/CausesSection";
import HowItWorks from "../components/home/HowItWorks";
import CTA from "../components/home/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <DisasterSection />
      <SmallHelpsSection />
      <HowItWorks />
      <CTA />
    </>
  );
};

export default Home;
