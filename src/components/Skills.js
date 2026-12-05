import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaArrowRight,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiPostman,
} from "react-icons/si";

const skills = [
  {
    name: "HTML5",
    icon: FaHtml5,
    color: "text-[#E34F26]",
    category: "Frontend",
  },
  {
    name: "CSS3",
    icon: FaCss3Alt,
    color: "text-[#1572B6]",
    category: "Frontend",
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "text-[#F7DF1E]",
    category: "Language",
  },
  {
    name: "React.js",
    icon: FaReact,
    color: "text-[#61DAFB]",
    category: "Frontend",
  },
  {
    name: "Node.js",
    icon: FaNodeJs,
    color: "text-[#5FA04E]",
    category: "Backend",
  },
  {
    name: "Express.js",
    icon: SiExpress,
    color: "text-gray-800 dark:text-gray-200",
    category: "Backend",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-[#47A248]",
    category: "Database",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "text-[#06B6D4]",
    category: "Styling",
  },
  {
    name: "Bootstrap",
    icon: FaBootstrap,
    color: "text-[#7952B3]",
    category: "Styling",
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "text-[#F05032]",
    category: "Version Control",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    color: "text-gray-900 dark:text-white",
    category: "Official Profile",
    link: "https://github.com/PrathmeshPisal1108",
  },
  {
    name: "REST APIs",
    icon: SiPostman,
    color: "text-[#FF6C37]",
    category: "Architecture",
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full min-h-screen py-16 sm:py-20 md:py-24 bg-white dark:bg-slate-950 text-black dark:text-white overflow-hidden transition-colors duration-500"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Dot Grid Background */}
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
            Technical Arsenal
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            My <span className="text-cyan-500">Skills</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-3 rounded-full" />
          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Technologies, libraries, and developer tools I utilize to craft scalable,
            responsive, and high-performance web applications.
          </p>
        </motion.div>

        {/* Skills Grid (Responsive: 2 cols on mobile, 3 on tablet, 4 on desktop, 6 on xl) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3.5 sm:gap-5 md:gap-6">
          {skills.map((item, index) => {
            const Icon = item.icon;
            const CardWrapper = item.link ? "a" : "div";
            const wrapperProps = item.link
              ? {
                  href: item.link,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  title: `Visit official ${item.name} profile`,
                }
              : {};

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                viewport={{ once: true }}
              >
                <CardWrapper
                  {...wrapperProps}
                  className="
                    group relative flex flex-col items-center justify-center
                    bg-white dark:bg-slate-900
                    border border-gray-200 dark:border-slate-800
                    rounded-2xl
                    p-4 sm:p-6
                    text-center
                    shadow-sm hover:shadow-lg hover:shadow-cyan-500/10
                    hover:border-cyan-500/50 dark:hover:border-cyan-500/50
                    transition-all duration-300
                    hover:-translate-y-1.5
                    cursor-default
                    h-full
                  "
                >
                  {/* Category Pill Tag */}
                  <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400 mb-3">
                    {item.category}
                  </span>

                  {/* Skill Icon */}
                  <div
                    className={`
                      text-3xl sm:text-4xl md:text-5xl mb-3
                      transition-transform duration-300
                      group-hover:scale-110
                      ${item.color}
                    `}
                  >
                    <Icon />
                  </div>

                  {/* Skill Name */}
                  <h3 className="text-sm sm:text-base font-bold text-gray-800 dark:text-gray-200">
                    {item.name}
                  </h3>

                  {/* Optional External Link Hint for GitHub */}
                  {item.link && (
                    <span className="mt-2 text-[11px] font-semibold text-cyan-600 dark:text-cyan-400 inline-flex items-center gap-1 group-hover:underline">
                      pisal2005 ↗
                    </span>
                  )}
                </CardWrapper>
              </motion.div>
            );
          })}
        </div>

        {/* Official GitHub Feature Showcase Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-gray-900 via-slate-900 to-slate-950 text-white border border-slate-800 shadow-xl"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-3xl sm:text-4xl text-cyan-400">
                <FaGithub />
              </div>
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold">
                    Official GitHub Profile
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30">
                    @PrathmeshPisal1108
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-gray-400 max-w-xl">
                  Explore full-stack source code, live repositories, MERN project commits, and latest web development experiments.
                </p>
              </div>
            </div>

            <a
              href="https://github.com/PrathmeshPisal1108"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 text-sm sm:text-base shrink-0"
            >
              <span>Visit Official GitHub</span>
              <FaArrowRight className="text-xs" />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;
