import { motion } from "motion/react";
import resume from "../data/resume.json";
import { GraduationCap } from "lucide-react";

export function EducationSection() {
  return (
    <section id="education" className="w-full relative">
       <div className="flex items-center gap-4 mb-12">
        <h2 className="text-[#00ff7f] text-xs font-bold uppercase tracking-widest">Academic Pathway</h2>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#00ff7f] to-transparent hidden sm:block"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resume.education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 * idx }}
            className="group relative p-6 bg-white/5 border border-white/10 backdrop-blur-md hover:border-[#00ff7f] transition-all"
          >
            <div className="absolute -left-px top-0 w-[2px] h-0 bg-[#00ff7f] group-hover:h-full transition-all duration-300"></div>
            
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 border border-white/10 flex items-center justify-center text-gray-500 group-hover:text-[#00ff7f] transition-colors">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="text-[10px] font-mono text-gray-500 bg-black/20 px-2 py-1 border border-white/5">{edu.dates}</div>
            </div>
            
            <h3 className="text-sm font-bold leading-tight mb-2 pr-4">{edu.degree}</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-wider">{edu.institution}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
