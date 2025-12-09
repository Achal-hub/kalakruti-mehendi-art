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
  const ref = useRef();

  return (
    <motion.div
      className="services"
      variants={variants}
      initial="initial"
      animate="animate" // ✅ don't depend on useInView
      ref={ref}
    >
      <motion.div className="textContainer" variants={variants}>
        <p>
          We focus on helping you master Mehendi <br /> step by step and turn
          creativity into a real skill
        </p>
        <hr />
      </motion.div>

      <motion.div className="titleContainer" variants={variants}>
        <div className="title">
          <img src="/tutorial.avif" alt="Mehendi tutorial" />
          <h1>
            <motion.b whileHover={{ color: "#f97316" }}>Learn</motion.b> From
            Experts
          </h1>
        </div>
        <div className="title">
          <h1>
            <motion.b whileHover={{ color: "#f97316" }}>and </motion.b>
            Become Master.
          </h1>
          <button className="servicesMainButton">OUR SERVICES</button>
        </div>
      </motion.div>

      <motion.div className="listContainer" variants={variants}>
        <motion.div className="serviceCard" whileHover={{ scale: 1.03, y: -4 }}>
          <h2 className="serviceCardTitle">Online Classes</h2>
          <p className="serviceCardText">
            Learn Mehendi from home with live interactive sessions, recorded
            lessons, and step-by-step pattern guidance from professional
            artists.
          </p>
          <button className="serviceCardButton">Explore</button>
        </motion.div>

        <motion.div className="serviceCard" whileHover={{ scale: 1.03, y: -4 }}>
          <h2 className="serviceCardTitle">Offline Classes</h2>
          <p className="serviceCardText">
            Get hands-on training in a classroom environment with real practice,
            personal correction, and direct expert supervision.
          </p>
          <button className="serviceCardButton">Explore</button>
        </motion.div>

        <motion.div className="serviceCard" whileHover={{ scale: 1.03, y: -4 }}>
          <h2 className="serviceCardTitle">Mentorship Program</h2>
          <p className="serviceCardText">
            One-to-one mentorship to refine your skills, build a professional
            portfolio, and learn how to grow as a Mehendi artist.
          </p>
          <button className="serviceCardButton">Explore</button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Services;
