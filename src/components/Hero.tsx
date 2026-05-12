"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const FloatingShape = dynamic(() => import("@/components/FloatingShape"), { ssr: false });
const Particles = dynamic(() => import("@/components/Particles"), { ssr: false });

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-bg to-bg-alt">
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <FloatingShape />
        <Particles />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase mb-6">
            Premium Wellness
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-heading text-5xl md:text-7xl lg:text-8xl font-light text-text leading-tight mb-6"
        >
          Find Your
          <span className="block font-semibold text-primary">Inner Peace</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-body text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Escape the ordinary and rediscover yourself with our curated wellness experiences.
          Luxury treatments, serene spaces, and moments of pure tranquility await.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#booking"
            className="bg-cta text-white px-8 py-3 rounded-full font-body font-semibold text-sm hover:bg-cta-light transition-all duration-300 shadow-soft-lg cursor-pointer"
          >
            Book Your Experience
          </a>
          <a
            href="#services"
            className="border border-primary text-primary px-8 py-3 rounded-full font-body font-semibold text-sm hover:bg-primary/5 transition-all duration-300 cursor-pointer"
          >
            Explore Services
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-text-muted/30 rounded-full flex justify-center"
        >
          <div className="w-1 h-3 bg-text-muted/40 rounded-full mt-2" />
        </motion.div>
      </motion.div>
    </section>
  );
}
