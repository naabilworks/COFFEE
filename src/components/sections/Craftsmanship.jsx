import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

import Container from '../ui/Container.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import { fadeUp, scrollRevealViewport } from '../../animations/variants.js';

const CRAFT_STEPS = [
  {
    id: 'roasting',
    eyebrow: 'Step One',
    title: 'Roasting by feel',
    description:
      'Our roaster reads each batch by sound and smell before the profile confirms it. Small drums, short runs, no two batches pushed the same way twice.',
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1000&q=80',
    alt: 'Coffee beans being roasted in a small batch drum roaster',
    reverse: false,
  },
  {
    id: 'brewing',
    eyebrow: 'Step Two',
    title: 'Brewing without hurry',
    description:
      'Every method on our counter, pour-over, cold drip, siphon, is chosen to slow the drinker down as much as the coffee. Nothing here is built for speed.',
    image:
      'https://images.unsplash.com/photo-1524350876685-274059332603?w=1000&q=80',
    alt: 'Barista performing a slow pour-over brewing method',
    reverse: true,
  },
];

function ParallaxImage({ image, alt }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <div ref={ref} className="aspect-[4/5] overflow-hidden bg-beige">
      <motion.img
        src={image}
        alt={alt}
        loading="lazy"
        style={{ y }}
        className="h-[112%] w-full object-cover"
      />
    </div>
  );
}

function Craftsmanship() {
  return (
    <section className="bg-ivory py-24 md:py-32">
      <Container className="flex flex-col gap-20">
        <SectionTitle
          eyebrow="Craftsmanship"
          title="Process, not procedure"
          description="Two stages, held to the same quiet standard from bean to cup."
        />

        <div className="flex flex-col gap-24">
          {CRAFT_STEPS.map((step) => (
            <div
              key={step.id}
              className={`grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16 ${
                step.reverse ? 'md:[&>*:first-child]:order-2' : ''
              }`}
            >
              <ParallaxImage image={step.image} alt={step.alt} />

              <motion.div
                className="flex flex-col gap-4"
                initial="hidden"
                whileInView="visible"
                viewport={scrollRevealViewport}
                variants={fadeUp}
              >
                <span className="text-xs uppercase tracking-widest text-bronze">
                  {step.eyebrow}
                </span>
                <h3 className="text-3xl leading-tight text-espresso md:text-4xl">
                  {step.title}
                </h3>
                <p className="max-w-md text-base leading-relaxed text-stone">
                  {step.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Craftsmanship;