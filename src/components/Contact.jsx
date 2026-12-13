import { useEffect, useRef, useState } from "react";

const emailAddress = "gomathiperumal418@gmail.com";

export default function Contact() {
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      showToast("Email address copied to clipboard.");
    } catch {
      let copied = false;
      try {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = emailAddress;
        temporaryInput.setAttribute("readonly", "");
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";
        document.body.append(temporaryInput);
        try {
          temporaryInput.select();
          copied = document.execCommand("copy");
        } finally {
          temporaryInput.remove();
        }
      } catch {
        copied = false;
      }
      showToast(
        copied
          ? "Email address copied to clipboard."
          : "Copy failed — use the email link instead.",
      );
    }
  };

  return (
    <>
      <section
        className="contact-section"
        id="contact"
        aria-labelledby="contact-title"
      >
        <div className="contact-glow" aria-hidden="true" />
        <div className="container contact-container">
          <div className="contact-heading reveal">
            <p className="eyebrow">
              <span className="eyebrow-line" /> HAVE SOMETHING IN MIND?
            </p>
            <h2 id="contact-title">
              Let’s make
              <br />
              <span>it happen.</span>
            </h2>
            <p>
              Have an opportunity, collaboration idea or project in mind? Feel
              free to connect with me.
            </p>
            <a
              className="button button-primary contact-cta"
              href={`mailto:${emailAddress}`}
            >
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="contact-details reveal">
            <div className="contact-detail">
              <span className="contact-label">NAME</span>
              <span className="contact-value">Gomati Perumal</span>
            </div>
            <div className="contact-detail">
              <span className="contact-label">EMAIL</span>
              <a href={`mailto:${emailAddress}`}>{emailAddress}</a>
              <button
                type="button"
                className="copy-email"
                aria-label="Copy email address"
                onClick={copyEmail}
              >
                COPY <span aria-hidden="true">▢</span>
              </button>
            </div>
            <div className="contact-detail">
              <span className="contact-label">PHONE</span>
              <a href="tel:+919360067661">+91 93600 67661</a>
              <span className="detail-arrow" aria-hidden="true">
                ↗
              </span>
            </div>
            <div className="contact-detail">
              <span className="contact-label">ELSEWHERE</span>
              <div className="contact-social-links">
                <a
                  href="https://github.com/gomathiperumal"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a
                  href="https://linkedin.com/in/gomathi-perumal-9b423a3b9"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className={`toast${toast ? " is-visible" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
