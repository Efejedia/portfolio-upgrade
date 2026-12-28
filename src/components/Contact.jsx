
import { useState } from "react";
import { contactItems, CONTACT_API } from "../data";
import { magnet, tilt } from "../hooks";
import { Reveal, SectionHeader } from "./ui";

const labels = {
  idle: [
    <span key="a">Send Message</span>,
    <i key="b" className="fas fa-paper-plane"></i>,
  ],
  sending: [
    <i key="a" className="fas fa-spinner fa-spin"></i>,
    " Sending...",
  ],
  sent: [
    <i key="a" className="fas fa-check"></i>,
    " Message Sent!",
  ],
  error: [
    <i key="a" className="fas fa-triangle-exclamation"></i>,
    " Failed, try again",
  ],
};

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e) {
    e.preventDefault();

    const form = e.currentTarget;

    if (status === "sending") return;

    setStatus("sending");
    setFeedback("");

    try {
      const response = await fetch(CONTACT_API, {
        method: "POST",
        body: new FormData(form),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to send your message."
        );
      }

      form.reset();
      setStatus("sent");
      setFeedback("Thanks! Your message has been sent successfully.");
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus("error");
      setFeedback(
        error.message || "Something went wrong. Please try again."
      );
    }

    setTimeout(() => {
      setStatus("idle");
      setFeedback("");
    }, 4000);
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <SectionHeader n="04" title="Let's Work Together" />

        <div className="contact-content">
          <div className="contact-info">
            <h3>Get In Touch</h3>

            <p>
              I'm always interested in new opportunities and exciting
              projects. Whether you have a question or just want to say
              hi, feel free to reach out!
            </p>

            <div className="contact-items">
              {contactItems.map(([icon, label, value]) => (
                <Reveal
                  className="contact-item"
                  key={label}
                  {...tilt}
                >
                  <div className="contact-icon">
                    <i className={icon}></i>
                  </div>

                  <div className="contact-details">
                    <span className="contact-label">{label}</span>
                    <span className="contact-value">{value}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="contact-form">
            <form className="form" onSubmit={onSubmit}>
              <div className="form-group">
                <input
                  type="text"
                  name="full_name"
                  className="form-input"
                  placeholder="Your Name"
                  autoComplete="name"
                  required
                />
                <label className="form-label">Name</label>
              </div>

              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  placeholder="Your Email"
                  autoComplete="email"
                  required
                />
                <label className="form-label">Email</label>
              </div>

              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  className="form-input"
                  placeholder="Subject"
                />
                <label className="form-label">Subject</label>
              </div>

              <div className="form-group">
                <textarea
                  name="details"
                  className="form-input"
                  placeholder="Your Message"
                  rows="5"
                  required
                ></textarea>
                <label className="form-label">Message</label>
              </div>

              {feedback && (
                <p
                  className={`contact-feedback ${status}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === "sending"}
                style={
                  status === "sent"
                    ? { background: "var(--secondary-color)" }
                    : undefined
                }
                {...magnet}
              >
                {labels[status]}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
