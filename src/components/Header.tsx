import { ShoppingBag, Search, Menu } from 'lucide-react';
import { motion } from 'motion/react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center gap-2">
          <div className="w-8 h-8 bg-neptune-red flex items-center justify-center rounded-sm -skew-x-12">
            <span className="text-white font-display font-bold text-xl italic">N</span>
          </div>
          <span className="heading-bold text-2xl tracking-tighter">
            NEPTUNE
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {['NEW ARRIVALS', 'BATS', 'GEAR', 'ACCESSORIES', 'CUSTOM BATS'].map((item) => (
            <motion.a
              key={item}
              href="#"
              className="text-sm font-semibold tracking-wide text-gray-800 hover:text-neptune-red transition-colors relative group"
              whileHover={{ y: -2 }}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neptune-red transition-all duration-300 group-hover:w-full"></span>
            </motion.a>
          ))}
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <button className="text-gray-600 hover:text-neptune-red transition-colors hidden sm:block">
            <Search className="w-5 h-5" />
          </button>
          <button className="text-gray-600 hover:text-neptune-red transition-colors relative">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-2 bg-neptune-red text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              0
            </span>
          </button>
          <button className="md:hidden text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}
