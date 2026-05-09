import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Cpu } from 'lucide-react';

const skills = {
  "Cyber Security Tools": ["Wireshark", "Nmap", "Burp Suite", "Autopsy", "FTK Imager"],
  "Cyber Concepts": ["Phishing", "Honeypots", "Cryptography", "Steganography"],
  "Frameworks & Standards": ["ISO/IEC 27001", "NIST Cybersecurity Framework", "OWASP"],
  "Programming & Dev": ["C/C++", "Java OOP", "SQL", "HTML", "CSS", "JavaScript"],
  "Design & Soft Skills": ["Figma", "Canva", "Leadership", "Communication", "Event Management", "Public Speaking", "Creative Thinking"]
};

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-24 px-6 relative z-10 bg-marine-950/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
              <Cpu className="text-aqua-400 w-8 h-8" />
              Technical Arsenal
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-aqua-500/50 to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {Object.entries(skills).map(([category, items], idx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <h3 className="text-xl font-semibold text-pearl-100 mb-6 border-b border-aqua-500/20 pb-2 inline-block">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {items.map((skill, i) => (
                    <div 
                      key={i} 
                      className="px-4 py-2 rounded-full glass border border-pearl-200/10 hover:border-aqua-400 hover:bg-aqua-500/10 text-pearl-200 hover:text-aqua-300 transition-all cursor-default hover:scale-105"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
