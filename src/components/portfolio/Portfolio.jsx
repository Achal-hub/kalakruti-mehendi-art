import "./portfolio.scss";
import { motion } from "framer-motion";

const topics = [
  {
    id: 1,
    title: "Foundations of Mehendi Art",
    level: "Beginner Friendly",
    points: [
      "Cone holding, pressure control and clean line practice",
      "Basic shapes, motifs and finger practice drills",
      "Understanding cone consistency and hand posture",
    ],
  },
  {
    id: 2,
    title: "Design Styles & Patterns",
    level: "Core Skills",
    points: [
      "Arabic, Indo-Arabic and traditional Indian patterns",
      "Floral, leaf, paisley and mandala compositions",
      "How to fill gaps and balance a complete design",
    ],
  },
  {
    id: 3,
    title: "Bridal & Advanced Layouts",
    level: "Advanced Practice",
    points: [
      "Full hand, backhand and feet layouts step by step",
      "Creating symmetry on both hands with guidelines",
      "Time management while doing heavy bridal designs",
    ],
  },
  {
    id: 4,
    title: "Professional & Client Skills",
    level: "For Future Artists",
    points: [
      "Handling clients, posture and hygiene basics",
      "Taking photos and building a simple portfolio",
      "Pricing basics and how to take bookings confidently",
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

const Portfolio = () => {
  return (
    <section id="what-you-will-learn" className="learnSection">
      <div className="learnWrapper">
        {/* Heading */}
        <header className="learnHeader">
          <p className="learnTag">COURSE CURRICULUM</p>
          <h1 className="learnTitle">What You Will Learn</h1>
          <p className="learnSubtitle">
            From your very first cone to professional bridal designs – this
            course takes you step by step so you don&apos;t feel lost at any
            level.
          </p>
        </header>

        {/* Cards */}
        <div className="learnGrid">
          {topics.map((topic, index) => (
            <motion.article
              key={topic.id}
              className="learnCard"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={index}
            >
              <div className="learnCardHeader">
                <h2 className="learnCardTitle">{topic.title}</h2>
                <span className="learnLevelBadge">{topic.level}</span>
              </div>

              <ul className="learnList">
                {topic.points.map((point, i) => (
                  <li key={i} className="learnListItem">
                    <span className="learnBullet" />
                    <span className="text-[15px]">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Footer line */}
        <p className="learnFooter">
          No drawing background needed. You just need a cone, practice, and the
          right guidance.
        </p>
      </div>
    </section>
  );
};

export default Portfolio;
