"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Best breakfast in Naalya! The coffee is amazing and the atmosphere is so welcoming. My go-to spot every morning.",
    name: "Sarah M.",
    location: "Naalya",
  },
  {
    quote: "Free delivery is a game changer for our family. We order every weekend and the food is always fresh and delicious.",
    name: "James K.",
    location: "Namugongo",
  },
  {
    quote: "Such a welcoming atmosphere. The staff treat you like family. It's become my new favorite spot for lunch with colleagues.",
    name: "Grace A.",
    location: "Kira",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-background">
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
            What Our Customers Say
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Join thousands of happy customers who make Lendz Cafe their favorite neighborhood spot.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-surface rounded-2xl p-8 border border-muted relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 left-6 w-10 h-10 text-accent/20" />

              <div className="relative z-10">
                <p className="text-foreground/80 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div>
                  <p className="font-heading font-bold">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Rating */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10"
        >
          <div className="inline-flex items-center gap-2 bg-accent/10 px-6 py-3 rounded-full">
            <span className="text-2xl">⭐⭐⭐⭐⭐</span>
            <span className="font-semibold">4.8/5 from 200+ reviews</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
