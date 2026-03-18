import DonateHero from "../components/donate/DonateHero";
import DonationAmounts from "../components/donate/DonationAmounts";
import DonationForm from "../components/donate/DonationForm";
import WhyDonate from "../components/donate/WhyDonate";

const Donate = () => {
  return (
    <>
      <DonateHero />
      <DonationAmounts />
      <DonationForm />
      <WhyDonate />
    </>
  );
};

export default Donate;
