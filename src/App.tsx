/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { HeroSection } from "./components/HeroSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { EducationSection } from "./components/EducationSection";
import { SkillsSection } from "./components/SkillsSection";
import { Navigation } from "./components/Navigation";
import resume from "./data/resume.json";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Public folder paths
  const profileImagePath = "/828A40DA-7680-40D6-80A2-148A5179F39E.JPEG";
  const resumeFilePath = "/SYED HASNAIN AHMAD(CV).pdf";

  return (
    <div className="relative min-h-screen text-white font-sans selection:bg-white/20">
      <AnimatedBackground />

      <AnimatePresence mode="wait">
        {showSplash ? (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505]"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="w-16 h-16 border-2 border-[#00ff7f] flex items-center justify-center shadow-[0_0_15px_rgba(0,255,127,0.3)] bg-[#0a0a0a]">
                <span className="text-3xl font-bold tracking-tighter text-white">SA</span>
              </div>
            </motion.div>
            
            <div className="w-48 h-[2px] bg-white/10 overflow-hidden">
              <motion.div
                className="h-full bg-[#00ff7f] shadow-[0_0_10px_rgba(0,255,127,0.5)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-4 text-[10px] font-mono tracking-[0.2em] text-[#00ff7f] uppercase opacity-70">Booting Interface</p>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative z-10 flex flex-col items-center"
          >
            <Navigation />
            
            <main className="w-full max-w-6xl px-4 sm:px-8 lg:px-12 flex flex-col gap-24 pb-24 pt-32">
              
              {/* --- Hero & Image Wrapper --- */}
              <div className="flex flex-col md:flex-row items-center justify-between gap-12 w-full">
                
                {/* Left Side: Text & Actions */}
                <div className="flex-1 w-full order-2 md:order-1 flex flex-col items-start gap-8">
                  <HeroSection />
                  
                  {/* Download CV Button Integration */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <a
                      href={resumeFilePath}
                      download="Syed_Hasnain_Ahmad_CV.pdf"
                      className="group relative px-8 py-3 overflow-hidden border border-[#00ff7f] text-[#00ff7f] font-mono text-xs uppercase tracking-[0.2em] transition-all hover:text-black"
                    >
                      <div className="absolute inset-0 w-0 bg-[#00ff7f] transition-all duration-300 group-hover:w-full -z-10"></div>
                      Download CV (PDF)
                    </a>
                  </motion.div>
                </div>

                {/* Right Side: Profile Image (Original Colors) */}
                <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="relative group order-1 md:order-2 shrink-0"
                >
                  <div className="absolute -inset-2 bg-[#00ff7f] rounded-full blur opacity-20 group-hover:opacity-40 transition duration-700"></div>
                  
                  <div className="relative w-48 h-48 md:w-72 md:h-72 rounded-full border-2 border-[#00ff7f]/40 overflow-hidden bg-[#0a0a0a] p-1">
                     <div className="w-full h-full rounded-full overflow-hidden border border-white/10 bg-[#111]">
                        <img 
                          src={profileImagePath} 
                          alt="Syed Hasnain Ahmad" 
                          className="w-full h-full object-cover brightness-[0.95] group-hover:brightness-100 transition-all duration-700 scale-105 group-hover:scale-100"
                          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                        />
                     </div>
                  </div>

                  <div className="absolute bottom-6 -left-4 bg-[#00ff7f] text-black text-[10px] font-black px-3 py-1 uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] z-20">
                    Graphics Designer
                  </div>
                  <div className="absolute bottom-16 -left-4 bg-[#00ff7f] text-black text-[10px] font-black px-3 py-1 uppercase tracking-widest shadow-[4px_4px_0px_rgba(0,0,0,1)] z-20">
                    Wed Develpoer
                  </div>
                </motion.div>

              </div>

              <ExperienceSection />
              <SkillsSection />
              <EducationSection />
            </main>

            <footer className="w-full border-t border-[#1a1a1a] bg-black/50 py-10 backdrop-blur-sm mt-auto">
              <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex gap-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest flex-wrap justify-center md:justify-start">
                  <div>{resume.basics.phone}</div>
                  <div>{resume.basics.email}</div>
                  <div>{resume.basics.location}</div>
                </div>
                <div className="flex flex-col items-end opacity-20 pointer-events-none">
                  <div className="text-6xl sm:text-8xl font-black italic select-none">24/7</div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#00ff7f]">Available for Global Projects</div>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}