import { motion } from 'motion/react';
import { Package, RefreshCw, Headset, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Package,
    title: "Free Shipping",
    description: "Free Shipping for prepaid orders"
  },
  {
    icon: RefreshCw,
    title: "Easy Exchange",
    description: "Hassle-free exchange process for your convenience."
  },
  {
    icon: Headset,
    title: "Full Support",
    description: "We provide complete support until your product is delivered."
  },
  {
    icon: CreditCard,
    title: "Flexible Payment",
    description: "Pay with Multiple Credit Cards."
  }
];

export default function TrustBadges() {
  return (
    <section className="py-16 border-y border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-4 group"
              >
                <div className="flex-shrink-0">
                  <Icon className="w-8 h-8 text-gray-800 group-hover:text-neptune-red transition-colors" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
