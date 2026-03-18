import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Do you want to log out?");

    if (!confirmLogout) return;

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);           // ✅ ADD THIS LINE
    navigate("/login");
  };



  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top py-3">
      <div className="container">

        <Link className="navbar-brand fw-bold text-primary fs-3" to="/">
          Sahayaa
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">

          <ul className="navbar-nav mx-auto gap-4">
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/donate">
                Donate
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-medium" to="/how-it-works">
                How It Works
              </Link>
            </li>
          </ul>

          {/* RIGHT SIDE */}
          <div className="d-flex gap-2 align-items-center">

            {user ? (
              <>
                {/* PROFILE BUTTON */}
                <Link
                  to="/profile"
                  className="btn btn-outline-primary rounded-pill px-4"
                >
                  {user.username}
                </Link>

                {/* LOGOUT BUTTON */}
                <button
                  onClick={handleLogout}
                  className="btn btn-danger rounded-pill px-4"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn btn-outline-primary rounded-pill px-4"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn btn-primary rounded-pill px-4"
                >
                  Register
                </Link>
              </>
            )}

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
