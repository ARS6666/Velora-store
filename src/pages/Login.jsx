import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("velora-user") || "null");

    if (
      savedUser &&
      savedUser.email.toLowerCase() === form.email.trim().toLowerCase() &&
      savedUser.password === form.password
    ) {
      localStorage.setItem("velora-auth", "true");
      navigate("/account");
      return;
    }

    // Demo login: allows testing without registering first.
    const demoUser = {
      firstName: "Alex",
      lastName: "Morgan",
      email: form.email.trim(),
      password: form.password,
    };

    localStorage.setItem("velora-user", JSON.stringify(demoUser));
    localStorage.setItem("velora-auth", "true");
    navigate("/account");
  };

  return (
    <main className="vl-auth-page">
      <div className="vl-auth-visual">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85"
          alt="VELORA fashion collection"
        />
        <div className="vl-auth-visual-overlay">
          <span>THE VELORA EXPERIENCE</span>
          <h2>Style is a way to say who you are.</h2>
          <p>Discover pieces that feel unmistakably you.</p>
        </div>
      </div>

      <div className="vl-auth-content">
        <div className="vl-auth-form-wrap">
          <span className="vl-auth-eyebrow">WELCOME BACK</span>
          <h1>Sign in.</h1>
          <p className="vl-auth-description">
            Enter your details to access your VELORA account.
          </p>

          <form className="vl-auth-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email address</label>
            <div className="vl-auth-input">
              <Mail size={18} />
              <input
                id="login-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <div className="vl-auth-label-row">
              <label htmlFor="login-password">Password</label>
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <div className="vl-auth-input">
              <LockKeyhole size={18} />
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="vl-auth-eye"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {error && <p className="vl-auth-error">{error}</p>}

            <button type="submit" className="vl-auth-submit">
              Sign In <ArrowRight size={17} />
            </button>
          </form>

          <p className="vl-auth-switch">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>

          <p className="vl-auth-demo-note">
            Demo experience — authentication is stored locally in your browser.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;