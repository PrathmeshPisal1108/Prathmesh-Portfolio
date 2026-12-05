import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaCheckCircle,
} from "react-icons/fa";

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        form.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(() => {
        setLoading(false);
        setStatus({
          type: "success",
          message: "Thank you! Your message has been sent successfully.",
        });
        form.current.reset();
      })
      .catch(() => {
        setLoading(false);
        setStatus({
          type: "error",
          message: "Failed to send message. Please reach out via direct email.",
        });
      });
  };

  const contactDetails = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "prathmesh11.pisal@gmail.com",
      href: "mailto:prathmesh11.pisal@gmail.com",
      color: "text-cyan-500",
      bg: "bg-cyan-500/10",
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: "+91 98247 15430",
      href: "tel:+919824715430",
      color: "text-teal-500",
      bg: "bg-teal-500/10",
    },
    {
      icon: FaMapMarkerAlt,
      label: "Location",
      value: "Vadodara, Gujarat, India",
      href: "https://maps.google.com/?q=Vadodara,Gujarat,India",
      color: "text-blue-500",
      bg: "bg-blue-500/10",
    },
    {
      icon: FaGithub,
      label: "Official GitHub",
      value: "github.com/PrathmeshPisal1108",
      href: "https://github.com/PrathmeshPisal1108",
      color: "text-gray-900 dark:text-white",
      bg: "bg-gray-100 dark:bg-slate-800",
    },
  ];

  return (
    <section
      id="contact"
      className="relative min-h-screen py-16 sm:py-20 md:py-24 bg-gray-50 dark:bg-slate-950 text-black dark:text-white flex items-center overflow-hidden transition-colors duration-500"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-20 left-10 w-72 sm:w-96 h-72 sm:h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-blue-600/10 dark:bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle Dot Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-10 dark:opacity-15 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto w-full px-4 sm:px-6 md:px-8 lg:px-12 z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm font-semibold mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Contact <span className="text-cyan-500">Me</span>
          </h2>
          <div className="w-16 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mt-3 rounded-full" />
          <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Have a project in mind, looking for a developer, or want to collaborate?
            Feel free to reach out anytime.
          </p>
        </motion.div>

        {/* Contact Layout Grid (Mobile: Stacked, Desktop: 12-column) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-12 items-start">

          {/* Left Column - Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between h-full"
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Let's Discuss Your Next <span className="text-cyan-500">Project</span>
              </h3>

              <p className="mt-3.5 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                I am actively seeking full-time opportunities, internships, and freelance projects.
                Whether you have a question or simply want to connect, my inbox is always open.
              </p>

              {/* Contact Info Cards */}
              <div className="mt-7 sm:mt-8 space-y-3.5 sm:space-y-4">
                {contactDetails.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={index}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:border-cyan-500/40 transition-all duration-300"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center text-xl shrink-0 transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          {item.label}
                        </p>
                        <p className="text-sm sm:text-base font-bold text-gray-900 dark:text-white truncate group-hover:text-cyan-500 transition-colors">
                          {item.value}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Social Network Quick Dock */}
            <div className="mt-8 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-3">
                Social Profiles
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/PrathmeshPisal1108"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 hover:text-cyan-500 hover:scale-110 transition-all"
                  aria-label="GitHub Profile"
                >
                  <FaGithub className="text-xl" />
                </a>
                <a
                  href="https://www.linkedin.com/in/prathmesh-pisal/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-gray-200 hover:text-blue-500 hover:scale-110 transition-all"
                  aria-label="LinkedIn Profile"
                >
                  <FaLinkedin className="text-xl" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Message Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 sm:p-8 md:p-10 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-lg shadow-gray-200/50 dark:shadow-none"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Send a Message
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-6">
              Fill out the form below and I will respond to your inquiry as soon as possible.
            </p>

            <form ref={form} onSubmit={sendEmail} className="space-y-4 sm:space-y-5">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. John Doe"
                    required
                    className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-black dark:text-white text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                    Your Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. john@example.com"
                    required
                    className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-black dark:text-white text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="e.g. Project Inquiry / Job Opportunity"
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-black dark:text-white text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Describe your project, timeline, or inquiry..."
                  required
                  className="w-full px-4 py-3 sm:py-3.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-black dark:text-white text-sm outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                />
              </div>

              {/* Feedback Alert */}
              {status.message && (
                <div
                  className={`p-3.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 ${
                    status.type === "success"
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                      : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/30"
                  }`}
                >
                  {status.type === "success" && <FaCheckCircle className="text-base shrink-0" />}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 sm:py-4 rounded-xl bg-cyan-500 hover:bg-cyan-600 disabled:opacity-60 text-white font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-cyan-500/25 hover:-translate-y-0.5 text-sm sm:text-base cursor-pointer"
              >
                <FaPaperPlane className="text-sm" />
                <span>{loading ? "Sending Message..." : "Send Message"}</span>
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
