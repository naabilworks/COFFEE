import { motion } from 'framer-motion';

import Container from '../ui/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import { GALLERY_ITEMS } from '../../data/gallery.js';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

const GRID_SPAN = {
  roasting: 'md:col-span-2 md:row-span-2',
  'pour-over': 'md:col-span-1 md:row-span-1',
  'slow-drip': 'md:col-span-1 md:row-span-2',
  cupping: 'md:col-span-1 md:row-span-1',
  'quiet-hours': 'md:col-span-2 md:row-span-1',
};

function Gallery() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <SectionTitle
          eyebrow="Inside the House"
          title="Moments from the counter"
          description="A quiet record of the work behind every cup."
        />

        <div className="grid grid-cols-1 gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {GALLERY_ITEMS.map((item) => (
            <motion.figure
              key={item.id}
              className={`group relative overflow-hidden bg-beige ${
                GRID_SPAN[item.id] ?? ''
              }`}
              initial="hidden"
              whileInView="visible"
              viewport={scrollRevealViewport}
              variants={fadeUp}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso/70 to-transparent px-5 py-4">
                <span className="text-xs uppercase tracking-widest text-ivory">
                  {item.title}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Gallery;