"use client";

import { motion } from "framer-motion";

const CoffeeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/>
  </svg>
);

const UtensilsIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
  </svg>
);

const GlassWaterIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M8 22h8"/><path d="M12 11v-8"/><path d="M7 5v7a5 5 0 0 0 10 0V5"/>
  </svg>
);

const CakeIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2 1 2 1Z"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/>
  </svg>
);

const SunsetIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2v6"/><path d="M17.8 19.2 16 16l-2-2.5-4 4"/><path d="M3.6 17.6 2 16l2.5-2-4-4"/><path d="M12 22v-6"/><circle cx="12" cy="10" r="4"/>
  </svg>
);

const menuItems = [
  {
    icon: CoffeeIcon,
    name: "Cafe Breakfast Set",
    description: "Two eggs, toast, grilled tomatoes, hash browns & fresh coffee",
    price: "UGX 15,000",
    category: "Breakfast",
  },
  {
    icon: UtensilsIcon,
    name: "Grilled Chicken Lunch",
    description: "Grilled chicken, rice, vegetables & choice of sauce",
    price: "UGX 20,000",
    category: "Lunch",
  },
  {
    icon: CoffeeIcon,
    name: "Coffee & Pastries",
    description: "Artisan coffee with our fresh croissants or muffins",
    price: "UGX 8,000",
    category: "Drinks",
  },
  {
    icon: SunsetIcon,
    name: "Evening Dinner Platter",
    description: "Mixed grill, rice, salad, plantains & drinks",
    price: "UGX 25,000",
    category: "Dinner",
  },
  {
    icon: GlassWaterIcon,
    name: "Fresh Juice & Smoothies",
    description: "Mango, pineapple, avocado smoothie or fresh lime",
    price: "UGX 7,000",
    category: "Drinks",
  },
  {
    icon: CakeIcon,
    name: "Cake & Sweet Treats",
    description: "Chocolate cake, cheesecake, or local pastries",
    price: "UGX 6,000",
    category: "Desserts",
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Our Popular Menu
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Fresh ingredients, authentic recipes, and prices that won&apos;t break the bank.
          </p>
        </motion.div>

        {/* Horizontal Scroll Cards */}
        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex-shrink-0 w-72 snap-center"
            >
              <div className="bg-surface rounded-2xl border border-muted overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-40 bg-muted flex items-center justify-center">
                  <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-lg font-bold mt-1 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-foreground/60 mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <p className="font-heading text-xl font-bold text-primary">
                    {item.price}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="#cta"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            Ask for our full menu
            <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
