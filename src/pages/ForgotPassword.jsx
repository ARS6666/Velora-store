import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import "../styles/auth.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    // Frontend demo only: no email is actually sent.
    setSubmitted(true);
    setError("");
  };

  return (
    <main className="vl-auth-page vl-auth-forgot">
      <div className="vl-auth-visual">
        <img
          src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1400&q=85"
          alt="Fashion editorial"
        />
        <div className="vl-auth-visual-overlay">
          <span>THE DETAILS MATTER</span>
          <h2>Good style is always worth finding again.</h2>
        </div>
      </div>

      <div className="vl-auth-content">
        <div className="vl-auth-form-wrap">
          {submitted ? (
            <div className="vl-auth-success">
              <div className="vl-auth-success-icon">
                <CheckCircle2 size={30} />
              </div>
              <span className="vl-auth-eyebrow">REQUEST RECEIVED</span>
              <h1>Check your inbox.</h1>
              <p className="vl-auth-description">
                If this were a live store, password reset instructions would be
                sent to <strong>{email}</strong>.
              </p>
              <Link to="/login" className="vl-auth-submit vl-auth-submit-link">
                Back to Sign In <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <>
              <span className="vl-auth-eyebrow">ACCOUNT RECOVERY</span>
              <h1>Forgot password?</h1>
              <p className="vl-auth-description">
                It happens. Enter your email address and we'll help you get
                back into your account.
              </p>

              <form className="vl-auth-form" onSubmit={handleSubmit}>
                <label htmlFor="forgot-email">Email address</label>
                <div className="vl-auth-input">
                  <Mail size={18} />
                  <input
                    id="forgot-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    autoComplete="email"
                    required
                  />
                </div>

                {error && <p className="vl-auth-error">{error}</p>}

                <button type="submit" className="vl-auth-submit">
                  Reset Password <ArrowRight size={17} />
                </button>
              </form>

              <Link to="/login" className="vl-auth-back">
                <ArrowLeft size={16} /> Back to Sign In
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default ForgotPassword;