"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

const packages = [
  { name: "Quick Escape", duration: "1 Hour", price: "$85", popular: false },
  { name: "Half-Day Serenity", duration: "3 Hours", price: "$210", popular: true },
  { name: "Full-Day Retreat", duration: "6 Hours", price: "$380", popular: false },
];

export default function Booking() {
  return (
    <section id="booking" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">
            Book Now
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">
            Choose Your Experience
          </h2>
          <p className="font-body text-text-muted max-w-2xl mx-auto">
            Select the perfect package for your wellness journey. Each experience
            is crafted with care and attention to every detail.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`relative rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 ${
                pkg.popular ? "bg-gradient-to-b from-primary/10 to-bg border-2 border-primary" : "bg-bg"
              }`}
            >
              {pkg.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cta text-white text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </span>
              )}
              <h3 className="font-heading text-xl font-semibold text-text mb-1">{pkg.name}</h3>
              <p className="font-body text-sm text-text-muted mb-4">{pkg.duration}</p>
              <p className="font-heading text-4xl font-semibold text-text mb-6">
                {pkg.price}
                <span className="text-sm font-body text-text-muted font-normal"> /person</span>
              </p>
              <ul className="space-y-2 mb-8">
                <li className="flex items-center gap-2 text-sm text-text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Personalized consultation
                </li>
                <li className="flex items-center gap-2 text-sm text-text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Premium organic products
                </li>
                <li className="flex items-center gap-2 text-sm text-text-muted">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                  Refreshments included
                </li>
              </ul>
              <a
                href="#contact"
                className={`block text-center py-3 rounded-full font-body font-semibold text-sm transition-all duration-300 cursor-pointer ${
                  pkg.popular
                    ? "bg-cta text-white hover:bg-cta-light"
                    : "border border-primary text-primary hover:bg-primary/5"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <CalendarCheck className="w-4 h-4" />
                  Book Now
                </span>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
