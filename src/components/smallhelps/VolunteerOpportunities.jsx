import { useEffect, useState } from "react";
import { getHelps } from "../../services/helpService";

const VolunteerOpportunities = () => {
  const [helps, setHelps] = useState([]);

  useEffect(() => {
    getHelps().then(setHelps);
  }, []);

  return (
    <section className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bold">Volunteer Opportunities</h1>
        <p className="text-muted">
          Explore all the ways you can contribute your time and skills through Sahayaa.
        </p>
      </div>

      <div className="row g-4">

        {helps.map((h) => {
          const item = h.attributes || h;

          return (
            <div className="col-md-6 col-lg-4" key={h.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">

                  <h5 className="fw-bold">{item.title}</h5>

                  <p className="text-muted small flex-grow-1">
                    {item.description}
                  </p>

                  <button className="btn btn-success rounded-pill w-100">
                    Volunteer
                  </button>

                </div>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default VolunteerOpportunities;
