import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react";
import "../styles/auth.css";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem("velora-user") || "null"
    );

    if (
      existingUser &&
      existingUser.email.toLowerCase() === form.email.trim().toLowerCase()
    ) {
      setError("An account with this email already exists. Please sign in.");
      return;
    }

    const newUser = {
      ...form,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
    };

    localStorage.setItem("velora-user", JSON.stringify(newUser));
    localStorage.setItem("velora-auth", "true");

    navigate("/account");
  };

  return (
    <main className="vl-auth-page vl-auth-register">
      <div className="vl-auth-visual">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85"
          alt="VELORA fashion editorial"
        />
        <div className="vl-auth-visual-overlay">
          <span>YOUR STYLE JOURNEY</span>
          <h2>A considered wardrobe starts here.</h2>
          <p>Create an account and make every detail yours.</p>
        </div>
      </div>

      <div className="vl-auth-content">
        <div className="vl-auth-form-wrap">
          <span className="vl-auth-eyebrow">JOIN VELORA</span>
          <h1>Create account.</h1>
          <p className="vl-auth-description">
            Sign up to enjoy a more personal shopping experience.
          </p>

          <form className="vl-auth-form" onSubmit={handleSubmit}>
            <div className="vl-auth-two-fields">
              <div>
                <label htmlFor="register-first-name">First name</label>
                <div className="vl-auth-input">
                  <UserRound size={18} />
                  <input
                    id="register-first-name"
                    name="firstName"
                    placeholder="First name"
                    value={form.firstName}
                    onChange={handleChange}
                    autoComplete="given-name"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="register-last-name">Last name</label>
                <div className="vl-auth-input">
                  <input
                    id="register-last-name"
                    name="lastName"
                    placeholder="Last name"
                    value={form.lastName}
                    onChange={handleChange}
                    autoComplete="family-name"
                    required
                  />
                </div>
              </div>
            </div>

            <label htmlFor="register-email">Email address</label>
            <div className="vl-auth-input">
              <Mail size={18} />
              <input
                id="register-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                autoComplete="email"
                required
              />
            </div>

            <label htmlFor="register-password">Password</label>
            <div className="vl-auth-input">
              <LockKeyhole size={18} />
              <input
                id="register-password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="At least 6 characters"
                value={form.password}
                onChange={handleChange}
                autoComplete="new-password"
                minLength={6}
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
              Create Account <ArrowRight size={17} />
            </button>
          </form>

          <p className="vl-auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>

          <p className="vl-auth-demo-note">
            By creating an account, you agree to our Terms & Privacy Policy.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;