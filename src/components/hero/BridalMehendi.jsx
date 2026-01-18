import "./bridalMehendi.scss";
import { motion } from "framer-motion";
import { useState } from "react";

const images = [
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.01_PM_k6m4jq.jpg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.04_PM_kdkozf.jpg",

  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.11_PM_zsiclk.jpg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519434/artGallery/WhatsApp_Image_2025-12-10_at_7.23.05_PM_1_b2rwk6.jpg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519434/artGallery/WhatsApp_Image_2025-12-10_at_7.23.06_PM_vz6rqj.jpg",
  "https://res.cloudinary.com/dqxcpljzj/image/upload/v1765519433/artGallery/WhatsApp_Image_2025-12-10_at_7.23.03_PM_1_yq82ji.jpg",
  // add more freely
];

const INITIAL_COUNT = 2;
const LOAD_MORE_COUNT = 2;

const BridalMehendi = () => {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const handleBookNow = () => {
    const phoneNumber = "919638151818";
    const message = encodeURIComponent(
      "Hello, I want to book Bridal Mehendi. Please share details."
    );
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="bridalPage">
      <div className="contentWrapper">
        <div className="topSection">
          {/* TEXT */}
          <motion.div
            className="textBlock"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Bridal Mehendi</h1>

            <p>Celebrate your big day with mehendi that tells your story.</p>

            <p>
              At <strong>Kalakruti Mehendi Art</strong>, we specialize in bridal mehendi, portrait
              mehendi, and theme-based customized designs that make every bride
              feel unique and special.
            </p>

            <p>
              We use <strong>chemical-free natural mehendi cones</strong> that
              give a rich, dark, and long-lasting stain — just the way every
              bride dreams of.
            </p>

            <div className="highlightLine">
              Book your bridal mehendi now and let us make your special day even
              more beautiful and memorable.
            </div>
          </motion.div>

          {/* GALLERY */}
          <div className="masonry">
            {images.slice(0, visibleCount).map((src, i) => (
              <div className="masonryItem" key={i}>
                <img src={src} alt={`Bridal Mehendi ${i + 1}`} />
              </div>
            ))}
          </div>
        </div>

        {/* SHOW MORE */}
        {visibleCount < images.length && (
          <button
            className="showMoreBtn"
            onClick={() => setVisibleCount((v) => v + LOAD_MORE_COUNT)}
          >
            Show More Work
          </button>
        )}

        {/* CTA */}
        <button className="bookNowBtn" onClick={handleBookNow}>
          Book Now
        </button>
      </div>
    </section>
  );
};

export default BridalMehendi;
