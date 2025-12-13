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

  const writeVariants = {
    hidden: {
      clipPath: "inset(0 100% 0 0)",
      opacity: 1,
    },
    visible: {
      clipPath: "inset(0 0% 0 0)",
      transition: {
        duration: 1.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="hero">
      <div className="wrapper">
        {/* IMAGE SIDE */}
        <div className="imageContainer">
          <img src="/author.png" alt="Mehendi artist" />
        </div>
        {/* TEXT SIDE */}
        <motion.div
          className="textContainer"
          variants={textVariants}
          initial="initial"
          animate="animate"
        >
          <motion.p className="introText" variants={textVariants}>
            <strong>I’m Mansi Mehta</strong>, founder of{" "}
            <strong>Kalakruti Mehendi Art</strong> — an award-winning and
            world-record recognized mehendi artist.
          </motion.p>

          <motion.p className="bodyText" variants={textVariants}>
            Invited as a <strong>Chief Guest & Judge</strong> at multiple
            mehendi competitions, leading a skilled professional team with{" "}
            <strong>4+ years of experience</strong>.
          </motion.p>

          <motion.p className="bodyText highlightLine" variants={textVariants}>
            Transforming mehendi into art, we offer complete mehendi solutions
            under one roof — serving across India.
          </motion.p>

          <motion.ul className="bulletList" variants={textVariants}>
            <motion.li variants={textVariants}>
              Mehendi Bookings – Bridal, party & all special occasions
            </motion.li>
            <motion.li variants={textVariants}>
              Mehendi Classes – Offline & online training from basics to bridal
            </motion.li>
            <motion.li variants={textVariants}>
              Professional Mehendi Products – High-quality materials for artists
              across India
            </motion.li>
          </motion.ul>
        </motion.div>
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
