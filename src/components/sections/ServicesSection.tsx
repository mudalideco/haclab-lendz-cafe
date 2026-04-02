"use client";

import { motion } from "framer-motion";
import { Truck } from "lucide-react";

const SunIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>
  </svg>
);

const MoonIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
  </svg>
);

const SunsetIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2v6"/><path d="M17.8 19.2 16 16l-2-2.5-4 4"/><path d="M3.6 17.6 2 16l2.5-2-4-4"/><path d="M12 22v-6"/><circle cx="12" cy="10" r="4"/>
  </svg>
);

const services = [
  {
    icon: SunIcon,
    title: "Breakfast",
    description: "Start your day right with our freshly prepared breakfast sets, eggs, pancakes, and artisan coffee.",
    image: "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&q=80",
  },
  {
    icon: MoonIcon,
    title: "Lunch",
    description: "Midday fuel with our delicious sandwiches, rice dishes, local specialties, and refreshing drinks.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80",
  },
  {
    icon: SunsetIcon,
    title: "Dinner",
    description: "Evening gatherings made special with our full dinner menu, family platters, and cozy atmosphere.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    description: "We deliver free to Naalya, Namugongo, Kira, Agenda & Mbalwa. Order online or call us.",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=600&q=80",
    featured: true,
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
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
            What We Serve
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            From sunrise to sunset, we&apos;ve got you covered with fresh, delicious meals for every occasion.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${
                service.featured
                  ? "md:col-span-2 bg-primary text-white"
                  : "bg-surface border border-muted"
              }`}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className={`absolute inset-0 ${
                    service.featured
                      ? "bg-primary/80"
                      : "bg-foreground/60"
                  }`}
                />
              </div>

              {/* Content */}
              <div className="relative p-8 h-full flex flex-col justify-end min-h-[280px]">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-full mb-4 ${
                    service.featured
                      ? "bg-white/20"
                      : "bg-primary/10"
                  }`}
                >
                  <service.icon
                    className={`w-6 h-6 ${
                      service.featured ? "text-white" : "text-primary"
                    }`}
                  />
                </div>
                <h3
                  className={`font-heading text-2xl font-bold mb-2 ${
                    service.featured ? "text-white" : ""
                  }`}
                >
                  {service.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    service.featured
                      ? "text-white/80"
                      : "text-foreground/70"
                  }`}
                >
                  {service.description}
                </p>
                {service.featured && (
                  <div className="mt-4 inline-flex items-center gap-2 text-white font-semibold">
                    <span>Learn more</span>
                    <span className="group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
