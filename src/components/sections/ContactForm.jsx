import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Clock, MapPin, Send } from 'lucide-react';

import Container from '../ui/Container.jsx';
import Button from '../ui/Button.jsx'; // ← PAKAI BUTTON COMPONENT YANG SUDAH DIREVISI
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 3000);
  };

  const isSubmitDisabled = !formData.name || !formData.email || !formData.message;

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@selfbrewreserve.com', href: 'mailto:hello@selfbrewreserve.com' },
    { icon: Phone, label: 'Phone', value: '+81 3-0000-1111', href: 'tel:+81300001111' },
    { icon: Clock, label: 'Hours', value: 'Daily, 8:00 — 19:00' },
    { icon: MapPin, label: 'Headquarters', value: '4-Chome, Ginza, Chuo City, Tokyo' },
  ];

  return (
    <section className="bg-ivory py-24 md:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
          {/* Form */}
          <motion.div
            className="flex flex-col gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={scrollRevealViewport}
            variants={fadeUp}
          >
            <h2 className="text-2xl text-espresso md:text-3xl">
              Send a message
            </h2>

            {submitted ? (
              /* ========== REVISI: screen reader announce ========== */
              <div
                className="flex flex-col gap-4 rounded-lg bg-cream p-8 text-center"
                role="status"
                aria-live="polite"
              >
                <span className="text-lg font-medium text-espresso">Message sent.</span>
                <p className="text-sm text-stone">
                  We&apos;ll be in touch shortly.
                </p>
              </div>
              /* ========== END REVISI ========== */
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-stone">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    /* ========== REVISI: focus ring ========== */
                    className="border-b border-stone/30 bg-transparent py-3 text-espresso outline-none transition-all focus:border-bronze focus:ring-1 focus:ring-bronze"
                    /* ========== END REVISI ========== */
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-stone">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="border-b border-stone/30 bg-transparent py-3 text-espresso outline-none transition-all focus:border-bronze focus:ring-1 focus:ring-bronze"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs uppercase tracking-widest text-stone">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="border-b border-stone/30 bg-transparent py-3 text-espresso outline-none transition-all focus:border-bronze focus:ring-1 focus:ring-bronze"
                  >
                    <option>General Inquiry</option>
                    <option>Reservation</option>
                    <option>Wholesale</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-stone">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    autoComplete="off"
                    value={formData.message}
                    onChange={handleChange}
                    className="resize-none border-b border-stone/30 bg-transparent py-3 text-espresso outline-none transition-all focus:border-bronze focus:ring-1 focus:ring-bronze"
                  />
                </div>

                {/* ========== REVISI: pakai Button component + disabled ========== */}
                <Button
                  type="submit"
                  variant="secondary"
                  size="md"
                  disabled={isSubmitDisabled}
                  icon={Send}
                  iconPosition="left"
                  className="mt-4 self-start"
                >
                  Send Message
                </Button>
                {/* ========== END REVISI ========== */}
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            className="flex flex-col gap-10"
            initial="hidden"
            whileInView="visible"
            viewport={scrollRevealViewport}
            variants={fadeUp}
          >
            <h2 className="text-2xl text-espresso md:text-3xl">
              Contact details
            </h2>
            {/* ========== REVISI: semantic <address> ========== */}
            <address className="not-italic">
              <div className="flex flex-col gap-8">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <item.icon
                      size={20}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-bronze"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-1">
                      <span className="text-xs uppercase tracking-widest text-stone">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm text-espresso transition-colors hover:text-bronze"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm text-espresso">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </address>
            {/* ========== END REVISI ========== */}

            <div className="mt-4 border-t border-stone/20 pt-8">
              <p className="text-sm leading-relaxed text-stone">
                For same-day reservations, we recommend calling directly. For
                wholesale and press inquiries, please allow up to two business
                days for a response.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default ContactForm;