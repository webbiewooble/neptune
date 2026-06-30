import { motion } from 'motion/react';

export default function CategoryGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-auto lg:h-[600px]"
        >
          {/* Left Column (Large) */}
          <motion.div variants={itemVariants} className="relative h-[400px] lg:h-full group overflow-hidden bg-gray-100 cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1593341646782-e0b495cff86d?q=80&w=1000&auto=format&fit=crop" 
              alt="English Willow Bats" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute top-6 left-6">
              <h2 className="heading-bold text-3xl text-white">English Willow</h2>
              <p className="text-white/80 mt-1 font-medium">Pro Grade Series</p>
            </div>
            <div className="absolute bottom-6 left-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <span className="bg-neptune-red text-white px-6 py-2 text-sm font-bold uppercase tracking-wider">Shop Now</span>
            </div>
          </motion.div>

          {/* Right Column */}
          <div className="grid grid-rows-2 gap-4 h-[600px] lg:h-full">
            {/* Right Top (Wide) */}
            <motion.div variants={itemVariants} className="relative h-full group overflow-hidden bg-gray-100 cursor-pointer">
              <img 
                src="https://images.unsplash.com/photo-1624526267942-ab0f0b62bc3a?q=80&w=1000&auto=format&fit=crop" 
                alt="Kashmir Willow Bats" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute top-6 left-6">
                <h2 className="heading-bold text-2xl text-white">Kashmir Willow</h2>
                <p className="text-white/80 mt-1 font-medium">Club & Academy</p>
              </div>
              <div className="absolute bottom-6 left-6 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <span className="bg-white text-black px-6 py-2 text-sm font-bold uppercase tracking-wider">Shop Now</span>
              </div>
            </motion.div>

            {/* Right Bottom (Split) */}
            <div className="grid grid-cols-2 gap-4 h-full">
              <motion.div variants={itemVariants} className="relative h-full group overflow-hidden bg-gray-100 cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1589801258579-18e091f4ca26?q=80&w=600&auto=format&fit=crop" 
                  alt="Batting Gloves" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <h2 className="heading-bold text-xl text-white">Gloves</h2>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="relative h-full group overflow-hidden bg-gray-100 cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=600&auto=format&fit=crop" 
                  alt="Accessories" 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <h2 className="heading-bold text-xl text-white">Accessories</h2>
                </div>
              </motion.div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
