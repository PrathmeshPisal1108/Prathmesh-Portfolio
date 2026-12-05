import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaCode,
  FaArrowRight,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

import clothImg from "../assets/projects/cloth.jpg";
import podcastImg from "../assets/projects/podcast.png";

const projects = [
  {
    title: "Forever Clothing Website",
    category: "Full Stack E-Commerce",
    desc: "A comprehensive e-commerce platform with secure customer authentication, dynamic catalog browsing, cart management, checkout flows, and administrator order management.",
    image: clothImg,
    github: "https://github.com/PrathmeshPisal1108/Forever-Ecommerce",
    live: "https://forever-frontend-ga63.onrender.com",
    hasLive: true,
    featured: true,
    tech: [
      "React JS",
      "Node JS",
      "Express JS",
      "MongoDB",
      "Tailwind CSS",
      "JWT Auth",
    ],
  },
  {
    title: "Unscripted by Lalit",
    category: "Full Stack Podcast Platform",
    desc: "Official editorial-inspired podcast website featuring curated YouTube episodes, YouTube Shorts highlights, guest profiles, sponsorship tiers, and a backend-integrated inquiry system.",
    image: podcastImg,
    github: "https://github.com/PrathmeshPisal1108/Unscripted-Podcast",
    live: "https://unscripted-podcast.onrender.com/",
    hasLive: true,
    featured: true,
    tech: [
      "React JS",
      "Tailwind CSS",
      "Framer Motion",
      "React Router",
      "Axios",
      "REST APIs",
    ],
  },
];

function Projects() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleDetails = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="projects"
      className="relative w-full min-h-screen py-16 sm:py-20 md:py-24 bg-white dark:bg-slate-950 text-black dark:text-white overflow-hidden transition-colors duration-500"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-20 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-10 dark:opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm font-semibold mb-3">
            Featured Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            My <span className="text-cyan-500">Projects</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-3 rounded-full" />
          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            A showcase of full-stack web applications, e-commerce platforms,
            and interactive media websites built with modern web technologies.
          </p>
        </motion.div>

        {/* Projects Responsive Grid (1 col on mobile, 2 equal-size cols on tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-6 sm:gap-8 items-stretch">
          {projects.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="
                group flex flex-col h-full
                bg-white dark:bg-slate-900
                border border-gray-200 dark:border-slate-800
                rounded-3xl overflow-hidden
                shadow-sm hover:shadow-xl hover:shadow-cyan-500/10
                hover:border-cyan-500/40 dark:hover:border-cyan-500/40
                transition-all duration-300
              "
            >
              {/* Image Preview Container */}
              <div className="relative overflow-hidden aspect-video bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Category Pill Tag */}
                <div className="absolute top-3 left-3 z-10">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-cyan-600 dark:text-cyan-400 border border-cyan-500/30 shadow-md">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                    {item.desc}
                  </p>

                  {/* Primary Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tech.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {item.tech.length > 4 && (
                      <span className="px-2 py-1 text-xs font-semibold rounded-lg bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                        +{item.tech.length - 4} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Action Buttons (Source Code, Live Demo, Details Toggle) */}
                <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-800 flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    {/* Live Demo Button (if available) */}
                    {item.hasLive && (
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 px-3 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/25 transition-all duration-300"
                        title="Open live website in new tab"
                      >
                        <FaExternalLinkAlt className="text-xs" />
                        <span>Live Demo</span>
                      </a>
                    )}

                    {/* Official GitHub Source Code Button */}
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-3 py-2.5 rounded-xl bg-gray-900 dark:bg-slate-800 text-white hover:bg-black dark:hover:bg-slate-700 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 border border-gray-700/50 shadow-sm transition-all duration-300"
                      title="View source code on GitHub"
                    >
                      <FaGithub className="text-sm" />
                      <span>Code</span>
                    </a>

                    {/* View Details Toggle */}
                    <button
                      onClick={() => toggleDetails(index)}
                      className="px-3 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm font-semibold flex items-center justify-center gap-1 border border-cyan-500/30 transition-colors"
                      aria-expanded={openIndex === index}
                    >
                      <span>{openIndex === index ? "Less" : "Info"}</span>
                      {openIndex === index ? (
                        <FaChevronUp className="text-[10px]" />
                      ) : (
                        <FaChevronDown className="text-[10px]" />
                      )}
                    </button>
                  </div>

                  {/* Expandable Details Section */}
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-1">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 mb-2">
                            All Applied Technologies:
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {item.tech.map((tech, i) => (
                              <span
                                key={i}
                                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500 text-white shadow-sm"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Official GitHub Portfolio Repositories Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-14 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-gray-900 via-slate-900 to-slate-950 text-white border border-slate-800 shadow-xl"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-3xl sm:text-4xl text-cyan-400">
                <FaCode />
              </div>
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                  <h3 className="text-xl sm:text-2xl font-bold">
                    Looking for More Projects & Code?
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30">
                    @PrathmeshPisal1108
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-gray-400 max-w-xl">
                  Explore all public repositories, frontend prototypes, MERN full-stack source code, and daily contributions on my GitHub profile.
                </p>
              </div>
            </div>

            <a
              href="https://github.com/PrathmeshPisal1108"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 text-sm sm:text-base shrink-0"
            >
              <FaGithub className="text-lg" />
              <span>Visit Official GitHub</span>
              <FaArrowRight className="text-xs" />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
