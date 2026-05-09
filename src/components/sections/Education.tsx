import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap } from 'lucide-react';

const educationData = [
  {
    degree: "B.Tech CSE, Cyber Security and Threat Intelligence",
    institution: "Manav Rachna University",
    duration: "2023 – 2027",
    score: "CGPA: 9.39",
    description: "Specializing in cyber security, participating in CTFs, and leading the university Cyber Squad."
  },
  {
    degree: "XII CBSE",
    institution: "Carmel Convent School",
    duration: "2023",
    score: "91.8%",
    description: "Completed higher secondary education with a strong foundation in sciences."
  },
  {
    degree: "X CBSE",
    institution: "Carmel Convent School",
    duration: "2021",
    score: "95.6%",
    description: "Completed secondary education with excellent academic standing."
  }
];

export default function Education() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="education" className="py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16 justify-center">
            <div className="h-[1px] bg-gradient-to-l from-aqua-500/50 to-transparent flex-1 hidden sm:block" />
            <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
              <GraduationCap className="text-aqua-400 w-8 h-8" />
              Education
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-aqua-500/50 to-transparent flex-1 hidden sm:block" />
          </div>

          <div className="relative border-l-2 border-aqua-500/20 ml-4 md:ml-0 md:pl-0">
            {educationData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="mb-12 relative pl-8 md:pl-0"
              >
                {/* Timeline dot */}
                <div className="absolute w-4 h-4 rounded-full bg-aqua-500 box-glow left-[-9px] md:left-[50%] md:-ml-[8px] top-1" />
                
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12 md:ml-auto'}`}>
                  <div className="glass-card p-6 rounded-xl hover:border-aqua-500/50 transition-colors">
                    <span className="text-aqua-300 font-mono text-sm block mb-2">{item.duration}</span>
                    <h3 className="text-xl font-bold text-pearl-100 mb-1">{item.degree}</h3>
                    <h4 className="text-md text-pearl-200/80 mb-3">{item.institution}</h4>
                    <p className="text-sm text-pearl-200/60 mb-3">{item.description}</p>
                    <div className="inline-block px-3 py-1 bg-marine-800/80 rounded border border-white/5 text-aqua-100 text-sm font-semibold">
                      {item.score}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
