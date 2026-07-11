import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, ArrowUpRight } from 'lucide-react';

import Container from '../ui/Container.jsx';
import Divider from '../ui/Divider.jsx';
import { LOCATIONS } from '../../data/locations.js';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

function LocationsList() {
  return (
    <section className="bg-cream pb-24 md:pb-32">
      <Container className="flex flex-col gap-24">
        {LOCATIONS.map((location, index) => (
          <div key={location.id} className="flex flex-col gap-24">
            <div
              /* ========== REVISI: hapus items-start, biar default stretch ========== */
              className={`grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-16 ${
                index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              {/* ========== REVISI: h-full min-h-[400px], tanpa aspect ratio ========== */}
              <motion.div
                className="relative h-full min-h-[400px] overflow-hidden bg-beige"
                initial="hidden"
                whileInView="visible"
                viewport={scrollRevealViewport}
                variants={{
                  hidden: { opacity: 0, scale: 1.04 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
              >
                <img
                  src={location.image}
                  alt={`Interior of the ${location.name} location`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </motion.div>
              {/* ========== END REVISI ========== */}

              <motion.div
                className="flex flex-col gap-6"
                initial="hidden"
                whileInView="visible"
                viewport={scrollRevealViewport}
                variants={fadeUp}
              >
                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase tracking-widest text-bronze">
                    {location.area}
                  </span>
                  <h2 className="text-3xl text-espresso md:text-4xl">
                    {location.name}
                  </h2>
                </div>

                <div className="flex flex-col gap-3 text-sm text-espresso">
                  <span className="flex items-center gap-2">
                    <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                    {location.address}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
                    {location.hours}
                  </span>
                  <a
                    href={`tel:${location.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 transition-colors hover:text-bronze"
                  >
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                    {location.phone}
                  </a>
                </div>

                <p className="max-w-md text-sm leading-relaxed text-stone">
                  {location.description}
                </p>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(location.address + ' ' + location.area)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2 self-start text-xs uppercase tracking-widest text-bronze transition-opacity hover:opacity-70"
                >
                  Get directions
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </motion.div>
            </div>

            {index < LOCATIONS.length - 1 && (
              <Divider className="border-stone/20" />
            )}
          </div>
        ))}
      </Container>
    </section>
  );
}

export default LocationsList;