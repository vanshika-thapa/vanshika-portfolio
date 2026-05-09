import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FolderGit2, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Quick Heal Social Guard",
    tags: ["Product Proposal", "Cybersecurity", "Risk Analysis"],
    desc: "Cybersecurity product proposal focused on protecting users from social engineering and digital threats. Includes secure onboarding, trust-building, risk analysis, user journey planning, and data-driven mitigation strategies.",
    link: "#"
  },
  {
    title: "ManoMap Psychology App",
    tags: ["Frontend", "Data Flow", "Sentiment Analysis"],
    desc: "Psychology/well-being app with structured datasets and AI-driven sentiment analysis. Contributed to frontend development, feature logic, data flow, and report generation.",
    link: "https://manomap.web.app/"
  },
  {
    title: "Quick Heal Website Revamp",
    tags: ["UX", "Information Architecture", "Cybersecurity"],
    desc: "Product and UX proposal analyzing UX gaps, navigation issues, conversion drop-offs, information architecture, and cybersecurity service clarity.",
    link: "#"
  },
  {
    title: "Vaneecian",
    tags: ["AI", "Fashion-Tech", "Startup"],
    desc: "AI-based jewellery recommendation startup idea. Combines fashion, AI, e-commerce, and personalization. Strategic venture focusing on product strategy and commercialization.",
    link: "https://capstone-vaneecian-main.web.app/"
  }
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="projects" className="py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
              <FolderGit2 className="text-aqua-400 w-8 h-8" />
              Projects & Proposals
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-aqua-500/50 to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-card p-6 md:p-8 rounded-xl flex flex-col h-full group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-full bg-aqua-500/10 flex items-center justify-center border border-aqua-500/30 group-hover:bg-aqua-500/20 transition-colors">
                    <FolderGit2 className="text-aqua-400 w-6 h-6" />
                  </div>
                  <a 
                    href={project.link} 
                    target={project.link !== "#" ? "_blank" : "_self"} 
                    rel={project.link !== "#" ? "noopener noreferrer" : ""}
                    className="text-pearl-200/50 hover:text-aqua-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>
                
                <h3 className="text-2xl font-bold text-pearl-100 mb-3">{project.title}</h3>
                
                <p className="text-pearl-200/70 mb-6 flex-grow leading-relaxed">
                  {project.desc}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-mono text-aqua-300 bg-aqua-500/10 px-2.5 py-1 rounded-md border border-aqua-500/20">
                      {tag}
                    </span>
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
