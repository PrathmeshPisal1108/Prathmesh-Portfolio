import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaGraduationCap,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaArrowRight,
  FaCode,
} from "react-icons/fa";

function Experience() {
  const timelineData = [
    {
      type: "work",
      typeLabel: "Work Experience",
      period: "2025 - Present",
      title: "Full Stack Developer",
      institution: "Creative Design & Multimedia Institute (CDMI)",
      location: "Vadodara, India",
      icon: FaBriefcase,
      color: "text-cyan-500",
      badgeBg: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
      description:
        "Building scalable web applications using the MERN stack. Developing responsive frontend interfaces with React.js and Tailwind CSS, creating RESTful API architectures with Node.js and Express.js, and integrating secure MongoDB databases.",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
    },
    {
      type: "education",
      typeLabel: "Bachelor Degree",
      period: "2024 - 2027",
      title: "B.Tech in Computer Science Engineering",
      institution: "Parul University",
      location: "Vadodara, Gujarat",
      icon: FaGraduationCap,
      color: "text-blue-500",
      badgeBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30",
      description:
        "Pursuing Bachelor of Technology in CSE. Deepening knowledge in Full Stack Web Development, Advanced Data Structures, Database Systems, Software Engineering methodologies, and modern cloud technologies.",
      skills: ["Full Stack Development", "Data Structures", "DBMS", "Software Engineering"],
    },
    {
      type: "education",
      typeLabel: "Diploma Degree",
      period: "2021 - 2024",
      title: "Diploma in Computer Science",
      institution: "Parul University",
      location: "Vadodara, Gujarat",
      icon: FaGraduationCap,
      color: "text-teal-500",
      badgeBg: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30",
      description:
        "Completed diploma focusing on core programming, web design, and database basics. Built several responsive web applications utilizing React, JavaScript, Tailwind CSS, Bootstrap, C, C++, and Python.",
      skills: ["React", "JavaScript", "Tailwind CSS", "Bootstrap", "C/C++", "Python"],
    },
    {
      type: "education",
      typeLabel: "Schooling",
      period: "2010 - 2020",
      title: "High School Education",
      institution: "Baroda Public School",
      location: "Vadodara, Gujarat",
      icon: FaGraduationCap,
      color: "text-purple-500",
      badgeBg: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30",
      description:
        "Completed primary and secondary education with foundational coursework in mathematics, computer basics, and science.",
      skills: ["Academic Excellence", "Computer Fundamentals"],
    },
  ];

  return (
    <section
      id="experience"
      className="relative w-full min-h-screen py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-slate-950 text-black dark:text-white overflow-hidden transition-colors duration-500"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-10 dark:opacity-15 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm font-semibold mb-3">
            Career & Education
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Experience & <span className="text-cyan-500">Education</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-3 rounded-full" />
          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            My academic foundation and professional journey in software development
            and engineering.
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative">

          {/* Vertical Timeline Guide Line */}
          {/* Mobile: Left side (left-4), Desktop: Centered (md:left-1/2) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-teal-400 to-blue-600 md:-translate-x-1/2" />

          {/* Timeline Cards */}
          <div className="space-y-8 sm:space-y-12">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex items-center ${
                    isEven ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-4 border-cyan-500 shadow-md z-20 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-cyan-500" />
                  </div>

                  {/* Card Content Block */}
                  <div className="ml-10 sm:ml-12 md:ml-0 w-[calc(100%-2.5rem)] md:w-1/2 md:px-8">
                    <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 shadow-sm hover:shadow-lg hover:border-cyan-500/40 transition-all duration-300">

                      {/* Header Row: Type Badge + Period */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${item.badgeBg}`}
                        >
                          <Icon className="text-xs" />
                          <span>{item.typeLabel}</span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400">
                          <FaCalendarAlt className="text-xs text-cyan-500" />
                          <span>{item.period}</span>
                        </span>
                      </div>

                      {/* Title & Institution */}
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                        {item.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-300">
                        <span className="font-semibold text-cyan-600 dark:text-cyan-400">
                          {item.institution}
                        </span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1 text-gray-500 dark:text-gray-400">
                          <FaMapMarkerAlt className="text-xs" />
                          <span>{item.location}</span>
                        </span>
                      </div>

                      {/* Description */}
                      <p className="mt-3.5 text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.description}
                      </p>

                      {/* Skills/Tags */}
                      {item.skills && (
                        <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-gray-100 dark:border-slate-800">
                          {item.skills.map((skill, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-2.5 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-gray-300 text-[11px] sm:text-xs font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Official GitHub Portfolio Code Verification Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-14 sm:mt-18 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-gray-900 via-slate-900 to-slate-950 text-white border border-slate-800 shadow-xl"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <div className="flex items-center gap-4 text-center md:text-left flex-col sm:flex-row">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-3xl sm:text-4xl text-cyan-400">
                <FaCode />
              </div>
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                  <h3 className="text-xl sm:text-2xl font-bold">
                    Verify Project Experience on GitHub
                  </h3>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-semibold border border-cyan-500/30">
                    PrathmeshPisal1108
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-gray-400 max-w-xl">
                  Review practical implementations, commits, and source code supporting my work experience and coursework.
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
              <span>Explore GitHub Repositories</span>
              <FaArrowRight className="text-xs" />
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;
