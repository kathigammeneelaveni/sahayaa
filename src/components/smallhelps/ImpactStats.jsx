const ImpactStats = () => {
  return (
    <section className="py-5 bg-white">
      <div className="container text-center">

        <h2 className="fw-bold mb-4">Our Impact</h2>

        <div className="row">

          <div className="col-md-3">
            <h3 className="text-primary fw-bold">1200+</h3>
            <p>Students Helped</p>
          </div>

          <div className="col-md-3">
            <h3 className="text-success fw-bold">350+</h3>
            <p>Legal Cases</p>
          </div>

          <div className="col-md-3">
            <h3 className="text-warning fw-bold">500+</h3>
            <p>Career Mentorships</p>
          </div>

          <div className="col-md-3">
            <h3 className="text-danger fw-bold">200+</h3>
            <p>Medical Supports</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ImpactStats;