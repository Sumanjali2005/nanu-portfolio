
import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const SERVICE_ID = "service_0f16ifp";
  const TEMPLATE_ID = "template_elskgcw";
  const PUBLIC_KEY = "dVcPkCmmIvaexLVy3";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        e.target,
        { publicKey: PUBLIC_KEY }
      );

      setStatus("Message sent successfully! Thank you for contacting me.");
      e.target.reset();
    } catch (error) {
      console.error("Email sending failed:", error);
      setStatus("Sorry, your message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p className="contact-description">
            I'm always open to discussing new opportunities, projects,
            collaborations, or just having a conversation about technology.
          </p>

          <div className="contact-details">

            <div className="contact-item">
              <div className="contact-icon">📧</div>
              <div>
                <h3>Email</h3>
                <a href="mailto:Sumanjalinanu2005@gmail.com">
                  Sumanjalinanu2005@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📱</div>
              <div>
                <h3>Phone</h3>
                <a href="tel:+919121688149">
                  +91 9121688149
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div>
                <h3>Location</h3>
                <a
                  href="https://maps.app.goo.gl/xZHZs7wiuEfV8yj29"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chennai - Kolkata Hwy,
                  <br />
                  Chillakur, Andhra Pradesh 524412
                </a>
              </div>
            </div>

          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send Me a Message</h2>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="from_name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="from_email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="Enter subject"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                placeholder="Write your message..."
                required
              />
            </div>

            <button
              type="submit"
              className="contact-button"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send Message 🚀"}
            </button>

            {status && (
              <p className="contact-status" role="status">
                {status}
              </p>
            )}

          </form>
        </div>

      </div>
    </section>
  );
}

export default Contact;
