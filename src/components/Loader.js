import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FaCode } from "react-icons/fa";

function Loader() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 25);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-[#070b14] flex justify-center items-center z-[9999] overflow-hidden select-none">
      {/* 3D Perspective Grid Background */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ perspective: "1000px" }}
      >
        {/* Animated 3D floor grid */}
        <div 
          className="absolute inset-x-0 bottom-[-30%] h-[90%] opacity-25"
          style={{
            transform: "rotateX(65deg)",
            transformOrigin: "bottom center",
            backgroundImage: `
              linear-gradient(to right, rgba(6, 182, 212, 0.25) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(6, 182, 212, 0.25) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to top, black 30%, transparent 95%)",
            WebkitMaskImage: "linear-gradient(to top, black 30%, transparent 95%)",
          }}
        />

        {/* Animated 3D ceiling grid */}
        <div 
          className="absolute inset-x-0 top-[-30%] h-[90%] opacity-15"
          style={{
            transform: "rotateX(-65deg)",
            transformOrigin: "top center",
            backgroundImage: `
              linear-gradient(to right, rgba(59, 130, 246, 0.2) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(59, 130, 246, 0.2) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 30%, transparent 95%)",
          }}
        />
      </div>

      {/* Floating 3D Depth Rings & Background Orbs */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {/* Ambient Radial Core Glow */}
        <div className="w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-indigo-500/10 blur-3xl animate-pulse" />

        {/* 3D Orbit Ring 1 */}
        <motion.div
          animate={{
            rotateX: [60, 65, 60],
            rotateY: [0, 360],
            rotateZ: [0, 45, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute w-80 h-80 rounded-full border border-cyan-500/20 shadow-[0_0_30px_rgba(6,182,212,0.15)]"
        />

        {/* 3D Orbit Ring 2 */}
        <motion.div
          animate={{
            rotateX: [-60, -55, -60],
            rotateY: [360, 0],
            rotateZ: [45, 0, 45],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ transformStyle: "preserve-3d" }}
          className="absolute w-96 h-96 rounded-full border border-blue-500/15"
        />
      </div>

      {/* Center Loader Content Card */}
      <div className="relative z-10 text-center px-6 max-w-lg w-full flex flex-col items-center">
        {/* Center Floating Icon Badge */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mb-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-cyan-500/40 backdrop-blur-md flex items-center justify-center shadow-[0_0_25px_rgba(6,182,212,0.35)] relative z-10">
            <FaCode className="text-2xl text-cyan-400" />
          </div>
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-md opacity-50 animate-pulse" />
        </motion.div>

        {/* Name Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-2"
        >
          Prathmesh <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">Pisal</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-slate-400 text-sm sm:text-base tracking-widest uppercase font-medium mb-8"
        >
          Full Stack Developer
        </motion.p>

        {/* Smooth Modern Progress Bar */}
        <div className="w-full max-w-xs sm:max-w-sm">
          {/* Status Label + Percentage */}
          <div className="flex justify-between items-center text-xs text-slate-400 mb-2 font-mono">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping inline-block" />
              Initialising Environment...
            </span>
            <span className="text-cyan-400 font-semibold">{progress}%</span>
          </div>

          {/* Bar Container */}
          <div className="h-1.5 w-full bg-slate-900/90 border border-slate-800 rounded-full overflow-hidden p-0.5 shadow-inner">
            <motion.div
              style={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-500 rounded-full shadow-[0_0_12px_rgba(6,182,212,0.8)] transition-all duration-75 ease-out"
            />
          </div>

          {/* Micro details / Tech dots */}
          <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500 font-mono">
            <span>REACT</span>
            <span>•</span>
            <span>NODE</span>
            <span>•</span>
            <span>TAILWIND</span>
            <span>•</span>
            <span>PORTFOLIO</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loader;
