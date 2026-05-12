"use client";

import { useRef, useEffect, forwardRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Leaf, Heart, Droplets, Flame, Moon, Star, Quote, CalendarCheck, MapPin, Phone, Mail, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Section = forwardRef<HTMLDivElement, { children: ReactNode; className?: string; id?: string }>(
  ({ children, className = "", id }, ref) => (
    <section ref={ref} id={id} className={`relative ${className}`}>{children}</section>
  )
);
Section.displayName = "Section";

export default function Sections() {
  const heroRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const bookingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sections = [heroRef.current, servicesRef.current, testimonialsRef.current, bookingRef.current].filter(Boolean);

      sections.forEach((sec, i) => {
        if (!sec) return;
        const els = sec.querySelectorAll(".reveal");
        if (els.length) {
          gsap.from(els, {
            y: 80, opacity: 0, stagger: 0.15, duration: 1, ease: "power3.out",
            scrollTrigger: { trigger: sec, start: "top 75%", toggleActions: "play none none reverse" },
          });
        }

        ScrollTrigger.create({
          trigger: sec,
          start: "top center",
          end: "bottom center",
          onEnter: () => document.body.dataset.section = String(i),
          onEnterBack: () => document.body.dataset.section = String(i),
        });
      });

      if (heroRef.current) {
        gsap.from(heroRef.current.querySelectorAll(".hero-in"), {
          y: 60, opacity: 0, stagger: 0.2, duration: 1, ease: "power3.out", delay: 0.3,
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const services = [
    { icon: Sparkles, title: "Facial Treatments", subtitle: "Rejuvenating skin", desc: "Customized facials using organic products to restore your skin's natural glow." },
    { icon: Droplets, title: "Hydrotherapy", subtitle: "Water wellness", desc: "Immerse in thermal pools, saunas, and steam rooms for deep relaxation." },
    { icon: Leaf, title: "Massage Therapy", subtitle: "Release & restore", desc: "Swedish, deep tissue, hot stone, and aromatherapy massages tailored to you." },
    { icon: Moon, title: "Wellness Rituals", subtitle: "Mind-body harmony", desc: "Guided meditation, yoga sessions, and mindful breathing exercises." },
    { icon: Heart, title: "Couples Retreat", subtitle: "Shared serenity", desc: "Partner massages and private spa experiences for two." },
    { icon: Flame, title: "Body Scrubs", subtitle: "Renew your skin", desc: "Exfoliating treatments with natural ingredients for silky smooth skin." },
  ];

  const testimonials = [
    { name: "Sarah M.", text: "The most serene experience I've ever had. I felt transported to another world.", rating: 5 },
    { name: "James K.", text: "The couples retreat was absolutely perfect. Every detail was thought of.", rating: 5 },
    { name: "Emma L.", text: "I've been coming for over a year. The therapists are incredibly skilled.", rating: 5 },
    { name: "David R.", text: "After a stressful month, this was exactly what I needed. Truly transformative.", rating: 5 },
  ];

  const packages = [
    { name: "Quick Escape", duration: "1 Hour", price: "$85" },
    { name: "Half-Day Serenity", duration: "3 Hours", price: "$210", popular: true },
    { name: "Full-Day Retreat", duration: "6 Hours", price: "$380" },
  ];

  return (
    <div className="relative" style={{ zIndex: 1 }}>
      <Section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">
          <span className="hero-in inline-block text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase mb-6">Premium Wellness</span>
          <h1 className="hero-in font-heading text-5xl md:text-7xl lg:text-8xl font-light text-text leading-tight mb-6">
            Find Your<br /><span className="block font-semibold text-primary">Inner Peace</span>
          </h1>
          <p className="hero-in font-body text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">Escape the ordinary and rediscover yourself with our curated wellness experiences.</p>
          <div className="hero-in flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#booking" className="bg-cta text-white px-8 py-3 rounded-full font-body font-semibold text-sm hover:bg-cta-light transition-all duration-300">Book Your Experience</a>
            <a href="#services" className="border border-primary text-primary px-8 py-3 rounded-full font-body font-semibold text-sm hover:bg-primary/5 transition-all duration-300">Explore Services</a>
          </div>
        </div>
      </Section>

      <Section id="services" ref={servicesRef} className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-20">
            <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">Our Services</span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">Treatments for Every Need</h2>
            <p className="font-body text-text-muted max-w-2xl mx-auto">A comprehensive range of services designed to nurture your body and soul.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="reveal group bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 hover:-translate-y-1">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary/30 transition-colors">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-text mb-1">{s.title}</h3>
                <p className="font-body text-xs font-semibold text-cta uppercase tracking-wider mb-3">{s.subtitle}</p>
                <p className="font-body text-sm text-text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="testimonials" ref={testimonialsRef} className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="reveal mb-16">
            <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">Testimonials</span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">What Our Guests Say</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="reveal bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-soft-lg text-center">
                <div className="flex justify-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (<Star key={j} className="w-5 h-5 fill-cta text-cta" />))}
                </div>
                <Quote className="w-8 h-8 text-primary/30 mx-auto mb-4" />
                <p className="font-heading text-lg font-light text-text leading-relaxed mb-6 italic">&ldquo;{t.text}&rdquo;</p>
                <p className="font-body font-semibold text-text">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="booking" ref={bookingRef} className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-20">
            <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">Book Now</span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">Choose Your Experience</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`reveal relative rounded-2xl p-8 shadow-soft hover:shadow-soft-lg transition-all duration-500 hover:-translate-y-2 ${pkg.popular ? "bg-white/90 backdrop-blur-sm border-2 border-primary" : "bg-white/80 backdrop-blur-sm"}`}>
                {pkg.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cta text-white text-xs font-bold px-4 py-1 rounded-full">Most Popular</span>}
                <h3 className="font-heading text-xl font-semibold text-text mb-1">{pkg.name}</h3>
                <p className="font-body text-sm text-text-muted mb-4">{pkg.duration}</p>
                <p className="font-heading text-4xl font-semibold text-text mb-6">{pkg.price}<span className="text-sm font-body text-text-muted font-normal"> /person</span></p>
                <ul className="space-y-2 mb-8">
                  <li className="flex items-center gap-2 text-sm text-text-muted"><span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />Personalized consultation</li>
                  <li className="flex items-center gap-2 text-sm text-text-muted"><span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />Premium organic products</li>
                  <li className="flex items-center gap-2 text-sm text-text-muted"><span className="w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />Refreshments included</li>
                </ul>
                <a href="#contact" className={`block text-center py-3 rounded-full font-body font-semibold text-sm transition-all duration-300 ${pkg.popular ? "bg-cta text-white hover:bg-cta-light" : "border border-primary text-primary hover:bg-primary/5"}`}>
                  <CalendarCheck className="w-4 h-4 inline mr-2" />Book Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="reveal text-center mb-20">
            <span className="text-cta font-body text-sm font-semibold tracking-[0.2em] uppercase">Get in Touch</span>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-text mt-3 mb-4">We&apos;d Love to Hear From You</h2>
          </div>
          <div className="reveal grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="space-y-8">
              {[
                { icon: MapPin, title: "Location", text: "123 Serenity Lane, Wellness Valley\nLos Angeles, CA 90001" },
                { icon: Phone, title: "Phone", text: "+1 (555) 123-4567" },
                { icon: Mail, title: "Email", text: "hello@serenityspa.com" },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center shrink-0"><item.icon className="w-5 h-5 text-primary" /></div>
                  <div><h4 className="font-body font-semibold text-text mb-1">{item.title}</h4><p className="font-body text-sm text-text-muted whitespace-pre-line">{item.text}</p></div>
                </div>
              ))}
            </div>
            <form onSubmit={(e) => e.preventDefault()} className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-soft space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-xs font-body font-semibold text-text-muted mb-1.5">First Name</label><input type="text" className="w-full px-4 py-2.5 bg-white/60 border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary/60 transition-colors" /></div>
                <div><label className="block text-xs font-body font-semibold text-text-muted mb-1.5">Last Name</label><input type="text" className="w-full px-4 py-2.5 bg-white/60 border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary/60 transition-colors" /></div>
              </div>
              <div><label className="block text-xs font-body font-semibold text-text-muted mb-1.5">Email</label><input type="email" className="w-full px-4 py-2.5 bg-white/60 border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary/60 transition-colors" /></div>
              <div><label className="block text-xs font-body font-semibold text-text-muted mb-1.5">Message</label><textarea rows={4} className="w-full px-4 py-2.5 bg-white/60 border border-primary/20 rounded-xl text-sm focus:outline-none focus:border-primary/60 transition-colors resize-none" /></div>
              <button type="submit" className="w-full bg-cta text-white py-3 rounded-xl font-body font-semibold text-sm hover:bg-cta-light transition-all duration-300 flex items-center justify-center gap-2"><Send className="w-4 h-4" />Send Message</button>
            </form>
          </div>
        </div>
      </Section>

      <footer className="bg-text/90 backdrop-blur-sm text-white py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-heading text-2xl font-semibold">Serenity<span className="text-primary">.</span></p>
          <p className="font-body text-sm text-white/60">&copy; {new Date().getFullYear()} Serenity Spa. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
