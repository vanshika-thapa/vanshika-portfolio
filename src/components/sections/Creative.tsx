import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Palette, Play, Music, MapPin } from 'lucide-react';

export default function Creative() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="creative" className="py-24 px-6 relative z-10 bg-marine-950/50">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
              <Palette className="text-aqua-400 w-8 h-8" />
              Beyond Tech
            </h2>
            <div className="h-[1px] bg-gradient-to-r from-aqua-500/50 to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-marine-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Music className="w-8 h-8 text-aqua-400" />
              </div>
              <h3 className="text-xl font-bold text-pearl-100 mb-2">Dance</h3>
              <p className="text-sm text-pearl-200/70">Expressing rhythm and fluid motion, bringing energy to the stage.</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-marine-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Play className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-bold text-pearl-100 mb-2">Theatre & Acting</h3>
              <p className="text-sm text-pearl-200/70">Embodying characters and conveying powerful storytelling with confidence.</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-full bg-marine-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MapPin className="w-8 h-8 text-teal-400" />
              </div>
              <h3 className="text-xl font-bold text-pearl-100 mb-2">Travelling</h3>
              <p className="text-sm text-pearl-200/70">Exploring new places, cultures, and finding inspiration in the unknown.</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
