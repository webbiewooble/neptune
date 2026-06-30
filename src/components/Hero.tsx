import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative h-[90vh] min-h-[600px] bg-black overflow-hidden mt-20">
      {/* Background Image */}
      <motion.div 
        className="absolute inset-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop" 
          alt="Cricketer in action" 
          className="w-full h-full object-cover opacity-80"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl"
        >
          <h1 className="heading-bold text-5xl sm:text-7xl text-white mb-4 leading-[1.1]">
            FEEL THE POWER,<br />
            <span className="text-neptune-red drop-shadow-[0_0_15px_rgba(230,57,70,0.5)]">COMMAND THE CREASE</span>
          </h1>
          <p className="text-lg text-gray-200 mb-8 max-w-lg font-medium">
            Train hard & play powerful. Discover the new Neptune Sports English Willow collection designed for maximum boundary hitting.
          </p>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative overflow-hidden bg-white text-black px-8 py-4 font-bold text-sm tracking-widest uppercase transition-all duration-300 flex items-center gap-3"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-300">Explore Collection</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:text-white transition-colors duration-300 group-hover:translate-x-1" />
            <div className="absolute inset-0 bg-neptune-red transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out z-0"></div>
          </motion.button>
        </motion.div>

        {/* Slider Dots */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
          {[0, 1, 2, 3, 4].map((i) => (
            <button key={i} className={`w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-neptune-red w-8' : 'bg-white/40 hover:bg-white/60'} transition-all duration-300`} />
          ))}
        </div>
      </div>
    </div>
  );
}
