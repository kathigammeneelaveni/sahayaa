import { useEffect, useState } from "react";
import { getVolunteerSection } from "../../services/volunteerSectionService";
import { useNavigate } from "react-router-dom";

const BecomeVolunteer = () => {
  const [section, setSection] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getVolunteerSection().then(setSection);
  }, []);

  if (!section) return null;

  const data = section.attributes || section;

  return (
    <section className="py-5 text-center"
      style={{
        background: "linear-gradient(120deg,#fdfbfb,#ebedee)"
      }}
    >
      <div className="container">

        <h3 className="fw-bold">
          {data.heading}
        </h3>

        <p className="text-muted mt-2">
          {data.description}
        </p>

        <button
          className="btn btn-primary rounded-pill px-5 mt-3 shadow"
          onClick={() => navigate(data.buttonLink)}
        >
          🚀 {data.buttonText}
        </button>

      </div>
    </section>
  );
};

export default BecomeVolunteer;
