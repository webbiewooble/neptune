import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="relative py-32 bg-black overflow-hidden flex items-center justify-center min-h-[500px] group">
      {/* Parallax Background simulating */}
      <motion.div 
        className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700"
        initial={{ scale: 1 }}
        whileInView={{ scale: 1.1 }}
        transition={{ duration: 10, ease: "linear" }}
        viewport={{ once: false }}
      >
        <img 
          src="https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=2000&auto=format&fit=crop" 
          alt="Texture" 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
        />
      </motion.div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80"></div>

      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-4"
        >
          <span className="heading-bold text-4xl text-white tracking-widest">NEPTUNE</span>
          <span className="text-xl text-neptune-red animate-pulse">X</span>
          <span className="heading-bold text-4xl text-white tracking-widest">RECOVER</span>
        </motion.div>
        
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
          className="heading-bold text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-neptune-red to-red-500 tracking-tight mb-10 drop-shadow-[0_0_30px_rgba(230,57,70,0.3)] hover:drop-shadow-[0_0_50px_rgba(230,57,70,0.6)] transition-all duration-500 cursor-default"
        >
          RECOVER
        </motion.h2>

        <motion.button 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group/btn relative overflow-hidden bg-white text-black px-10 py-4 font-bold text-lg tracking-widest uppercase flex items-center gap-3"
        >
          <span className="relative z-10 group-hover/btn:text-white transition-colors duration-300">Shop Now</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover/btn:text-white transition-colors duration-300 group-hover/btn:translate-x-1" />
          <div className="absolute inset-0 bg-neptune-red transform scale-y-0 origin-bottom group-hover/btn:scale-y-100 transition-transform duration-300 ease-out z-0"></div>
        </motion.button>
      </div>
    </section>
  );
}
