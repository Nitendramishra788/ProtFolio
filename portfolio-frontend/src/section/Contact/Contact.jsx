
import { useState } from "react";
import { sendMSG } from "../../services/contactService";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await sendMSG(formData);

      setStatus({
        type: "success",
        message: response.message || "Message sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (err) {
      console.error("Contact message error:", err);

      setStatus({
        type: "error",
        message:
          err.response?.data?.message ||
          "Unable to send your message. Please try again.",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="engineering-contact" id="contact">

      {/* HUD Corners */}
      <span className="contact-corner contact-corner--tl" />
      <span className="contact-corner contact-corner--tr" />
      <span className="contact-corner contact-corner--bl" />
      <span className="contact-corner contact-corner--br" />

      {/* Header */}
      <div className="contact-header">

        <div className="contact-header__label">
          <span className="contact-header__dot" />
          CONTACT / COMMUNICATION
        </div>

        <div className="contact-header__status">
          <span />
          CHANNEL OPEN
        </div>

      </div>

      {/* Main */}
      <div className="contact-main">

        {/* Information */}
        <div className="contact-info">

          <span className="contact-eyebrow">
            ESTABLISH CONNECTION
          </span>

          <h2 className="contact-title">
            LET'S BUILD
            <span>SOMETHING.</span>
          </h2>

          <p className="contact-description">
            Have a project, idea, or opportunity in mind?
            Send a transmission and let's turn the concept
            into something real.
          </p>

          {/* Contact Data */}
          <div className="contact-data">

            <div className="contact-data__item">
              <span className="contact-data__label">
                EMAIL
              </span>

              <span className="contact-data__value">
                nitendramishra788@gmail.com
              </span>
            </div>

            <div className="contact-data__item">
              <span className="contact-data__label">
                LOCATION
              </span>

              <span className="contact-data__value">
                INDIA
              </span>
            </div>

            <div className="contact-data__item">
              <span className="contact-data__label">
                STATUS
              </span>

              <span className="contact-data__value contact-data__value--online">
                AVAILABLE FOR PROJECTS
              </span>
            </div>

          </div>

          {/* Social Links */}
          <div className="contact-socials">

            <a
              href="https://github.com/Nitendramishra788"
              className="contact-social"
              target="_blank"
              rel="noopener noreferrer"
            >
              GITHUB ↗
            </a>

            <a
              href="https://www.linkedin.com/in/nitendra-mishra-7ab21237b/"
              className="contact-social"
              target="_blank"
              rel="noopener noreferrer"
            >
              LINKEDIN ↗
            </a>

          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-terminal">

          <div className="contact-terminal__header">
            <span>
              TRANSMISSION TERMINAL
            </span>

            <span>
              SECURE_CHANNEL
            </span>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="contact-field">
              <label htmlFor="contact-name">
                IDENTIFICATION / NAME
              </label>

              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-email">
                COMMUNICATION / EMAIL
              </label>

              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-field">
              <label htmlFor="contact-message">
                TRANSMISSION / MESSAGE
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Enter your message"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            {/* API Feedback */}
            {status.message && (
              <p
                className={
                  status.type === "success"
                    ? "contact-success"
                    : "contact-error"
                }
                role="status"
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              <span>
                {loading ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
              </span>

              <span>↗</span>
            </button>

          </form>

        </div>

      </div>

      {/* Footer */}
      <div className="contact-footer">

        <span>CHANNEL // CONTACT</span>
        <span>CONNECTION // READY</span>
        <span>ENDPOINT // ACTIVE</span>

      </div>

      {/* Scanline */}
      <div className="contact-scanline" />

    </section>
  );
}

export default Contact;
