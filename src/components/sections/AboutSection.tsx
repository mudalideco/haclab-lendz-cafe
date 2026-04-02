"use client";

import { motion } from "framer-motion";
import { Clock, Users, Truck } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="Lendz Cafe community atmosphere"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
              {/* Floating stats card */}
              <div className="absolute -bottom-6 -right-6 bg-surface p-6 rounded-xl shadow-xl">
                <p className="font-accent text-4xl text-primary">3+</p>
                <p className="text-sm font-medium text-foreground/70">Years Serving</p>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              More Than Just a Cafe
            </h2>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              Lendz Cafe has been serving the Naalya community since 2023 with warm 
              hospitality, fresh meals, and a welcoming atmosphere. Whether you&apos;re 
              starting your day with breakfast, grabbing lunch with colleagues, or 
              enjoying a quiet dinner, we&apos;re here to make every meal special.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              We believe in the power of good food to bring people together. 
              That&apos;s why every dish we serve is made with care, using fresh 
              ingredients and recipes that feel like home.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mb-3">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <p className="font-heading text-2xl font-bold">14+</p>
                <p className="text-sm text-foreground/60">Hours Daily</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mb-3">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <p className="font-heading text-2xl font-bold">4K+</p>
                <p className="text-sm text-foreground/60">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mb-3">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <p className="font-heading text-2xl font-bold">5</p>
                <p className="text-sm text-foreground/60">Delivery Zones</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
