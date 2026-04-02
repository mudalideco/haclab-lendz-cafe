"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section id="cta" className="py-20 md:py-28 bg-accent/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Taste the Difference?
          </h2>
          <p className="text-lg md:text-xl text-foreground/70 mb-8 max-w-2xl mx-auto">
            Order online or walk in - we&apos;re ready to serve you. Call us for delivery or visit us for an unforgettable cafe experience.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+256XXXXXXXXX"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-[var(--radius)] font-semibold text-lg hover:bg-secondary transition-all hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Call to Order
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 bg-surface border-2 border-primary text-primary px-8 py-4 rounded-[var(--radius)] font-semibold text-lg hover:bg-primary hover:text-white transition-all"
            >
              View Menu
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Delivery Note */}
          <p className="mt-6 text-sm text-foreground/60">
            Free delivery in Naalya, Namugongo, Kira, Agenda & Mbalwa
          </p>
        </motion.div>
      </div>
    </section>
  );
}
