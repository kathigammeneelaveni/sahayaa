const DonationAmounts = ({ onSelectAmount }) => {
  const amounts = [500, 1000, 2000, 5000];

  return (
    <section className="py-5">
      <div className="container text-center">
        <h3 className="fw-bold mb-2">Choose Your Impact</h3>
        <p className="text-muted mb-5">
          Every contribution helps us reach someone in need
        </p>

        <div className="row g-4 justify-content-center">
          {amounts.map((amount) => (
            <div className="col-6 col-md-3" key={amount}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex flex-column justify-content-between">

                  <div>
                    <h6 className="text-muted mb-1">Donate</h6>
                    <h3 className="fw-bold text-success">₹{amount}</h3>
                    <p className="small text-muted">
                      Emergency disaster support
                    </p>
                  </div>

                  <button
                    onClick={() => onSelectAmount(amount)}
                    className="btn btn-outline-success mt-3 rounded-pill fw-semibold"
                  >
                    Select Amount
                  </button>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DonationAmounts;
