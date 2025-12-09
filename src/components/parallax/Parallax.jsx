import { useRef } from "react";
import "./parallax.scss";
import { motion, useScroll, useTransform } from "framer-motion";

const Parallax = ({ type }) => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Text moves slightly against scroll
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);
  // Background moves a bit with scroll
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const bgImage = type === "services" ? "/75291.jpg" : "/bg02.jpg";

  return (
    <section className="parallax" ref={ref}>
      {/* FULLSCREEN IMAGE */}
      <motion.div
        className="parallax__bg"
        style={{ y: yBg, backgroundImage: `url(${bgImage})` }}
      />
      <motion.div className="parallax__mountains" style={{ y: yBg }} />

      {/* TITLE ON TOP */}
      <motion.h1 className="parallax__title" style={{ y: yText }}>
        {type === "services" ? "What We Do?" : "What You Will Learn?"}
      </motion.h1>
    </section>
  );
};

export default Parallax;
