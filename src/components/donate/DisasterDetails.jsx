import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDisasters } from "../../services/disasterService";

import DonateHero from "./DonateHero";
import DonationAmounts from "./DonationAmounts";
import DonationForm from "./DonationForm";
import WhyDonate from "./WhyDonate";

const DisasterDetails = () => {
  const { id } = useParams(); // id from URL
  const [disaster, setDisaster] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedAmount, setSelectedAmount] = useState(null);

  useEffect(() => {
    setLoading(true);

    getDisasters()
      .then((disasters) => {
        const found = disasters.find(
          (d) => String(d.id) === String(id)
        );
        setDisaster(found || null);
      })
      .catch(() => setDisaster(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="text-center mt-5">Loading...</p>;
  }

  if (!disaster) {
    return (
      <p className="text-center mt-5 text-danger">
        Disaster not found
      </p>
    );
  }

  return (
    <>
      <DonateHero disaster={disaster} />
      <WhyDonate />
      <DonationAmounts onSelectAmount={setSelectedAmount} />
      <DonationForm
        selectedAmount={selectedAmount}
        disaster={disaster}
      />
    </>
  );
};

export default DisasterDetails;
