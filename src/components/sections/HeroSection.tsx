"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80"
          alt="Warm cafe interior at Lendz Cafe"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/60 to-foreground/30" />
      </div>

      {/* Coffee Steam Animation - Decorative */}
      <div className="absolute top-1/3 left-1/4 w-32 h-32 opacity-30">
        <div className="steam-animation absolute w-full h-full rounded-full bg-accent blur-xl" />
      </div>
      <div className="absolute top-1/2 left-1/3 w-24 h-24 opacity-20">
        <div
          className="steam-animation absolute w-full h-full rounded-full bg-primary blur-lg"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Tagline Accent */}
          <p className="font-accent text-3xl md:text-4xl text-accent mb-4">
            Eat, Share, Repeat!
          </p>

          {/* Main Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Your Neighborhood Cafe
            <br />
            in Naalya
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Fresh breakfast, lunch & dinner with{" "}
            <span className="text-accent font-semibold">free delivery</span>{" "}
            within Naalya, Namugongo & Kira.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-[var(--radius)] font-semibold text-lg hover:bg-secondary transition-all hover:scale-105"
            >
              View Menu
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-[var(--radius)] font-semibold text-lg hover:bg-white/20 transition-all border border-white/30"
            >
              <Phone className="w-5 h-5" />
              Order Now
            </a>
          </div>

          {/* Delivery Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-10 inline-flex items-center gap-3 bg-surface/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20"
          >
            <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            <span className="text-white/90 font-medium">
              Free delivery in Naalya, Namugongo, Kira, Agenda & Mbalwa
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-white/70 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
