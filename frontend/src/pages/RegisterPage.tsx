import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../api/auth.api";
import "../styles/login_register.css";

export function RegisterPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await register({ email, password });
      navigate("/login");
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Error al registrarse");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login_bg">
      <div className="bg_opacity">
        <div className="text-center">
         <Link to="#" className="text-center">
            <img
              className="img-fluid w-50 d-block d-sm-none mx-auto logo"
              src="https://ftp.mathilde-ads.com/343-582e2218dff2ab22d5f68b6ade134537.webp"
              alt="pokestorelgsus"
            />
            <img
              className="img-fluid w-25 d-none d-sm-block mx-auto logo"
              src="https://ftp.mathilde-ads.com/343-582e2218dff2ab22d5f68b6ade134537.webp"
              alt="pokestorelgsus"
            />
          </Link>
        </div>
        <div className="container mt-5 bg_login w-75" style={{ maxWidth: 420 }}>
          <h2 className="mb-3 text-white">Register  </h2>
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label text-white">Email</label>
              <input
                className="form-control"
                type="email"
                value={email}
                placeholder="Enter your email"
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-white">Password</label>
              <input
                className="form-control"
                type="password"
                value={password}
                placeholder="Enter your password"
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="new-password"
              />
              <div className="form-text">Minimum 6 characters recommended</div>
            </div>

            <button className="btn btn-success w-100" disabled={loading}>
              {loading ? "Creating..." : "Create account"}
            </button>
          </form>

          <p className="mt-3 text-white">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
