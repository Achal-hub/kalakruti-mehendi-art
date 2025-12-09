// src/components/footer/Footer.jsx
import "./footer.scss";

import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";

const Footer = () => {
  const phoneNumber = "919638151818";
  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    "Hello, I want to know more about your Mehendi services."
  )}`;
  const instagramLink =
    "https://www.instagram.com/invites/contact/?igsh=1f8lc648i4jf3&utm_content=kjbpo9d"; // change this
  const email = "kalakruti.mehendi@gmail.com";
  const phoneDisplay = "96381 51818";
  const phoneTel = "tel:+919638151818";

  return (
    <footer className="mk-footer" id="contact">
      <div className="mk-footer-inner">
        {/* Left section */}
        <div className="mk-footer-brand">
          <h2 className="mk-footer-title">Contact Us</h2>
          <p className="mk-footer-text">
            Have a question about courses, bridal bookings or products? Reach
            out to us anytime.
          </p>
        </div>

        {/* ✅ SAME UI AS BEFORE — ONLY ICONS REPLACED */}
        <div className="mk-footer-contacts">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mk-contact-card"
          >
            <WhatsAppIcon className="mk-contact-icon whatsapp" />
            <div className="mk-contact-content">
              <span className="mk-contact-label">WhatsApp</span>
              <span className="mk-contact-value">Chat with us</span>
            </div>
          </a>

          <a
            href={instagramLink}
            target="_blank"
            rel="noreferrer"
            className="mk-contact-card"
          >
            <InstagramIcon className="mk-contact-icon instagram" />
            <div className="mk-contact-content">
              <span className="mk-contact-label">Instagram</span>
              <span className="mk-contact-value">@kalakrutimehendiart</span>
            </div>
          </a>

          <a href={`mailto:${email}`} className="mk-contact-card">
            <EmailIcon className="mk-contact-icon email" />
            <div className="mk-contact-content">
              <span className="mk-contact-label">Email</span>
              <span className="mk-contact-value">{email}</span>
            </div>
          </a>

          <a href={phoneTel} className="mk-contact-card">
            <PhoneIcon className="mk-contact-icon phone" />
            <div className="mk-contact-content">
              <span className="mk-contact-label">Call Us</span>
              <span className="mk-contact-value">{phoneDisplay}</span>
            </div>
          </a>
        </div>
      </div>

      <div className="mk-footer-bottom">
        <span>
          © {new Date().getFullYear()} Kalakruti Mehendi. All rights reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
