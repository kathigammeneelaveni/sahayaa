const DonateHero = ({ disaster }) => {
  return (
    <section
      className="py-5 text-center"
      style={{
        background: "linear-gradient(135deg, #e6f4f1, #fdfefe)",
      }}
    >
      <div className="container">
        <h1 className="fw-bold display-5 text-primary">
          {disaster?.title}
        </h1>
        <p className="lead mt-3 text-muted">
          {disaster?.shortDescription}
        </p>
      </div>
    </section>
  );
};

export default DonateHero;
