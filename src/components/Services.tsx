"use client";

import { motion } from "framer-motion";
import { Sparkles, Leaf, Heart, Droplets, Flame, Moon } from "lucide-react";
import CardTilt from "@/components/CardTilt";

const services = [
  {
    icon: Sparkles,
    title: "Facial Treatments",
    subtitle: "Rejuvenating skin therapy",
    description: "Customized facials using organic products to restore your skin's natural glow.",
  },
  {
    icon: Droplets,
    title: "Hydrotherapy",
    subtitle: "Water wellness experience",
    description: "Immerse in thermal pools, saunas, and steam rooms for deep relaxation.",
  },
  {
    icon: Leaf,
    title: "Massage Therapy",
    subtitle: "Release & restore",
    description: "Swedish, deep tissue, hot stone, and aromatherapy massages tailored to you.",
  },
  {
    icon: Moon,
    title: "Wellness Rituals",
    subtitle: "Mind-body harmony",
    description: "Guided meditation, yoga sessions, and mindful breathing exercises.",
  },
  {
    icon: Heart,
    title: "Couples Retreat",
    subtitle: "Shared serenity",
    description: "Partner massages and private spa experiences for two.",
  },
  {
    icon: Flame,
    title: "Body Scrubs",
    subtitle: "Renew your skin",
    description: "Exfoliating treatments with natural ingredients for silky smooth skin.",
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">
            Our Services
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">
            Treatments for Every Need
          </h2>
          <p className="font-body text-text-muted max-w-2xl mx-auto">
            From ancient healing traditions to modern wellness techniques, we offer
            a comprehensive range of services designed to nurture your body and soul.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={item}
              className="group"
            >
              <CardTilt>
                <div className="bg-bg rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-300 cursor-default">
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/30 transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-text mb-1">
                    {service.title}
                  </h3>
                  <p className="font-body text-xs font-semibold text-cta uppercase tracking-wider mb-3">
                    {service.subtitle}
                  </p>
                  <p className="font-body text-sm text-text-muted leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </CardTilt>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
