import { useHelps } from "../../hooks/useHelps";
import {
  FaBook,
  FaBalanceScale,
  FaBriefcase,
  FaHeartbeat,
  FaLaptop,
  FaGraduationCap
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const iconMap = {
  book: <FaBook size={32} className="text-primary mb-3" />,
  balance: <FaBalanceScale size={32} className="text-warning mb-3" />,
  briefcase: <FaBriefcase size={32} className="text-success mb-3" />,
  heart: <FaHeartbeat size={32} className="text-danger mb-3" />,
  laptop: <FaLaptop size={32} className="text-dark mb-3" />,
  graduation: <FaGraduationCap size={32} className="text-info mb-3" />,
};

const SmallHelpsList = () => {
  const helps = useHelps();
  const navigate = useNavigate();

  return (
    <section className="container py-5">
      <div className="text-center mb-3">
        <h2 className="fw-bold">Popular Ways to Help</h2>
        <p className="text-muted">
          These are some of the many volunteer opportunities available on Sahayaa.
        </p>
      </div>

      <div className="row g-4 mt-3">
        {helps.map((h) => {
          const item = h.attributes || h;

          return (
            <div className="col-md-6 col-lg-3" key={h.id}>
              <div className="card help-card h-100 shadow-sm border-0 text-center">

                <div className="card-body">

                  {iconMap[item.icon]}

                  <h5 className="fw-bold">{item.title}</h5>

                  <p className="text-muted small">{item.description}</p>

                  <button
                    className="btn btn-success rounded-pill w-100"
                    onClick={() => navigate("/help-requests")}
                  >
                    Help Now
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

export default SmallHelpsList;