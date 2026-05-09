import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="contact" className="py-24 px-6 relative z-10">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >


          <div className="max-w-3xl mx-auto flex flex-col items-center text-center space-y-12">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-pearl-100">Let's Connect</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
              <a href="mailto:vanshikathapa0009@gmail.com" className="glass-card p-6 rounded-2xl flex flex-col items-center text-center gap-4 group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-full bg-aqua-500/10 border border-aqua-500/20 flex items-center justify-center group-hover:bg-aqua-500/20 group-hover:border-aqua-500/50 transition-all">
                  <Mail className="text-aqua-400 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-pearl-200/60 font-mono mb-2">Email</p>
                  <p className="text-pearl-100 font-medium group-hover:text-aqua-300 transition-colors">vanshikathapa0009@gmail.com</p>
                </div>
              </a>

              <a href="tel:+918800404134" className="glass-card p-6 rounded-2xl flex flex-col items-center text-center gap-4 group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-full bg-aqua-500/10 border border-aqua-500/20 flex items-center justify-center group-hover:bg-aqua-500/20 group-hover:border-aqua-500/50 transition-all">
                  <Phone className="text-aqua-400 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-pearl-200/60 font-mono mb-2">Phone</p>
                  <p className="text-pearl-100 font-medium group-hover:text-aqua-300 transition-colors">+91 8800404134</p>
                </div>
              </a>

              <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center gap-4 group hover:-translate-y-1 transition-transform">
                <div className="w-14 h-14 rounded-full bg-aqua-500/10 border border-aqua-500/20 flex items-center justify-center group-hover:bg-aqua-500/20 group-hover:border-aqua-500/50 transition-all">
                  <MapPin className="text-aqua-400 w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-pearl-200/60 font-mono mb-2">Location</p>
                  <p className="text-pearl-100 font-medium group-hover:text-aqua-300 transition-colors">Haryana, India</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
