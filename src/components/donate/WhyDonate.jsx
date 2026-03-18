import { FaHandHoldingHeart, FaBolt, FaShieldAlt } from "react-icons/fa";

const WhyDonate = () => {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        {/* Section Heading */}
        <div className="text-center mb-5">
          <h3 className="fw-bold text-primary">Why Donate Through Sahayaa?</h3>
          <p className="text-muted mt-2">
            We ensure your help reaches the right people at the right time.
          </p>
        </div>

        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-md-4">
            <div className="why-card h-100 p-4 text-center">
              <div className="icon-wrapper mb-3">
                <FaHandHoldingHeart size={32} />
              </div>
              <h5 className="fw-bold">100% Transparent</h5>
              <p className="text-muted">
                Every donation is tracked and utilized with full transparency.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-md-4">
            <div className="why-card h-100 p-4 text-center">
              <div className="icon-wrapper mb-3">
                <FaBolt size={32} />
              </div>
              <h5 className="fw-bold">Rapid Response</h5>
              <p className="text-muted">
                Immediate aid delivery during disasters and emergencies.
              </p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-md-4">
            <div className="why-card h-100 p-4 text-center">
              <div className="icon-wrapper mb-3">
                <FaShieldAlt size={32} />
              </div>
              <h5 className="fw-bold">Trusted Network</h5>
              <p className="text-muted">
                Collaborating with verified NGOs and certified volunteers.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyDonate;
