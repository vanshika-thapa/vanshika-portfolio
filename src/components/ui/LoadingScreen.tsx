import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div 
      className="fixed inset-0 z-50 bg-marine-950 flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(10px)', scale: 1.05 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      {/* Cinematic Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-90 mix-blend-screen"
        style={{ filter: 'url(#water-ripple)' }}
      >
        <source src="/dolphin-loading.mp4" type="video/mp4" />
      </video>

      {/* Dynamic Water Ripple Morphing Filter for Transition */}
      <svg className="hidden">
        <filter id="water-ripple">
          <feTurbulence type="fractalNoise" baseFrequency="0.01 0.05" numOctaves="2" result="noise">
            <animate attributeName="baseFrequency" dur="6s" values="0.01 0.05; 0.02 0.08; 0.01 0.05" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="10" xChannelSelector="R" yChannelSelector="G">
            {/* Morphing scale over the duration of the load */}
            <animate attributeName="scale" dur="6s" values="5; 15; 40; 10" repeatCount="indefinite" />
          </feDisplacementMap>
        </filter>
      </svg>
      
      {/* Dark Overlay for better text readability and cinematic depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-marine-950 via-marine-950/40 to-marine-950/20 z-10 pointer-events-none"></div>

      {/* Content Overlay */}
      <div className="z-20 text-center mt-4 space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tighter text-pearl-100 uppercase animate-pulse">
          Initializing System
        </h1>
        <p className="text-aqua-400/80 font-light tracking-widest uppercase text-xs">
          Synchronizing marine-cyber protocols
        </p>

        {/* Progress Bar Mockup */}
        <div className="w-64 mx-auto space-y-2 mt-8">
          <div className="flex justify-between items-end mb-1">
            <span className="text-[10px] text-aqua-400/60 uppercase tracking-[0.2em]">Data Stream: Active</span>
            <span className="text-[10px] text-aqua-400 font-bold">84%</span>
          </div>
          <div className="relative h-[2px] w-full bg-marine-800 overflow-hidden rounded-full">
            {/* Glowing Progress Bar */}
            <div className="absolute top-0 left-0 h-full w-[84%] bg-gradient-to-r from-aqua-400 to-indigo-500 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></div>
            {/* Scanning Animation Overlay */}
            <div className="absolute top-0 w-24 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-[progress-ping_1.5s_linear_infinite]"></div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-8 left-8 flex flex-col items-start space-y-2 opacity-60 hidden md:flex">
        <div className="flex items-center space-x-2 text-[10px]">
          <span className="w-2 h-2 rounded-full bg-aqua-500 box-glow animate-pulse"></span>
          <span className="text-pearl-200">SYSTEMS NOMINAL</span>
        </div>
        <div className="text-[10px] text-marine-400 uppercase tracking-tighter">
          V-THAPA 4.0 // VECTOR PROTOCOL
        </div>
      </div>

      <div className="absolute top-8 right-8 text-right opacity-60 hidden md:block">
        <div className="text-[10px] text-pearl-200 font-bold uppercase tracking-widest">
          LATENCY: 14ms
        </div>
      </div>
    </motion.div>
  );
}
