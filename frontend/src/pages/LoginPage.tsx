import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login } from "../api/auth.api";
import { useSessionStore } from "../store/session.store";
import "../styles/login_register.css";

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setToken = useSessionStore((s) => s.setToken);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { token } = await login({ email, password });
      setToken(token);
      navigate("/");
    } catch (err: any) {
      setError(err?.response?.data?.message ?? "Error al iniciar sesión");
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
        <div className="container mt-5 bg_login w-75 " style={{ maxWidth: 480 }}>
          <h2 className="mb-3 text-white">Login</h2>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label text-white">Email</label>
              <input
                className="form-control"
                type="email"
                placeholder="Enter your email"
                value={email}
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
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            <button className="btn btn-primary w-100" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-3 text-white">
            Don't have an account? <Link to="/register">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
