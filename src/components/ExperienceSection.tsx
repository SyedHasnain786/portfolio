import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import resume from "../data/resume.json";
import { Plus, Minus, Briefcase } from "lucide-react";

export function ExperienceSection() {
  const [expandedIndex, setExpandedIndex] = useState<number>(0);

  return (
    <section id="experience" className="w-full relative">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-[#00ff7f] text-xs font-bold uppercase tracking-widest">Experience / Work</h2>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00ff7f] to-transparent hidden sm:block"></div>
      </div>

      <div className="flex flex-col gap-4">
        {resume.experience.map((job, idx) => {
          const isExpanded = expandedIndex === idx;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 * idx }}
              className={`bg-white/5 border backdrop-blur-md transition-colors duration-500 overflow-hidden relative rounded-none ${
                isExpanded ? "border-white/20" : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="absolute top-0 right-0 p-4 text-[10px] font-mono text-[#00ff7f] opacity-50">
                0{idx + 1} / EXP
              </div>
              <button
                className="w-full px-6 py-8 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between text-left focus:outline-none"
                onClick={() => setExpandedIndex(isExpanded ? -1 : idx)}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-12 h-12 flex items-center justify-center transition-colors border ${isExpanded ? 'border-[#00ff7f] text-[#00ff7f] shadow-[0_0_15px_rgba(0,255,127,0.3)]' : 'border-white/10 text-white/50'}`}>
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{job.role}</h3>
                    <p className="text-xs text-gray-400 italic mt-1">{job.company}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 mt-6 sm:mt-0 ml-18 sm:ml-0 pt-2 sm:pt-0">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{job.dates}</span>
                  <div className="w-8 h-8 border border-white/10 flex items-center justify-center">
                    {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="px-6 pb-10 sm:px-10 sm:pl-[6.5rem] border-t border-white/10 pt-6">
                      <ul className="space-y-4">
                        {job.bullets.map((bullet, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 + i * 0.1 }}
                            className="flex items-start gap-4 text-gray-400 text-sm leading-relaxed"
                          >
                            <span className="text-[#00ff7f] mt-1.5 text-[8px]">■</span>
                            <span className="flex-1">{bullet}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
