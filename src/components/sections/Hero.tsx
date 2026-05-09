import { motion } from 'framer-motion';
import { Download, Mail, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-6"
          >
            <div className="inline-block">
              <span className="px-4 py-1.5 rounded-full text-xs font-medium bg-marine-800/80 border border-aqua-500/30 text-aqua-300 uppercase tracking-wider backdrop-blur-sm">
                Aspiring Cyber Security Analyst
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Hi, I'm <br />
              <span className="marine-gradient-text">Vanshika Thapa</span>
            </h1>
            
            <p className="text-lg md:text-xl text-pearl-200/80 max-w-xl leading-relaxed">
              Cybersecurity student, tech builder, academic achiever, leader, and creative storyteller. 
              Exploring the depth of technology the way one explores the ocean — layer by layer.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <a href="#projects" className="group relative px-6 py-3 rounded-full bg-aqua-500 text-marine-950 font-semibold overflow-hidden transition-all hover:scale-105 box-glow flex items-center gap-2">
                <span className="relative z-10">View Projects</span>
                <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="group px-6 py-3 rounded-full glass hover:bg-marine-800/80 border border-pearl-200/20 text-pearl-100 font-medium transition-all hover:border-aqua-500/50 flex items-center gap-2">
                <Download size={18} className="group-hover:-translate-y-1 transition-transform" />
                <span>Resume</span>
              </a>
            </div>

            <div className="flex items-center gap-6 mt-6">
              <a href="https://linkedin.com/in/vanshika-thapa/" target="_blank" rel="noopener noreferrer" className="text-pearl-200 hover:text-aqua-400 transition-colors">
                <FaLinkedin size={24} />
              </a>
              <a href="https://github.com/vanshika-thapa" target="_blank" rel="noopener noreferrer" className="text-pearl-200 hover:text-aqua-400 transition-colors">
                <FaGithub size={24} />
              </a>
              <a href="mailto:vanshikathapa0009@gmail.com" className="text-pearl-200 hover:text-aqua-400 transition-colors">
                <Mail size={24} />
              </a>
            </div>
          </motion.div>

          {/* Decorative element for hero right side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <div className="w-80 h-80 rounded-full bg-aqua-500/10 blur-3xl absolute mix-blend-screen animate-pulse" />
            <div className="w-64 h-64 rounded-full border border-aqua-500/20 absolute animate-[spin_20s_linear_infinite]" />
            <div className="w-72 h-72 rounded-full border border-aqua-400/10 absolute animate-[spin_30s_linear_infinite_reverse]" />
            
            <div className="relative z-10 glass-card p-6 rounded-2xl w-full max-w-sm" style={{ background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.8) 0%, rgba(2, 6, 23, 0.95) 100%)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}>
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-pearl-200/50 ml-2 font-mono">terminal.exe</span>
              </div>
              <div className="font-mono text-sm text-aqua-300 flex flex-col gap-2">
                <p>&gt; sys.identity.load()</p>
                <p className="text-pearl-100">&gt; Status: <span className="text-green-400">Online</span></p>
                <p>&gt; sys.focus.get()</p>
                <p className="text-pearl-100">&gt; ["Threat Intelligence", "Vulnerability Assessment", "Product Strategy"]</p>
                <p className="mt-2 animate-pulse">_</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
