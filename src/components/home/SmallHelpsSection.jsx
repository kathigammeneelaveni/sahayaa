import { useNavigate } from "react-router-dom";

const SmallHelpsSection = () => {
  const navigate = useNavigate();

  return (
    <section className="container my-5">
      <h2 className="fw-bold mb-4">❤️ Small Helps, Big Impact</h2>

      <div className="row">
        {[
          "Free Tuition for Students",
          "Free Legal Assistance",
          "Career Guidance",
          "Medical Support",
        ].map((item, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h6 className="fw-bold">{item}</h6>

                <button
                  className="btn btn-success mt-3 w-100"
                  onClick={() => navigate("/small-helps")}
                >
                  Help Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SmallHelpsSection;
