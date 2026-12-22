import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import loginHero from "../../assets/images/login-hero.jpg";
import "./login.css";
import { Link } from 'react-router-dom';
import Logo from '../../assets/images/logo.svg';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("https://blogify-oquvchi.vercel.app/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login, password }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.token) {
        throw new Error(data.message || "Login or password is incorrect.");
      }

      window.localStorage.setItem("blogify_token", data.token);
      navigate(location.state?.from || "/admin", { replace: true });
    } catch (requestError) {
      setError(requestError.message || "Unable to sign in. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <div className="login-card">
          <img src={Logo} alt="Blogify" />

          <div className="login-heading">
            <Link to="/" className="back-to-home">Back to Home</Link>
            <h2>Welcome Back</h2>
            <span>Enter your credentials to access your account</span>
          </div>
          <form onSubmit={handleSubmit} className="login-form">
            <label htmlFor="login">Username</label>
            <input id="login" name="login" value={login} onChange={(event) => setLogin(event.target.value)} placeholder="Enter your username" autoComplete="username" required />

            <div className="login-form__label-row">
              <label htmlFor="password">Password</label>
              <a href="#forgot-password">Forgot password?</a>
            </div>
            <input id="password" name="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" autoComplete="current-password" required />

            {error && <p className="login-error" role="alert">{error}</p>}
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Logging in…" : "Login"}
            </button>
          </form>
        </div>
      </section>

      <section className="login-visual" aria-label="Writing and ideas">
        <img src={loginHero} alt="Person writing in a notebook" />
      </section>
    </main>
  );
}

export default Login;
