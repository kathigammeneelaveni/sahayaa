import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/auth/local`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        identifier: email,
                        password: password,
                    }),
                }
            );

            const data = await res.json();

            if (!res.ok) {
                throw new Error("Invalid email or password");
            }

            // ✅ Save login session
            localStorage.setItem("token", data.jwt);
            localStorage.setItem("user", JSON.stringify(data.user));

            // ✅ Navigate to Home page
            navigate("/");

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="vh-100 d-flex align-items-start overflow-hidden"
            style={{ backgroundColor: "#f9fbff", paddingTop: "50px" }}
        >
            <div className="container">
                <div className="row align-items-center">

                    {/* Left Side */}
                    <div className="col-md-6 d-none d-md-block">
                        <h1 className="fw-bold text-primary display-4 mb-3">
                            Welcome back to Sahayaa
                        </h1>
                        <p className="lead text-muted">
                            Login to donate, request help, and track your impact.
                        </p>
                    </div>

                    {/* Right Side */}
                    <div className="col-md-6">
                        <div
                            className="bg-white p-4 p-md-5 rounded-4 shadow-lg"
                            style={{ maxWidth: "420px", margin: "0 auto" }}
                        >
                            <h3 className="fw-bold mb-4 text-center">
                                Login
                            </h3>

                            {error && (
                                <div className="alert alert-danger py-2">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleLogin}>
                                <div className="mb-3">
                                    <label className="form-label">Email</label>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 py-2"
                                    disabled={loading}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>
                            </form>

                            <p className="text-center mt-4 text-muted">
                                Don’t have an account?{" "}
                                <a href="/register" className="text-decoration-none">
                                    Register
                                </a>
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Login;
