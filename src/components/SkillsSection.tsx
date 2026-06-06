import { motion } from "motion/react";
import resume from "../data/resume.json";

export function SkillsSection() {
  return (
    <section id="skills" className="w-full relative">
       <div className="flex items-center gap-4 mb-16">
        <h2 className="text-[#00ff7f] text-xs font-bold uppercase tracking-widest">Core Capabilities</h2>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00ff7f] to-transparent hidden sm:block"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {resume.skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 * idx }}
          >
            <div className="bg-white/5 border border-white/10 p-6 backdrop-blur-md h-full relative group hover:border-white/20 transition-all">
              <div className="absolute top-0 right-0 p-3 text-[10px] font-mono text-[#00ff7f] opacity-30 group-hover:opacity-100 transition-opacity">
                0{idx + 1}
              </div>
              <h3 className="text-[10px] text-gray-500 uppercase tracking-widest mb-6 border-b border-white/10 pb-3 inline-block">
                {skillGroup.category}
              </h3>
              <div className="flex flex-col gap-2">
                 {skillGroup.items.map((skill, sIdx) => (
                    <div key={sIdx} className="text-xs font-bold text-white tracking-wide border-l-2 border-transparent hover:border-[#00ff7f] pl-2 transition-colors cursor-default py-1">
                      {skill}
                    </div>
                 ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
