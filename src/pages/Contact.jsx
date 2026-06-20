import showroomImg from "../assets/images/logo.jpg";
import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact-page">

      <div className="container">

        <div className="contact-header">
          <h1>Contact BikeHub</h1>
          <p>
            Get in touch with our showroom team.
            We're here to help you choose your
            perfect ride.
          </p>
        </div>

        <div className="contact-grid">

          {/* Left Side */}
          <div className="contact-card">

            <h2>Send Message</h2>

            <form className="contact-form">

              <input
                type="text"
                placeholder="Full Name"
              />

              <input
                type="email"
                placeholder="Email Address"
              />

              <input
                type="tel"
                placeholder="Phone Number"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
              />

              <button>
                Send Message
              </button>

            </form>

          </div>

          {/* Right Side */}
          <div className="contact-card">

            <h2>Showroom Details</h2>

            <div className="contact-info">
              <p>📍 Hyderabad, Telangana</p>
              <p>📞 +91 9876543210</p>
              <p>📧 support@bikehub.com</p>
              <p>🕒 Mon-Sat: 9 AM - 8 PM</p>
            </div>

            <img
              src={showroomImg}
              alt="Showroom"
              className="showroom-image"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;