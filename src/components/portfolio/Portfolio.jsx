import { useNavigate } from "react-router-dom";
import "./portfolio.scss";
import { motion } from "framer-motion";

const topics = [
  {
    id: 1,
    title: "Core Mehendi Foundations",
    level: "Beginner Level",
    points: [
      "Basics of lines, shapes & strokes",
      "Perfect cone holding and pressure control",
      "Practice techniques to upgrade yourself",
    ],
  },
  {
    id: 2,
    title: "Bridal Design & Figure Detailing",
    level: "Advanced",
    points: [
      "Bridal detailing with clean finishing",
      "Perfect proportions of figures",
      "How to draw figures from reference pictures",
    ],
  },
  {
    id: 3,
    title: "Paste & Cone Making",
    level: "Professional Skill",
    points: [
      "Perfect paste making for dark stains",
      "Cone making for smooth and continuous flow",
      "Preparing cones for long bridal sessions",
    ],
  },
  {
    id: 4,
    title: "Client Handling & Career Growth",
    level: "Professional Training",
    points: [
      "How to take client bookings confidently",
      "Handling bridal sessions professionally",
      "Product guidance for working artists",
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
  const navigate = useNavigate();
  return (
    <section id="what-you-will-learn" className="learnSection">
      <div className="learnWrapper">
        {/* HEADER */}
        <header className="learnHeader">
          <p className="learnTag">COURSE CURRICULUM</p>
          <h1 className="learnTitle">What You Will Learn</h1>
          <p className="learnSubtitle">
            From your first cone to professional bridal mastery — structured
            training designed to build confidence, skill, and perfection.
          </p>
        </header>

        {/* CURRICULUM GRID */}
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
                {/* <span className="learnLevelBadge">{topic.level}</span> */}
              </div>

              <ul className="learnList">
                {topic.points.map((point, i) => (
                  <li key={i} className="learnListItem">
                    <span className="learnBullet" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* PRODUCTS – SPECIAL CARDS */}
        <div className="learnProductsHighlight">
          <h2 className="learnSectionTitle">Professional Products Available</h2>
          <div className="sectionDivider"></div>

          {/* PRODUCT HIGHLIGHT STRIPS */}
          <div className="productStripWrapper">
            <div className="productStrip">
              <p>High Quality Mehendi Powder</p>
            </div>

            <div className="productStrip">
              <p>Professional Mehendi Oil</p>
            </div>

            <div className="productStrip">
              <p>Cellophane Sheets & Gloves</p>
            </div>

            <div className="productStrip">
              <p>Piping Bags & Spatula</p>
            </div>

            <div className="productStrip">
              <p>Acrylic Practice Hand & Accessories</p>
            </div>
            <div className="productStrip">
              <p>Tape Dispenser</p>
            </div>
          </div>
          <div className="productsFooter">
            <p className="productsNote">
              And many more products with exciting offers — trusted by artists
              across India.
            </p>

            <button
              className="viewProductsBtn"
              onClick={() => navigate("/products")}
            >
              View Products
            </button>
          </div>
        </div>

        {/* STUDENT LOVE */}
        <div className="learnReviews">
          <h2 className="learnSectionTitle">Student Love</h2>
          <div className="sectionDivider"></div>

          <div className="reviewsGrid">
            <div className="reviewCard">
              <p>
                “Before joining this course, my designs were not confident. Now
                I easily take bridal bookings and clients love my work.”
              </p>
              <span className="reviewName">— Riya Patel</span>
            </div>

            <div className="reviewCard">
              <p>
                “The paste making and cone techniques completely changed my
                results. Very practical and easy to follow.”
              </p>
              <span className="reviewName">— Neha Sharma</span>
            </div>

            <div className="reviewCard">
              <p>
                “Every concept is explained patiently. This course really helped
                me grow professionally.”
              </p>
              <span className="reviewName">— Ayesha Khan</span>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <p className="learnFooter">
          Master Mehendi with expert guidance, practice & professional
          perfection.
        </p>
      </div>
    </section>
  );
};

export default Portfolio;
