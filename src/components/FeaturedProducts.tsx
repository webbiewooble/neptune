import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "Neptune Force (Match) Edition",
    category: "English Willow Bat",
    price: "$299.00",
    image: "https://images.unsplash.com/photo-1593341646782-e0b495cff86d?q=80&w=600&auto=format&fit=crop",
    rating: 5,
    isDarkBg: true
  },
  {
    id: 2,
    name: "Basic Comfort Wear Tee",
    category: "Training Apparel",
    price: "$25.00",
    image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=600&auto=format&fit=crop",
    rating: 4,
    isDarkBg: false
  },
  {
    id: 3,
    name: "Pro Compression Bottoms",
    category: "Base Layer",
    price: "$45.00",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
    rating: 5,
    isDarkBg: false
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="heading-bold text-3xl md:text-4xl text-gray-900">Featured Products</h2>
            <p className="text-gray-500 mt-2 max-w-xl">
              Defy your limits on and off the field in our classic featured gear designed both for performance and style.
            </p>
          </div>
          <div className="flex gap-2 mt-6 md:mt-0">
            <button className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-neptune-red hover:text-white hover:border-neptune-red transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 border border-gray-300 flex items-center justify-center hover:bg-neptune-red hover:text-white hover:border-neptune-red transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer flex flex-col h-full"
            >
              <div className={`relative h-[450px] overflow-hidden mb-4 flex items-center justify-center ${product.isDarkBg ? 'bg-[#1a1a1a]' : 'bg-gray-200'} rounded-sm`}>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300" />
                
                {/* Hover Quick Action */}
                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out z-10">
                  <button className="w-full bg-white text-black py-3 font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2 hover:bg-neptune-red hover:text-white transition-colors duration-300 shadow-xl">
                    <ShoppingBag className="w-4 h-4" />
                    Add to Cart
                  </button>
                </div>
              </div>
              
              <div className="flex text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < product.rating ? 'fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <h3 className="font-semibold text-lg text-gray-900 group-hover:text-neptune-red transition-colors">{product.name}</h3>
              <p className="text-gray-500 text-sm mb-1">{product.category}</p>
              <p className="font-bold text-gray-900 mt-auto">{product.price}</p>
            </motion.div>
          ))}
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center mt-12 gap-3">
          <div className="w-8 h-2 rounded-full bg-neptune-red transition-all"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition-all"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition-all"></div>
          <div className="w-2 h-2 rounded-full bg-gray-300 hover:bg-gray-400 cursor-pointer transition-all"></div>
        </div>
      </div>
    </section>
  );
}
