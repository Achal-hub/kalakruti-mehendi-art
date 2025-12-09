// src/App.jsx
import "./app.scss";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Achievements from "./components/achievements/Achievements";
import Contact from "./components/contact/Contact";
import Gallery from "./components/gallery/gallery";
import Hero from "./components/hero/Hero";
import Navbar from "./components/navbar/Navbar";
import Parallax from "./components/parallax/Parallax";
import Portfolio from "./components/portfolio/Portfolio";
import Services from "./components/services/Services";
import Support from "./components/support/Support";
import Products from "./components/products/Products";

import { motion } from "framer-motion";
import Footer from "./components/footer/Footer";

const App = () => {
  const handleEnrollClick = () => {
    const phoneNumber = "919638151818"; // 🔥 replace with real number
    const message = encodeURIComponent(
      "Hello, I want to enroll in your Mehendi course. Please share details."
    );

    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  return (
    <Router>
      <Navbar />

      <Routes>
        {/* ✅ HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <section id="Homepage" className="min-h-[87vh]!">
                <Hero />
              </section>

              <section id="Services">
                <Parallax type="services" />
              </section>

              <section>
                <Services />
              </section>

              <section id="Portfolio">
                <Parallax type="portfolio" />
              </section>

              <Portfolio />
              <Achievements />
              <Gallery />
              <Support />
            </>
          }
        />

        {/* ✅ PRODUCTS ROUTE */}
        <Route path="/products" element={<Products />} />
      </Routes>
      <Footer />

      {/* ✅ Floating Enroll Button — global */}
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
