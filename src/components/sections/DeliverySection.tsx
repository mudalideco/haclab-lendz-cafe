"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, CheckCircle } from "lucide-react";

export default function DeliverySection() {
  const steps = [
    {
      number: "1",
      title: "Place Your Order",
      description: "Call us or order through your preferred platform",
    },
    {
      number: "2",
      title: "We Prepare Fresh",
      description: "Your meal is prepared with care and fresh ingredients",
    },
    {
      number: "3",
      title: "Free Delivery",
      description: "We bring your food straight to your doorstep",
    },
  ];

  return (
    <section id="delivery" className="py-20 md:py-28 bg-secondary text-white">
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
            Free Delivery to Your Doorstep
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Enjoy your favorite meals from Lendz Cafe without leaving home. It&apos;s completely free within our delivery zones.
          </p>
        </motion.div>

        {/* Delivery Zones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {["Naalya", "Namugongo", "Kira", "Agenda", "Mbalwa"].map((zone) => (
            <div
              key={zone}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span className="font-medium">{zone}</span>
            </div>
          ))}
        </motion.div>

        {/* How It Works */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-accent rounded-full text-2xl font-bold text-secondary mb-4">
                {step.number}
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-white/70">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid sm:grid-cols-3 gap-6 bg-white/5 rounded-2xl p-8"
        >
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">100% Free</p>
              <p className="text-sm text-white/70">No delivery fees, ever</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Fresh & Hot</p>
              <p className="text-sm text-white/70">Meals delivered at peak freshness</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Fast Service</p>
              <p className="text-sm text-white/70">Quick turnaround in your area</p>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-10"
        >
          <a
            href="#cta"
            className="inline-flex items-center gap-2 bg-accent text-secondary px-8 py-4 rounded-[var(--radius)] font-semibold text-lg hover:bg-white transition-all hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Order Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
