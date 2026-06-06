import { motion } from "motion/react";
import resume from "../data/resume.json";
import { Download, ChevronDown } from "lucide-react";

export function HeroSection() {
  const { name, title, summary } = resume.basics;
  
  // Split name for animation
  const names = name.split(" ");
  
  const scrollToExperience = () => {
    document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="min-h-[85vh] flex flex-col justify-center pt-20 relative">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="max-w-4xl"
      >
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[#00ff7f] font-mono text-sm tracking-[0.3em] uppercase mb-4"
        >
          {title}
        </motion.p>
        
        <h1 className="text-6xl sm:text-7xl lg:text-[7rem] font-bold tracking-tight leading-[0.9] mb-6">
          {names.map((n, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 50, skewX: -5 }}
              animate={{ opacity: 1, y: 0, skewX: 0 }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={n.toLowerCase() === "ahmad" ? "block text-transparent bg-clip-text bg-gradient-to-r from-white to-[#555]" : "block"}
            >
              {n}
            </motion.span>
          ))}
        </h1>

        <h2 className="text-xl sm:text-2xl font-light text-gray-400 mb-8 flex items-center gap-3">
          <motion.span 
            animate={{ opacity: [1, 0.4, 1] }} 
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-[#00ff7f] rounded-full"
          ></motion.span>
          {title} + FRONT-END ENGINEER
        </h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-sm md:text-base text-gray-400 max-w-md leading-relaxed mb-10"
        >
          {summary}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="flex flex-wrap items-center gap-6"
        >
          <button 
            onClick={scrollToExperience}
            className="flex items-center justify-center bg-[#00ff7f] text-black hover:bg-[#00ff7f] hover:text-black h-14 px-8 font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_25px_rgba(0,255,127,0.5)] transition-all"
          >
            VIEW EXPERIENCE
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center justify-center bg-transparent hover:text-white border border-white/20 hover:border-white/40 hover:bg-white/10 text-white h-14 px-8 font-bold text-xs uppercase tracking-widest transition-all gap-2"
          >
            <Download className="w-4 h-4" />
            RESUME PDF
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity hidden sm:flex"
        onClick={scrollToExperience}
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] transform rotate-90 translate-y-6 mb-12">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-white" />
        </motion.div>
      </motion.div>
    </section>
  );
}
