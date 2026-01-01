import "./app.scss";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Achievements from "./components/achievements/Achievements";
import Gallery from "./components/gallery/Gallery";
import Hero from "./components/hero/Hero";
import BridalMehendi from "./components/hero/BridalMehendi";
import Navbar from "./components/navbar/Navbar";
import ArtGallery from "./components/gallery/ArtGallery";
import Portfolio from "./components/portfolio/Portfolio";
import Services from "./components/services/Services";
import Support from "./components/support/Support";
import Products from "./components/products/Products";
import HomeProducts from "./components/products/HomeProducts";

import { motion } from "framer-motion";
import Footer from "./components/footer/Footer";
import JudgeGallery from "./components/gallery/JudgeGallery";

const App = () => {
  const handleEnrollClick = () => {
    const phoneNumber = "919638151818";
    const message = encodeURIComponent(
      "Hello, I want to enroll in your Mehendi course. Please share details."
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <section id="Homepage" className="min-h-[87vh]!">
                <Hero />
              </section>
              <BridalMehendi />

              {/* <section id="Services">
                <Parallax type="services" />
              </section> */}

              <section>
                <Services />
              </section>
              {/* <HomeProducts /> */}

              {/* <section id="Portfolio">
                <Parallax  />
              </section> */}
              {/* <ArtGallery /> */}

              <Portfolio />
              <Achievements />
              <JudgeGallery />
              <Gallery />
              <Support />
            </>
          }
        />

        <Route path="/products" element={<Products />} />
      </Routes>
      <Footer />

      <motion.button
        className="floating-enroll-btn"
        initial={{ scale: 0, opacity: 0, y: 40 }}
        animate={{
          scale: 1,
          opacity: 1,
          y: [0, -8, 0],
        }}
        transition={{
          scale: { type: "spring", stiffness: 260, damping: 20 },
          opacity: { duration: 0.3 },
          y: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleEnrollClick}
      >
        Enroll Now
      </motion.button>
    </Router>
  );
};

export default App;
