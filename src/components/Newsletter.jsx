import { ArrowRight } from "lucide-react";
import "../styles/newsletter.css";

function Newsletter() {
  return (
    <section className="vl-newsletter">

      <div className="vl-newsletter-inner">

        <span className="vl-section-eyebrow">
          STAY IN THE LOOP
        </span>

        <h2>Something worth opening.</h2>

        <p>
          Join our newsletter for new collections,
          exclusive offers and thoughtful inspiration.
        </p>

        <form
          className="vl-newsletter-form"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="email"
            placeholder="Your email address"
            aria-label="Your email address"
            required
          />

          <button type="submit" aria-label="Subscribe">
            <ArrowRight size={19} />
          </button>
        </form>

        <span className="vl-newsletter-note">
          BY SUBSCRIBING, YOU AGREE TO OUR PRIVACY POLICY.
        </span>

      </div>

    </section>
  );
}

export default Newsletter;