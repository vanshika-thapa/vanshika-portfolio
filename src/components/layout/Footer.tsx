import { Mail, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/5 bg-marine-950/80 backdrop-blur-md pt-16 pb-8 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          
          <div className="text-center md:text-left">
            <a href="#" className="text-3xl font-bold marine-gradient-text tracking-tighter block mb-2">
              VT.
            </a>
            <p className="text-pearl-200/60 text-sm max-w-xs">
              Aspiring Cyber Security Analyst exploring the depth of technology layer by layer.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://linkedin.com/in/vanshika-thapa/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-aqua-500/20 hover:text-aqua-300 transition-colors text-pearl-200">
              <FaLinkedin size={20} />
            </a>
            <a href="https://github.com/vanshika-thapa" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-aqua-500/20 hover:text-aqua-300 transition-colors text-pearl-200">
              <FaGithub size={20} />
            </a>
            <a href="mailto:vanshikathapa0009@gmail.com" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-aqua-500/20 hover:text-aqua-300 transition-colors text-pearl-200">
              <Mail size={20} />
            </a>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs text-pearl-200/40">
          <p>© {new Date().getFullYear()} Vanshika Thapa. All rights reserved.</p>
          
          <button 
            onClick={scrollToTop}
            className="mt-4 md:mt-0 flex items-center gap-2 hover:text-aqua-400 transition-colors group"
          >
            Back to top
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
