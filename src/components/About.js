import { motion } from "framer-motion";
import {
  FaGithub,
  FaFileAlt,
  FaArrowRight,
  FaProjectDiagram,
  FaClock,
  FaLayerGroup,
  FaCheckCircle,
  FaMapMarkerAlt,
} from "react-icons/fa";
import profile from "../assets/profile.jpg";

function About() {
  const stats = [
    {
      value: "5+",
      label: "Projects Completed",
      icon: FaProjectDiagram,
      color: "text-cyan-500",
    },
    {
      value: "2+",
      label: "Years Experience",
      icon: FaClock,
      color: "text-teal-500",
    },
    {
      value: "10+",
      label: "Technologies Mastered",
      icon: FaLayerGroup,
      color: "text-blue-500",
    },
    {
      value: "100%",
      label: "Client Focused",
      icon: FaCheckCircle,
      color: "text-emerald-500",
    },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-slate-900 text-black dark:text-white flex items-center overflow-hidden transition-colors duration-500"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 right-5 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-5 w-72 sm:w-96 h-72 sm:h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-10 lg:px-16 z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm font-semibold mb-3">
            Get To Know Me
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            About <span className="text-cyan-500">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-3 rounded-full" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-center">

          {/* Left Column - Profile Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="w-full lg:col-span-5 flex justify-center"
          >
            <div className="relative p-3 sm:p-5 max-w-xs sm:max-w-sm md:max-w-md w-full">

              {/* Location Floating Pill */}
              <div className="absolute top-0 right-0 sm:top-2 sm:right-2 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 dark:bg-slate-800/95 backdrop-blur-md border border-cyan-500/30 shadow-md text-xs font-semibold text-gray-800 dark:text-gray-200">
                <FaMapMarkerAlt className="text-cyan-500" />
                <span>Vadodara, India</span>
              </div>

              {/* Profile Image with Modern Beveled Frame */}
              <div className="relative rounded-3xl p-2 sm:p-2.5 bg-gradient-to-tr from-cyan-500 via-teal-400 to-blue-600 shadow-xl shadow-cyan-500/20">
                <div className="relative rounded-[20px] overflow-hidden bg-white dark:bg-slate-950">
                  <img
                    src={profile}
                    alt="Prathmesh Pisal - Full Stack Developer"
                    className="
                      w-full
                      h-64 sm:h-80 md:h-96 lg:h-[400px]
                      object-cover
                      transition-transform
                      duration-500
                      hover:scale-105
                    "
                  />
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column - Text & Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="w-full lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Full Stack Developer &{" "}
              <span className="text-cyan-500">MERN Specialist</span>
            </h3>

            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              I am a dedicated Full Stack Developer with hands-on expertise in
              crafting high-performance, user-friendly, and modern web applications.
              My technology stack revolves around <span className="font-semibold text-cyan-600 dark:text-cyan-400">React.js, Node.js, Express.js, MongoDB,</span> and <span className="font-semibold text-cyan-600 dark:text-cyan-400">Tailwind CSS</span>.
            </p>

            <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg leading-relaxed text-gray-600 dark:text-gray-300">
              I take pride in translating complex business requirements into intuitive user
              interfaces backed by scalable server architectures and secure REST APIs.
              Committed to continuous learning, clean code standards, and delivering
              value in every project.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 mt-6 sm:mt-8 w-full">
              {stats.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl border border-gray-200/80 dark:border-slate-700/80 shadow-sm hover:shadow-md transition-shadow text-center lg:text-left flex flex-col sm:flex-row items-center sm:items-start gap-3"
                  >
                    <div className={`p-2.5 rounded-xl bg-gray-100 dark:bg-slate-700/80 ${item.color}`}>
                      <Icon className="text-xl sm:text-2xl" />
                    </div>
                    <div>
                      <h4 className={`text-2xl sm:text-3xl font-extrabold ${item.color}`}>
                        {item.value}
                      </h4>
                      <p className="mt-0.5 text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">
                        {item.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Buttons (Resume, GitHub, Contact) */}
            <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start items-center gap-3.5 sm:gap-4 w-full sm:w-auto">

              {/* View/Download Resume */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Prathmesh_Pisal_Resume.pdf"
                className="w-full sm:w-auto bg-cyan-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-cyan-600 shadow-md shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <FaFileAlt className="text-sm" />
                <span>View Resume</span>
              </a>

              {/* Official GitHub Profile */}
              <a
                href="https://github.com/PrathmeshPisal1108"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gray-900 dark:bg-slate-800 text-white px-6 py-3 rounded-xl font-semibold hover:bg-black dark:hover:bg-slate-700 border border-gray-700/50 shadow-md transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <FaGithub className="text-lg" />
                <span>GitHub Profile</span>
              </a>

              {/* Contact Me */}
              <a
                href="#contact"
                className="w-full sm:w-auto border-2 border-cyan-500 text-cyan-600 dark:text-cyan-400 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>Contact Me</span>
                <FaArrowRight className="text-xs" />
              </a>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default About;
