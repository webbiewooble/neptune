import { motion } from 'motion/react';
import { Play } from 'lucide-react';

export default function VideoSection() {
  return (
    <section className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-bold text-4xl md:text-5xl mb-4 text-white">THE MAKING OF A LEGEND</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">Witness the craftsmanship and precision that goes into every Neptune bat.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative rounded-2xl overflow-hidden aspect-video group cursor-pointer shadow-[0_0_40px_rgba(230,57,70,0.15)]"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop"
            alt="Video Thumbnail"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 group-hover:opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

          {/* Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              className="relative flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
            >
              <motion.div
                className="absolute w-24 h-24 bg-neptune-red/40 rounded-full"
                animate={{ scale: [1, 1.6, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <div className="w-20 h-20 bg-neptune-red text-white rounded-full flex items-center justify-center shadow-2xl z-10 transition-transform group-hover:rotate-12 group-hover:bg-white group-hover:text-neptune-red">
                <Play className="w-8 h-8 ml-1.5 fill-current" />
              </div>
            </motion.div>
          </div>

          {/* Hover Text overlay */}
          <div className="absolute bottom-0 left-0 p-8 md:p-12 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <h3 className="heading-bold text-3xl md:text-4xl text-white mb-2">Behind the Scenes</h3>
            <p className="text-gray-300 font-medium text-lg max-w-lg">Watch our master craftsmen shape the perfect English Willow from timber to masterpiece.</p>
          </div>
          
          <div className="absolute top-6 right-6 px-4 py-2 bg-neptune-red/90 backdrop-blur text-white text-sm font-bold uppercase tracking-wider rounded flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-white animate-pulse"></span>
            Watch Video
          </div>
        </motion.div>
      </div>
    </section>
  );
}
