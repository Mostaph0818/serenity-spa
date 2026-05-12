"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    text: "The most serene experience I've ever had. From the moment I walked in, I felt transported to another world. The facial treatment left my skin glowing for weeks.",
    rating: 5,
  },
  {
    name: "James K.",
    text: "My wife and I booked the couples retreat for our anniversary. It was absolutely perfect. The attention to detail and the calming atmosphere made it unforgettable.",
    rating: 5,
  },
  {
    name: "Emma L.",
    text: "I've been coming to Serenity for over a year now. The massage therapists are incredibly skilled, and the hydrotherapy facilities are world-class.",
    rating: 5,
  },
  {
    name: "David R.",
    text: "After a stressful month at work, the wellness ritual package was exactly what I needed. The meditation session was transformative. I left feeling 10 years younger.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-bg-alt">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">
            Testimonials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">
            What Our Guests Say
          </h2>
          <p className="font-body text-text-muted max-w-2xl mx-auto">
            Real experiences from guests who have found their peace at Serenity.
          </p>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="bg-white rounded-3xl p-10 md:p-14 shadow-soft-lg text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-cta text-cta" />
                ))}
              </div>
              <p className="font-heading text-xl md:text-2xl font-light text-text leading-relaxed mb-8 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>
              <p className="font-body font-semibold text-text">{testimonials[current].name}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-200 cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === current ? "bg-primary w-6" : "bg-primary/30"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-200 cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
