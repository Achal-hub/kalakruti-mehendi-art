import { useEffect, useState } from "react";
import "./support.scss";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Support = () => {
  const [studentCount, setStudentCount] = useState(0);
  const target = 2500;

  useEffect(() => {
    let frame = 0;
    const duration = 2000; // 2 seconds
    const frameDuration = 20;
    const totalFrames = duration / frameDuration;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      const current = Math.round(target * progress);
      setStudentCount(current >= target ? target : current);

      if (frame >= totalFrames) {
        clearInterval(counter);
      }
    }, frameDuration);

    return () => clearInterval(counter);
  }, []);

  return (
    <motion.section
      id="support"
      className="supportSection"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="supportWrapper">
        {/* HEADER */}
        <header className="supportHeader">
          <p className="supportTag">WE ARE HERE 24×7</p>
          <h1 className="supportTitle">Support That Stays With You</h1>
          <p className="supportSubtitle">
            Whether you&apos;re practicing your first cone or preparing for a
            bridal booking, our team is available to guide, correct, and
            motivate you at every step.
          </p>
        </header>

        {/* GRID */}
        <div className="supportGrid">
          {/* EXPERIENCE CARD */}
          <motion.article className="experienceCard" variants={cardVariants}>
            <div className="experienceBadge">5+ Years of Experience</div>
            <h2 className="experienceTitle">Experience You Can Trust</h2>
            <p className="experienceText">
              Our Mehendi classes are built on years of real client work, bridal
              bookings, and teaching students from different backgrounds. We
              know the exact struggles beginners face – shaky cones, uneven
              designs, low confidence – and we fix them one by one.
            </p>
            <ul className="experienceList">
              <li>Structured practice plans for every level</li>
              <li>Real-time correction on your designs and layouts</li>
              <li>Guidance on cones, products, and skin-safe practices</li>
              <li>Support for building your own professional portfolio</li>
            </ul>
            <p className="experienceFooter">
              You&apos;re not just joining a class – you&apos;re joining a
              system that&apos;s already shaped hundreds of working artists.
            </p>
          </motion.article>

          {/* COMMUNITY CARD */}
          <motion.article className="communityCard" variants={cardVariants}>
            <div className="communityBadge">Our Community</div>

            <div className="counterWrapper">
              <span className="counterNumber">
                {studentCount.toLocaleString()}+
              </span>
              <span className="counterLabel">
                students in our Mehendi family
              </span>
            </div>

            <p className="communityText">
              From school students to working professionals and homemakers, more
              than 2500 learners have trusted us to begin or grow their Mehendi
              journey. Many of them now take paid bridal bookings, festive
              orders, and run their own Mehendi pages.
            </p>

            <div className="communityStats">
              <div className="statItem">
                <span className="statNumber">24×7</span>
                <span className="statLabel">Doubt Support</span>
              </div>
              <div className="statItem">
                <span className="statNumber">1500+</span>
                <span className="statLabel">Bridal Projects Guided</span>
              </div>
              <div className="statItem">
                <span className="statNumber">30+</span>
                <span className="statLabel">Cities Reached</span>
              </div>
            </div>

            <p className="communityFooter">
              No matter where you live, you&apos;ll always have someone to check
              your designs, answer your questions, and push you towards your
              best work.
            </p>
          </motion.article>
        </div>
      </div>
    </motion.section>
  );
};

export default Support;
