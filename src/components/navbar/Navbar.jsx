import "./navbar.scss";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="wrapper">
        {/* LEFT: Logo + text */}
        <div className="brand">
          <img
            src="/KalakrutiLogo.png"
            alt="Kalakruti Mehendi Art logo"
            className="brandLogo"
          />

          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="brandTitle"
          >
            Kalakruti Mehendi Art
          </motion.span>
        </div>

        {/* RIGHT: Desktop nav links */}
        <nav className="navLinks">
          <NavLink to="/" className="navLink">
            Home
          </NavLink>

          {/* ✅ PRODUCTS ROUTE */}
          <NavLink to="/products" className="navLink">
            Products
          </NavLink>
          <a href="#contact" className="navLink">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
