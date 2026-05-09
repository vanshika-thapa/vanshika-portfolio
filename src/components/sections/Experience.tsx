import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase } from 'lucide-react';

const experienceData = [
  {
    role: "Vice President | Former Secretary & Marketing Manager",
    company: "Cyber Squad MRU",
    duration: "03/2024 – Present",
    description: "Organized and led cybersecurity awareness sessions, workshops, technical talks, and hands-on sessions. Contributed to Capture The Flag activities, student mentoring, event planning, and cybersecurity community building."
  },
  {
    role: "Founder",
    company: "Vaneecian",
    duration: "Strategic AI-powered venture",
    description: "AI-powered jewellery recommendation concept where users upload outfit images and receive matching jewellery suggestions. Focus on fashion-tech, personalization, product strategy, and commercialization."
  },
  {
    role: "Operations Executive",
    company: "Dfree Novelish OPC Pvt. Ltd.",
    duration: "06/2025 – 08/2025",
    description: "Monitored workflows and digital engagement metrics. Assisted in data analysis, reporting, coordination, and operational improvements."
  }
];

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-24 px-6 relative z-10 bg-marine-950/50">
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
              <Briefcase className="text-aqua-400 w-8 h-8" />
              Experience
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-aqua-500/50 to-transparent flex-1 hidden sm:block" />
          </div>

          <div className="space-y-8">
            {experienceData.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 md:p-8 rounded-xl relative overflow-hidden group"
              >
                {/* Hover glow effect */}
                <div className="absolute top-0 left-0 w-1 bg-aqua-500 h-full transform origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300" />
                
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-pearl-100">{item.role}</h3>
                    <h4 className="text-lg text-aqua-300">{item.company}</h4>
                  </div>
                  <span className="inline-block px-3 py-1 bg-marine-800/80 rounded border border-white/5 text-aqua-100 text-sm font-mono whitespace-nowrap h-fit">
                    {item.duration}
                  </span>
                </div>
                <p className="text-pearl-200/80 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
