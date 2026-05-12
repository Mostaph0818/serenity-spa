"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-bg-alt">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">
            Get in Touch
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">
            We&apos;d Love to Hear From You
          </h2>
          <p className="font-body text-text-muted max-w-2xl mx-auto">
            Have a question or ready to book? Reach out to us and our team will
            get back to you within 24 hours.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-body font-semibold text-text mb-1">Location</h4>
                <p className="font-body text-sm text-text-muted">
                  123 Serenity Lane, Wellness Valley<br />Los Angeles, CA 90001
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-body font-semibold text-text mb-1">Phone</h4>
                <p className="font-body text-sm text-text-muted">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-body font-semibold text-text mb-1">Email</h4>
                <p className="font-body text-sm text-text-muted">hello@serenityspa.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="font-body font-semibold text-text mb-1">Hours</h4>
                <p className="font-body text-sm text-text-muted">
                  Mon - Sat: 9:00 AM - 8:00 PM<br />
                  Sunday: 10:00 AM - 6:00 PM
                </p>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            onSubmit={(e) => e.preventDefault()}
            className="bg-white rounded-2xl p-8 shadow-soft space-y-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-body font-semibold text-text-muted mb-1.5">First Name</label>
                <input type="text" className="w-full px-4 py-2.5 bg-bg border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary transition-colors duration-200" placeholder="Jane" />
              </div>
              <div>
                <label className="block text-xs font-body font-semibold text-text-muted mb-1.5">Last Name</label>
                <input type="text" className="w-full px-4 py-2.5 bg-bg border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary transition-colors duration-200" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-body font-semibold text-text-muted mb-1.5">Email</label>
              <input type="email" className="w-full px-4 py-2.5 bg-bg border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary transition-colors duration-200" placeholder="jane@example.com" />
            </div>
            <div>
              <label className="block text-xs font-body font-semibold text-text-muted mb-1.5">Message</label>
              <textarea rows={4} className="w-full px-4 py-2.5 bg-bg border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary transition-colors duration-200 resize-none" placeholder="How can we help you?" />
            </div>
            <button
              type="submit"
              className="w-full bg-cta text-white py-3 rounded-xl font-body font-semibold text-sm hover:bg-cta-light transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
