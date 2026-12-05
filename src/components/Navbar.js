import { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaGithub,
  FaArrowRight,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

function Navbar() {
  const theme = useContext(ThemeContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!theme) {
    return null;
  }

  const { dark, toggleTheme } = theme;

  const navLinks = [
    { name: "Home", href: "home" },
    { name: "About", href: "about" },
    { name: "Skills", href: "skills" },
    { name: "Experience", href: "experience" },
    { name: "Projects", href: "projects" },
    { name: "Contact", href: "contact" },
  ];

  // Smoothly scroll to section with navbar offset, preventing mobile drawer collapse from cancelling scroll
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const wasMobileOpen = mobileMenuOpen;

    if (wasMobileOpen) {
      setMobileMenuOpen(false);
    }

    const scrollToSection = () => {
      const target = document.getElementById(targetId);
      if (target) {
        const navOffset = 76;
        const elementPosition = target.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, elementPosition - navOffset),
          behavior: "smooth",
        });
        window.history.pushState(null, "", href);
      }
    };

    if (wasMobileOpen) {
      setTimeout(scrollToSection, 150);
    } else {
      scrollToSection();
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md py-3 border-b border-gray-200/60 dark:border-slate-800/80"
          : "bg-white/95 dark:bg-slate-950/95 py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 flex justify-between items-center">

        {/* Brand Logo & Name */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer"
        >
          <img
            src={logo}
            alt="Prathmesh Pisal Logo"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white p-0.5 object-contain shadow-sm border border-cyan-500/30 group-hover:border-cyan-500 transition-colors"
          />
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-gray-900 dark:text-white group-hover:text-cyan-500 transition-colors">
              Prathmesh<span className="text-cyan-500">.</span>
            </span>
            <span className="text-[10px] text-gray-500 dark:text-gray-400 font-semibold tracking-wider uppercase hidden xs:block -mt-1">
              Full Stack Dev
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-semibold text-gray-700 dark:text-gray-200">
          {navLinks.map((link, idx) => (
            <li key={idx}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="hover:text-cyan-500 transition-colors duration-200 py-1"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Action Icons (Theme, GitHub, Contact CTA) */}
        <div className="flex items-center gap-2.5 sm:gap-3">

          {/* Official GitHub Icon Link */}
          <a
            href="https://github.com/PrathmeshPisal1108"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Official GitHub Profile"
            title="Official GitHub Profile (@PrathmeshPisal1108)"
            className="p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 hover:text-cyan-500 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-200 border border-gray-200 dark:border-slate-700"
          >
            <FaGithub className="text-base sm:text-lg" />
          </a>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Switch to light mode" : "Switch to dark mode"}
            className="p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 hover:text-yellow-500 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-200 border border-gray-200 dark:border-slate-700 cursor-pointer"
          >
            {dark ? (
              <FaSun className="text-yellow-400 text-base sm:text-lg" />
            ) : (
              <FaMoon className="text-slate-700 text-base sm:text-lg" />
            )}
          </button>

          {/* Contact Me CTA (Desktop only) */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-bold shadow-md shadow-cyan-500/20 transition-all duration-200 hover:-translate-y-0.5"
          >
            <span>Let's Talk</span>
            <FaArrowRight className="text-[10px]" />
          </a>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 sm:p-2.5 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 hover:text-cyan-500 transition-colors border border-gray-200 dark:border-slate-700 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <FaTimes className="text-lg text-cyan-500" />
            ) : (
              <FaBars className="text-lg" />
            )}
          </button>

        </div>

      </div>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-b border-gray-200 dark:border-slate-800 overflow-hidden shadow-xl"
          >
            <div className="px-5 py-6 space-y-4">
              <ul className="space-y-1">
                {navLinks.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className="block text-base font-semibold text-gray-800 dark:text-gray-200 hover:text-cyan-500 active:text-cyan-500 py-3 px-2 rounded-lg hover:bg-gray-100/70 dark:hover:bg-slate-800/60 border-b border-gray-100 dark:border-slate-800/60 transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Mobile Menu Action Area */}
              <div className="pt-3 flex flex-col gap-3">
                <a
                  href="https://github.com/PrathmeshPisal1108"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gray-900 dark:bg-slate-800 text-white font-semibold text-sm border border-gray-700/60"
                >
                  <FaGithub className="text-base" />
                  <span>GitHub (@PrathmeshPisal1108)</span>
                </a>

                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-cyan-500 text-white font-bold text-sm shadow-md shadow-cyan-500/25"
                >
                  <span>Contact Me</span>
                  <FaArrowRight className="text-xs" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
