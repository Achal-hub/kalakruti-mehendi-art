import "./hero.scss";
import { motion } from "framer-motion";

const textVariants = {
  initial: {
    x: -500,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
      staggerChildren: 0.1,
    },
  },
  scrollButton: {
    opacity: 0,
    y: 10,
    transition: {
      duration: 2,
      repeat: Infinity,
    },
  },
};

const sliderVariants = {
  initial: {
    x: 0,
  },
  animate: {
    x: "-220%",
    transition: {
      repeat: Infinity,
      repeatType: "mirror",
      duration: 20,
    },
  },
};

const Hero = () => {
  const handleEnrollClick = () => {
    const phoneNumber = "919638151818"; // 🔥 replace with real number
    const message = encodeURIComponent(
      "Hello, I want to enroll in your Mehendi course. Please share details."
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };
  return (
    <div className="hero">
      <div className="wrapper">
        {/* TEXT SIDE */}
        <motion.div
          className="textContainer"
          variants={textVariants}
          initial="initial"
          animate="animate"
        >
          <motion.h2 className="font-bold" variants={textVariants}>
            KALAKRUTI MEHENDI ART
          </motion.h2>

          <motion.span
            variants={textVariants}
            className="heroTitle font-bold text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
          >
            Offline & Online Mehendi Courses <br />
            Learn from experts and master the art.
          </motion.span>

          <motion.div variants={textVariants} className="buttons z-50">
            <motion.button
              className="primaryBtn"
              variants={textVariants}
              onClick={handleEnrollClick}
            >
              Enroll Now
            </motion.button>
            <motion.button className="secondaryBtn" variants={textVariants}>
              Contact Us
            </motion.button>
          </motion.div>

          <motion.img
            variants={textVariants}
            animate="scrollButton"
            src="/scroll.png"
            alt="Scroll indicator"
            className="scrollIcon"
          />
        </motion.div>

        {/* IMAGE SIDE */}
        <div className="imageContainer">
          <img src="/author.png" alt="Mehendi artist" />
        </div>
      </div>

      <motion.div
        className="slidingTextContainer"
        variants={sliderVariants}
        initial="initial"
        animate="animate"
      >
        Mehendi Course
      </motion.div>
    </div>
  );
};

export default Hero;
