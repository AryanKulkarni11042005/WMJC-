import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Section, Container, SectionHeader } from '../components/ui/Layout';
import AnimatedSection, { AnimatedItem } from '../components/ui/AnimatedSection';
import { collegeInfo } from '../data/siteData';

function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="relative bg-[#0F172A] py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
        backgroundSize: '64px 64px'
      }} />
      <Container>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="flex items-center gap-2 text-slate-500 text-sm font-body mb-6">
            <Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link>
            <span>/</span>
            <span className="text-slate-300">{breadcrumb}</span>
          </div>
          <p className="font-body font-semibold text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">{breadcrumb}</p>
          <h1 className="font-heading font-bold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">{title}</h1>
          {subtitle && <p className="font-body text-slate-300 text-lg leading-relaxed max-w-2xl">{subtitle}</p>}
        </motion.div>
      </Container>
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <main>
      <PageHero
        breadcrumb="Contact"
        title="Get in Touch"
        subtitle="We're here to help. Reach out to the WMJC office for admissions queries, general information, or any other assistance."
      />

      <Section className="bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <AnimatedSection variant="slideInLeft" className="lg:col-span-1">
              <h2 className="font-heading font-bold text-[#0F172A] text-2xl mb-8">Contact Information</h2>

              <div className="flex flex-col gap-6">
                {[
                  {
                    icon: MapPin,
                    label: 'Address',
                    content: 'Wamanrao Muranjan Junior College, Neelam Nagar, Mulund (E.), Mumbai – 400 081',
                  },
                  {
                    icon: Phone,
                    label: 'Phone',
                    content: 'Contact the college office for the current phone number.',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    content: collegeInfo.email,
                    href: `mailto:${collegeInfo.email}`,
                  },
                  {
                    icon: Clock,
                    label: 'Office Hours',
                    content: 'Monday – Saturday: 9:00 AM – 5:00 PM\nSunday: Closed',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#0F172A] flex items-center justify-center flex-shrink-0">
                      <item.icon size={18} className="text-[#D4AF37]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="font-body font-semibold text-[#0F172A] text-sm mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-body text-slate-600 text-sm hover:text-[#7F1D1D] transition-colors">
                          {item.content}
                        </a>
                      ) : (
                        <p className="font-body text-slate-600 text-sm whitespace-pre-line">{item.content}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-10 rounded-2xl overflow-hidden border border-slate-100 shadow-sm h-56 bg-slate-100 flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={32} className="text-slate-300 mx-auto mb-2" />
                  <p className="font-body text-slate-400 text-sm">Neelam Nagar, Mulund (E)</p>
                  <a
                    href="https://maps.google.com/?q=Wamanrao+Muranjan+Junior+College+Mulund+Mumbai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-[#7F1D1D] text-xs hover:underline mt-1 block"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection variant="slideInRight" className="lg:col-span-2">
              <div className="bg-slate-50 rounded-3xl p-8 lg:p-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-[#7F1D1D] flex items-center justify-center">
                    <MessageSquare size={18} className="text-white" />
                  </div>
                  <h2 className="font-heading font-bold text-[#0F172A] text-2xl">Send us a Message</h2>
                </div>

                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-800 rounded-xl p-4 mb-6 font-body text-sm"
                  >
                    ✓ Thank you! Your message has been sent. We'll get back to you shortly.
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-body font-semibold text-slate-700 text-sm mb-2">Full Name *</label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 focus:border-[#D4AF37]/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block font-body font-semibold text-slate-700 text-sm mb-2">Email Address *</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="your@email.com"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 focus:border-[#D4AF37]/50 transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-body font-semibold text-slate-700 text-sm mb-2">Phone Number</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 00000 00000"
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 focus:border-[#D4AF37]/50 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block font-body font-semibold text-slate-700 text-sm mb-2">Subject *</label>
                      <select
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 focus:border-[#D4AF37]/50 transition-all"
                      >
                        <option value="">Select a topic</option>
                        <option>Admissions Enquiry</option>
                        <option>Academic Information</option>
                        <option>Facilities</option>
                        <option>Results</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block font-body font-semibold text-slate-700 text-sm mb-2">Message *</label>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we help you?"
                      className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-body text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/30 focus:border-[#D4AF37]/50 transition-all resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="inline-flex items-center justify-center gap-2 bg-[#7F1D1D] hover:bg-[#991B1B] text-white font-body font-semibold text-base px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-red-900/30"
                  >
                    <Send size={18} />
                    Send Message
                  </motion.button>
                </form>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </Section>
    </main>
  );
}
