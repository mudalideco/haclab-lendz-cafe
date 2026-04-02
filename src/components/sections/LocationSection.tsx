"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.356c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function LocationSection() {
  return (
    <section id="location" className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
              Find Us in Naalya
            </h2>
            <p className="text-lg text-foreground/70 mb-8">
              We&apos;re conveniently located in the heart of Naalya, easy to find and even easier to love. Come visit us for a meal or give us a call for delivery.
            </p>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-foreground/70">Naalya, Namugongo<br />Kampala, Uganda</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <a
                    href="tel:+256XXXXXXXXX"
                    className="text-foreground/70 hover:text-primary transition-colors"
                  >
                    +256 XXX XXX XXX
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Opening Hours</p>
                  <p className="text-foreground/70">Mon - Sun: 7:00 AM - 9:00 PM</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <FacebookIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Follow Us</p>
                  <div className="flex gap-3 mt-1">
                    <a
                      href="https://facebook.com/Lendzcafe"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/70 hover:text-primary transition-colors flex items-center gap-1"
                    >
                      <FacebookIcon className="w-4 h-4" />
                      Facebook
                    </a>
                    <a
                      href="https://instagram.com/lendzcafeuganda"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground/70 hover:text-primary transition-colors flex items-center gap-1"
                    >
                      <InstagramIcon className="w-4 h-4" />
                      Instagram
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map/Image Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative rounded-2xl overflow-hidden h-[400px]">
              {/* Static map placeholder using an image */}
              <img
                src="https://images.unsplash.com/photo-1526498460520-4c246339dccb?w=800&q=80"
                alt="Map location of Lendz Cafe in Naalya"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                <div className="bg-surface px-6 py-4 rounded-xl shadow-lg text-center">
                  <MapPin className="w-8 h-8 text-primary mx-auto mb-2" />
                  <p className="font-heading font-bold">Lendz Cafe</p>
                  <p className="text-sm text-foreground/70">Naalya, Namugongo</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
