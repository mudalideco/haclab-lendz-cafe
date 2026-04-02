"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Do you offer delivery?",
    answer: "Yes! We offer completely free delivery within Naalya, Namugongo, Kira, Agenda, and Mbalwa. No minimum order required. Simply call us or order through your preferred platform and we'll bring your food straight to your doorstep.",
  },
  {
    question: "What are your opening hours?",
    answer: "We're open daily from 7:00 AM to 9:00 PM, serving breakfast, lunch, and dinner. Whether you're looking for an early morning coffee or a late dinner, we're here to serve you.",
  },
  {
    question: "Do you have discounts or promotions?",
    answer: "Yes! We regularly offer discounts and promotions. Follow us on Facebook and Instagram to stay updated on our latest offers. We also have special deals for families and groups.",
  },
  {
    question: "Can I book the cafe for events or gatherings?",
    answer: "Absolutely! Lendz Cafe is perfect for small gatherings, birthdays, and meetings. Contact us in advance to discuss your requirements and we'll help make your event special.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept cash, mobile money (MTN, Airtel), and bank transfers. For delivery orders, we recommend mobile money or bank transfer for convenience.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mb-4">
            <HelpCircle className="w-6 h-6 text-primary" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-foreground/70">
            Got questions? We&apos;ve got answers. Can&apos;t find what you&apos;re looking for? Contact us directly.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-surface rounded-xl border border-muted overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <span className="font-semibold text-lg">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-foreground/70 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10"
        >
          <p className="text-foreground/70">
            Still have questions?{" "}
            <a
              href="#location"
              className="text-primary font-semibold hover:underline"
            >
              Contact us directly
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
