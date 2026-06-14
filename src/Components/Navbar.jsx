import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import assets from "../assets/assets";
import "./Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {

  const Navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const links = [
  { text: "Home", path: "/" },
  { text: "Our Work", path: "/ourWork" },
  {text : "Our Services",path:"/OurServices"},
  { text: "Contact Us", path: "/contact" },
];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  return (
    <motion.div
      className={`Nav ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
    >
      {/* Logo */}
      <motion.div
        className="logo"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <img src={assets.logo} alt="logo" />
      </motion.div>

      <motion.div
        className="logo2"
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <img src={assets.logo_dark} alt="" />
      </motion.div>

      {/* Links */}
      <div className={`links ${menuOpen ? "active" : ""}`}>
  {links.map((link, index) => (
    <NavLink
      key={index}
      to={link.path}
      onClick={() => setMenuOpen(false)}
      className={({ isActive }) =>
        isActive ? "nav-link active-link" : "nav-link"
      }
    >
      {link.text}
    </NavLink>
  ))}
</div>

      {/* Right Side */}
      <div className="lastNavs">
        {/* Here we Write Code for Dark Mode */}
        <motion.img
          src={assets.moon_icon}
          className="img"
          alt="theme"
          onClick={() => setDarkMode(!darkMode)}
          style={{ cursor: "pointer" }}
          whileHover={{
            rotate: 180,
            scale: 1.15,
          }}
          transition={{ duration: 0.4 }}
        />

        {/* Contact Button */}
        <motion.button
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={() => Navigate('/Contact')}
        >
          Contact

          <motion.img
            src={assets.arrow_icon}
            alt=""
            whileHover={{ x: 5 }}
          />
        </motion.button>

        {/* Menu Icon */}
        <motion.img
          src={assets.menu_icon}
          className="menu"
          alt="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          whileHover={{ rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        />

        {/* Dark Menu Icon */}
        <motion.img
          className="img2"
          src={assets.menu_icon_dark}
          alt="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          whileHover={{ rotate: 90 }}
          whileTap={{ scale: 0.9 }}
        />
      </div>
    </motion.div>
  );
};

export default Navbar;