import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import resume from "../data/resume.json";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Experience", href: "#experience" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          <div className="w-12 h-12 border-2 border-[#00ff7f] flex items-center justify-center shadow-[0_0_15px_rgba(0,255,127,0.3)] cursor-pointer bg-[#0a0a0a]" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="text-xl font-bold tracking-tighter text-white">SA</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500 hover:text-[#00ff7f] transition-colors"
              >
                {link.name}
              </button>
            ))}
            <a 
              href={`mailto:${resume.basics.email}`}
              className="px-6 py-3 border border-white/20 text-[10px] font-mono uppercase tracking-widest hover:bg-white/10 transition-all text-white font-bold inline-block"
            >
              Contact
            </a>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="md:hidden p-2 text-white border border-[#00ff7f] shadow-[0_0_10px_rgba(0,255,127,0.2)] bg-[#0a0a0a]"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5 text-[#00ff7f]" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0a0a0a] border-8 border-[#1a1a1a] flex flex-col items-center justify-center"
          >
            {/* Background mesh for mobile menu */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none"
              style={{ backgroundImage: "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)", backgroundSize: "40px 40px" }}
            ></div>

            <button 
              className="absolute top-6 right-6 p-2 text-gray-500 hover:text-[#00ff7f] z-10"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="flex flex-col items-center gap-8 z-10">
              {navLinks.map((link) => (
                <motion.button
                  key={link.name}
                  onClick={() => scrollTo(link.href)}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-2xl sm:text-4xl font-bold tracking-tight hover:text-[#00ff7f] transition-colors"
                >
                  {link.name}
                </motion.button>
              ))}
              <motion.a 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                href={`mailto:${resume.basics.email}`}
                className="mt-8 px-8 py-4 bg-[#00ff7f] text-black font-bold uppercase text-xs tracking-widest hover:shadow-[0_0_25px_rgba(0,255,127,0.5)] transition-all"
              >
                Contact Me
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
