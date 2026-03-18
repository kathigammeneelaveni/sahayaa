import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDisasters } from "../../services/disasterService";

const UrgentDisasters = () => {
  const [disasters, setDisasters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    getDisasters()
      .then((data) => {
        console.log("Fetched disasters:", data);
        setDisasters(data || []);
      })
      .catch((err) => {
        console.error("Error fetching disasters:", err);
        setDisasters([]);
      });
  }, []);

  return (
    <section className="py-5">
      <div className="container">
        <h3 className="fw-bold mb-4">🚨 Urgent Disaster Relief</h3>

        <div className="row g-4">

          {disasters.length === 0 && (
            <p className="text-muted text-center">
              No active disasters right now.
            </p>
          )}

          {disasters.map((d) => {

            // ✅ CORRECT for your Strapi response format
            const imageUrl = d?.image?.[0]?.url;

            return (
              <div className="col-md-4" key={d.id}>
                <div className="card h-100 shadow-sm">

                  {/* Image */}
                  <img
                    src={
                      imageUrl
                        ? `http://localhost:1337${imageUrl}`
                        : "https://via.placeholder.com/400x200?text=No+Image"
                    }
                    className="card-img-top"
                    alt={d?.title || "Disaster"}
                    style={{ height: "200px", objectFit: "cover" }}
                  />

                  <div className="card-body d-flex flex-column">

                    {/* Urgency */}
                    <span className="badge bg-danger mb-2 align-self-start">
                      {d?.urgency || "Emergency"}
                    </span>

                    {/* Title */}
                    <h5 className="fw-bold">
                      {d?.title}
                    </h5>

                    {/* Description */}
                    <p className="text-muted flex-grow-1">
                      {d?.shortDescription}
                    </p>

                    {/* Button */}
                    <button
                      onClick={() => navigate(`/disaster/${d.id}`)}
                      className="btn btn-danger w-100 mt-auto"
                    >
                      Donate Now
                    </button>

                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default UrgentDisasters;
