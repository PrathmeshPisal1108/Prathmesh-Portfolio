import { motion } from "framer-motion";
import {
  FaLinkedin,
  FaInstagram,
  FaGithub,
  FaDownload,
  FaArrowRight,
  FaEnvelope,
  FaCode,
  FaRocket,
} from "react-icons/fa";
import {
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiJavascript,
  SiExpress,
} from "react-icons/si";

import profile from "../assets/profile.jpg";

function Hero() {
  const socialLinks = [
    {
      icon: FaGithub,
      href: "https://github.com/PrathmeshPisal1108",
      label: "GitHub Profile",
      color: "hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white",
    },
    {
      icon: FaLinkedin,
      href: "https://www.linkedin.com/in/prathmesh-pisal/",
      label: "LinkedIn Profile",
      color: "hover:text-blue-600 hover:border-blue-600",
    },
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/mr._.pisal/",
      label: "Instagram Profile",
      color: "hover:text-pink-600 hover:border-pink-600",
    },
    {
      icon: FaEnvelope,
      href: "mailto:prathmesh11.pisal@gmail.com",
      label: "Send Email",
      color: "hover:text-cyan-500 hover:border-cyan-500",
    },
  ];

  const techStack = [
    { name: "React.js", icon: SiReact, color: "text-[#61DAFB]" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-[#5FA04E]" },
    { name: "Express.js", icon: SiExpress, color: "text-gray-700 dark:text-gray-300" },
    { name: "MongoDB", icon: SiMongodb, color: "text-[#47A248]" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-[#06B6D4]" },
    { name: "JavaScript", icon: SiJavascript, color: "text-[#F7DF1E]" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-white dark:bg-slate-950 text-black dark:text-white pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden transition-colors duration-500"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Dot Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-10 dark:opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 z-10">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-12 gap-10 md:gap-12 lg:gap-8 items-center">

          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Live Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm font-medium mb-4 sm:mb-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for New Opportunities</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600 bg-clip-text text-transparent">
                Prathmesh Pisal
              </span>
            </h1>

            {/* Sub-headline */}
            <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 text-lg sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-200">
              <span>Full Stack Developer</span>
              <span className="text-cyan-500 font-extrabold hidden sm:inline">•</span>
              <span className="text-cyan-500 text-base sm:text-xl md:text-2xl font-semibold">
                MERN Specialist
              </span>
            </div>

            {/* Professional Summary */}
            <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
              Passionate Full Stack Developer specializing in building responsive,
              scalable, and high-performance web applications. Experienced in developing
              complete end-to-end solutions with clean UI/UX, robust REST APIs, and
              optimized database design.
            </p>

            {/* Tech Stack Chips */}
            <div className="mt-5 sm:mt-6 flex flex-wrap justify-center lg:justify-start gap-2 max-w-xl">
              {techStack.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <span
                    key={index}
                    className="flex items-center gap-1.5 px-3 py-1 text-xs sm:text-sm font-medium rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-700 shadow-sm"
                  >
                    <Icon className={`text-sm ${tech.color}`} />
                    <span>{tech.name}</span>
                  </span>
                );
              })}
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 sm:gap-4 mt-7 sm:mt-8 w-full sm:w-auto">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Prathmesh_Pisal_Resume.pdf"
                className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold text-white bg-cyan-500 hover:bg-cyan-600 shadow-lg shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <FaDownload className="text-sm" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl font-semibold border-2 border-cyan-500 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
                <FaArrowRight className="text-xs" />
              </a>
            </div>

            {/* Social Icons Dock */}
            <div className="flex items-center justify-center lg:justify-start gap-3 mt-7 sm:mt-8">
              <span className="text-xs uppercase tracking-wider font-semibold text-gray-500 dark:text-gray-400 mr-1">
                Connect:
              </span>
              {socialLinks.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className={`p-2.5 sm:p-3 rounded-xl bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-gray-300 shadow-sm transition-all duration-300 hover:scale-110 hover:-translate-y-0.5 ${item.color}`}
                  >
                    <IconComponent className="text-lg sm:text-xl" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Profile Column (Clean & Professional Showcase) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:col-span-5 flex justify-center items-center"
          >
            <div className="relative flex justify-center items-center p-3 sm:p-6 max-w-sm sm:max-w-md lg:max-w-none">

              {/* Floating Badge 1 - Top Right (MERN Developer) */}
              <div className="absolute top-0 -right-2 sm:top-4 sm:-right-4 z-20 flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-cyan-500/30 shadow-lg text-xs sm:text-sm font-semibold text-gray-800 dark:text-white">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-500">
                  <FaCode className="text-xs sm:text-sm" />
                </div>
                <span>MERN Developer</span>
              </div>

              {/* Floating Badge 2 - Bottom Left (10+ Projects) */}
              <div className="absolute bottom-0 -left-2 sm:bottom-4 sm:-left-4 z-20 flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-cyan-500/30 shadow-lg text-xs sm:text-sm font-semibold text-gray-800 dark:text-white">
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg bg-cyan-500/15 flex items-center justify-center text-cyan-500">
                  <FaRocket className="text-xs sm:text-sm" />
                </div>
                <span>5+ Projects Done</span>
              </div>

              {/* Profile Image with Clean Gradient Frame */}
              <div className="relative rounded-full p-2 sm:p-2.5 bg-gradient-to-tr from-cyan-500 via-teal-400 to-blue-600 shadow-xl shadow-cyan-500/20">
                <div className="relative rounded-full overflow-hidden bg-white dark:bg-slate-900">
                  <img
                    src={profile}
                    alt="Prathmesh Pisal - Full Stack Developer"
                    className="
                      w-48 h-48
                      xs:w-56 xs:h-56
                      sm:w-64 sm:h-64
                      md:w-80 md:h-80
                      lg:w-[360px] lg:h-[360px]
                      xl:w-[400px] xl:h-[400px]
                      object-cover
                      rounded-full
                      transition-transform
                      duration-500
                      hover:scale-105
                    "
                  />
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
