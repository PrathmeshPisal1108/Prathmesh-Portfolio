import {
  FaLinkedin,
  FaInstagram,
  FaGithub,
  FaEnvelope,
  FaArrowUp,
  FaPhone,
  FaMapMarkerAlt,
  FaDownload,
} from "react-icons/fa";
import { motion } from "framer-motion";
import logo from "../assets/logo.png";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      href: "https://github.com/PrathmeshPisal1108",
      label: "Official GitHub Profile",
      color: "hover:text-white hover:bg-slate-800",
    },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/prathmesh-pisal/",
      label: "LinkedIn Profile",
      color: "hover:text-blue-400 hover:bg-slate-800",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/mr._.pisal/",
      label: "Instagram Profile",
      color: "hover:text-pink-400 hover:bg-slate-800",
    },
    {
      icon: FaEnvelope,
      href: "mailto:prathmesh11.pisal@gmail.com",
      label: "Email Me",
      color: "hover:text-cyan-400 hover:bg-slate-800",
    },
  ];

  return (
    <footer
      id="footer"
      className="relative bg-slate-950 text-white pt-16 sm:pt-20 pb-8 sm:pb-10 border-t border-slate-800/80 overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-48 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 z-10">

        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-8">

          {/* Column 1 - Brand Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3.5">
              <img
                src={logo}
                alt="Prathmesh Pisal Logo"
                className="w-14 h-14 rounded-full bg-white p-1 object-contain shadow-md shadow-cyan-500/20"
              />
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-cyan-400">
                  Prathmesh Pisal
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 font-medium">
                  Full Stack Developer
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
              Passionate engineer specialized in MERN Stack, React.js, Node.js,
              Express.js, MongoDB, and Tailwind CSS. Crafting scalable and high-performance
              web solutions with clean code.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for New Roles
              </span>
            </div>
          </motion.div>

          {/* Column 2 - Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Quick Navigation</span>
            </h4>

            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="inline-block hover:text-cyan-400 hover:translate-x-1 transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400" />
              <span>Contact Info</span>
            </h4>

            <div className="space-y-3.5 text-xs sm:text-sm text-gray-400">
              <a
                href="mailto:prathmesh11.pisal@gmail.com"
                className="flex items-center gap-3 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0 group-hover:border-cyan-500/50">
                  <FaEnvelope className="text-xs" />
                </div>
                <span className="truncate">prathmesh11.pisal@gmail.com</span>
              </a>

              <a
                href="tel:+919824715430"
                className="flex items-center gap-3 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0 group-hover:border-cyan-500/50">
                  <FaPhone className="text-xs" />
                </div>
                <span>+91 98247 15430</span>
              </a>

              <a
                href="https://maps.google.com/?q=Vadodara,Gujarat,India"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-cyan-400 transition-colors group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 shrink-0 group-hover:border-cyan-500/50">
                  <FaMapMarkerAlt className="text-xs" />
                </div>
                <span>Vadodara, Gujarat, India</span>
              </a>
            </div>
          </motion.div>

          {/* Column 4 - Connect & Resume */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-5 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Connect With Me</span>
              </h4>

              {/* Social Icons Dock */}
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      title={item.label}
                      className={`p-3 rounded-xl bg-slate-900 border border-slate-800 text-gray-300 transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 ${item.color}`}
                    >
                      <Icon className="text-lg" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-6">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Prathmesh_Pisal_Resume.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-md shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <FaDownload className="text-xs" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>

        </div>

        {/* Bottom Bar: Copyright & Back-to-Top */}
        <div className="border-t border-slate-800/80 mt-12 sm:mt-16 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">

          <p className="text-gray-500 text-center sm:text-left text-xs sm:text-sm">
            © {currentYear} <span className="text-gray-300 font-semibold">Prathmesh Pisal</span> • Full Stack Developer • All Rights Reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to Top"
            title="Back to Top"
            className="w-10 h-10 rounded-full bg-cyan-500 hover:bg-cyan-600 text-white flex items-center justify-center shadow-md shadow-cyan-500/30 hover:scale-110 transition-all duration-300"
          >
            <FaArrowUp className="text-sm" />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
