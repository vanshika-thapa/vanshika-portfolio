import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, Star } from 'lucide-react';

const achievements = [
  {
    title: "Vice Chancellor's Excellence List",
    desc: "Recognized in the top 1% ranking for outstanding academic and leadership performance."
  },
  {
    title: "All-Rounder Recognition",
    desc: "Recognized as an All-Rounder for the year 2026-2027 by MREI and Bank of Baroda, with a cash prize of ₹31,000."
  },
  {
    title: "Invited Panelist",
    desc: "Panelist on 'Innovation = Quality' discussion, demonstrating strong communication skills and strategic influence."
  },
  {
    title: "Leadership Impact",
    desc: "Vice President of MRU Cyber Squad, driving cybersecurity awareness and CTF events."
  }
];

export default function Achievements() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="achievements" className="py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16 justify-center">
            <div className="h-[1px] bg-gradient-to-l from-aqua-500/50 to-transparent flex-1 hidden sm:block" />
            <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
              <Award className="text-aqua-400 w-8 h-8" />
              Achievements
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-aqua-500/50 to-transparent flex-1 hidden sm:block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass p-6 rounded-xl border-l-4 border-l-aqua-500 hover:bg-marine-800/50 transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <Star className="text-aqua-400 w-6 h-6 mt-1 flex-shrink-0 group-hover:rotate-12 transition-transform" />
                  <div>
                    <h3 className="text-lg font-bold text-pearl-100 mb-2">{item.title}</h3>
                    <p className="text-pearl-200/80 text-sm leading-relaxed">{item.desc}</p>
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
