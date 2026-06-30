import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Newsletter Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-16 pb-16 border-b border-white/10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h3 className="heading-bold text-2xl mb-2">Get our emails for info on new items, sales and more.</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe Now</p>
            <div className="flex w-full max-w-md group">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-white/5 border border-white/10 text-white px-4 py-3 flex-grow outline-none text-sm transition-all focus:border-neptune-red focus:bg-white/10 group-hover:border-white/20"
              />
              <button className="bg-white text-black px-6 py-3 font-bold text-sm uppercase tracking-wider hover:bg-neptune-red hover:text-white transition-colors">
                Subscribe
              </button>
            </div>
            <p className="text-[10px] text-gray-500 mt-2">By subscribing you agree to our Terms & Conditions and Privacy Policy</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-1/3"
          >
            <h3 className="heading-bold text-xl mb-4">Need help?</h3>
            <p className="text-xl font-bold mb-1 hover:text-neptune-red transition-colors cursor-pointer inline-block">+91 9803061407</p>
            <p className="text-sm text-gray-400 mb-4">We are available 10:00 am - 6:00 pm</p>
            <div className="flex gap-4">
              {['Facebook', 'Instagram', 'YouTube', 'Twitter'].map((social, i) => (
                <motion.div 
                  key={social} 
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-neptune-red hover:border-neptune-red transition-colors"
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 pr-8"
          >
            <div className="flex items-center gap-2 mb-6 group cursor-pointer">
              <div className="w-8 h-8 bg-neptune-red flex items-center justify-center rounded-sm -skew-x-12 group-hover:skew-x-0 transition-transform duration-300">
                <span className="text-white font-display font-bold text-xl italic">N</span>
              </div>
              <span className="heading-bold text-2xl tracking-tighter">NEPTUNE</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Neptune Sports Pvt. Ltd., 407, Leather Complex, Kapurthala Road, Jalandhar - 144021, Punjab
            </p>
            <p className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">coordinator@neptune.com</p>
            <p className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">+91 9803061407</p>
          </motion.div>

          {[
            { title: 'Information', links: ['About Us', 'Privacy Policy', 'Delivery and Returns Policy', 'Terms and Conditions', 'Catalogue'] },
            { title: 'Customer Support', links: ['Size Chart', 'Fit Guide', 'Blog', 'Fabric Guide', 'FAQ', 'Contact us'] },
            { title: 'Account', links: ['Dashboard', 'My Orders', 'My Wishlist', 'Track My Orders'] }
          ].map((col, idx) => (
            <motion.div 
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * (idx + 1) }}
            >
              <h4 className="font-bold mb-6 text-lg">{col.title}</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>Copyright 2026 © NEPTUNE Sports. All right reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms and Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Delivery and Returns Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
