import { motion } from 'framer-motion';

import Container from '../ui/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

const COLLECTION_ITEMS = [
  {
    id: 'single-origin',
    eyebrow: '01',
    title: 'Single Origin',
    description:
      'Each harvest arrives on its own terms. We roast just enough to reveal what was already there.',
    image:
      'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=900&q=80',
    alt: 'Close-up of roasted single origin coffee beans',
    offset: false,
  },
  {
    id: 'slow-extraction',
    eyebrow: '02',
    title: 'Slow Extraction',
    description:
      'Time is treated as an ingredient. Every cup is drawn out, never rushed toward the pour.',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&q=80',
    alt: 'Barista pouring water over coffee in a slow, deliberate stream',
    offset: true,
  },
  {
    id: 'the-ritual',
    eyebrow: '03',
    title: 'The Ritual',
    description:
      'A counter built for stillness, where the pour is the only thing in the room that moves.',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80',
    alt: 'Warm, minimal café interior counter',
    offset: false,
  },
];

function FeaturedCollection() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <Container className="flex flex-col gap-16">
        <SectionTitle
          eyebrow="The Collection"
          title="Three ways to begin"
          description="Before the menu, three ideas that shape everything we pour."
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {COLLECTION_ITEMS.map((item) => (
            <motion.article
              key={item.id}
              className={item.offset ? 'md:-translate-y-8' : ''}
              initial="hidden"
              whileInView="visible"
              viewport={scrollRevealViewport}
              variants={fadeUp}
            >
              <div className="group aspect-[3/4] overflow-hidden bg-beige">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="mt-6 flex flex-col gap-2">
                <span className="text-xs uppercase tracking-widest text-bronze">
                  {item.eyebrow}
                </span>
                <h3 className="text-2xl text-espresso">{item.title}</h3>
                <p className="text-sm leading-relaxed text-stone">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedCollection;