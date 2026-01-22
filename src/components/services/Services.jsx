import { useRef } from "react";
import "./services.scss";
import { motion } from "framer-motion";

const variants = {
  initial: {
    x: -500,
    y: 100,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
    },
  },
};

const Services = () => {
  const handleBookNow = () => {
    const phoneNumber = "919638151818";
    const message = encodeURIComponent(
      "Hello, I want to join mehendi classes. Please share details."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <motion.div
      className="services"
      variants={variants}
      initial="initial"
      animate="animate"
    >
      {/* INTRO */}
      <motion.div className="titleContainer" variants={variants}>
        <div className="title">
          <div>
            <h1>
              Learn Mehendi with <br />
              <motion.b whileHover={{ color: "#f97316" }}>
                Kalakruti Mehendi Art
              </motion.b>
            </h1>
            <p style={{ maxWidth: "520px", marginTop: "5px", opacity: 0.85 }}>
              Whether you are a complete beginner or an artist looking to
              upgrade your skills, this Basic to Bridal Mehendi course is
              designed to turn your passion into confidence and professionalism.
            </p>
          </div>

          <div className="imageFrame">
  <img src="https://res.cloudinary.com/dqxcpljzj/image/upload/v1769097938/mehendi/WhatsApp_Image_2026-01-22_at_7.34.45_PM_qflhr4.jpg" alt="Mehendi Class" />
</div>

        </div>
      </motion.div>

      {/* WHY LEARN */}
      <motion.div className="listContainer" variants={variants}>
        <motion.div className="serviceCard">
          <h2 className="serviceCardTitle">Why Learn With Me?</h2>
          <ul className="serviceList">
            <li>Award-Winning Artist & World Record Holder</li>
            <li>5+ Years of Professional Experience</li>
            <li>Trained 2500+ Students Across India & Abroad</li>
            <li>Easy, Friendly & Practical Teaching Style</li>
          </ul>
        </motion.div>

        {/* OFFLINE */}
        <motion.div className="serviceCard" whileHover={{ scale: 1.03, y: -4 }}>
          <h2 className="serviceCardTitle">Offline Classes</h2>
          <p className="serviceCardText">
            Learn personally with easy techniques, individual correction,
            improvement guidance, and direct expert supervision.
          </p>
          <button onClick={handleBookNow} className="serviceCardButton">Join Offline</button>
        </motion.div>

        {/* ONLINE */}
        <motion.div className="serviceCard" whileHover={{ scale: 1.03, y: -4 }}>
          <h2 className="serviceCardTitle">Online Classes (Worldwide)</h2>
          <p className="serviceCardText">
            Live interactive sessions with step-by-step guidance, class
            recordings, and access from anywhere in the world.
          </p>
          <button onClick={handleBookNow} className="serviceCardButton">Join Online</button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Services;
