import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Brain, Sparkles, Navigation } from 'lucide-react';

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const cards = [
    {
      icon: <Shield className="w-8 h-8 text-aqua-400" />,
      title: "Cyber Security",
      desc: "Passionate about security monitoring, threat detection, and vulnerability assessment."
    },
    {
      icon: <Brain className="w-8 h-8 text-purple-400" />,
      title: "Product Thinking",
      desc: "Combining analytical thinking with strategic AI-powered ventures and product planning."
    },
    {
      icon: <Navigation className="w-8 h-8 text-blue-400" />,
      title: "Leadership",
      desc: "Vice President of MRU Cyber Squad, leading awareness sessions and CTFs."
    },
    {
      icon: <Sparkles className="w-8 h-8 text-teal-400" />,
      title: "Creative Expression",
      desc: "Bringing creativity through design, storytelling, dance, and theatre."
    }
  ];

  return (
    <section id="about" className="py-24 px-6 relative z-10 bg-marine-950/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl md:text-4xl font-bold">About <span className="text-aqua-400">Me</span></h2>
            <div className="h-[1px] bg-gradient-to-r from-aqua-500/50 to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-pearl-200/90 leading-relaxed space-y-6">
              <p>
                I am a B.Tech CSE student specializing in Cyber Security and Threat Intelligence at Manav Rachna University. 
                My journey in tech is driven by an insatiable curiosity to understand how systems work and how to protect them.
              </p>
              <p>
                I believe that effective cybersecurity isn't just about technical prowess; it's about <strong className="text-aqua-300 font-medium">product thinking, clear communication, and understanding human behavior.</strong> 
              </p>
              <p className="border-l-2 border-aqua-500 pl-4 italic text-pearl-100">
                "I like exploring the depth of technology the way one explores the ocean — layer by layer."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cards.map((card, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  className="glass-card p-6 rounded-xl hover:-translate-y-1 transition-transform"
                >
                  <div className="mb-4 bg-marine-800/50 w-14 h-14 rounded-lg flex items-center justify-center border border-white/5">
                    {card.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-pearl-100 mb-2">{card.title}</h3>
                  <p className="text-sm text-pearl-200/70">{card.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
