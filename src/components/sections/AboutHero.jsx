import { motion } from 'framer-motion';

import Container from '../ui/Container.jsx';
import { fadeUp, imageReveal } from '../../animations/variants.js';

function AboutHero() {
  return (
    <section className="bg-cream pb-24 pt-40 md:pb-32 md:pt-48">
      <Container className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16">
        <motion.div
          className="flex flex-col gap-6"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <span className="text-xs uppercase tracking-ultra text-bronze">
            About Us
          </span>
          <h1 className="text-4xl leading-tight text-espresso md:text-6xl">
            Quiet, by design.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-stone md:text-lg">
            SelfBrew Reserve began as a question: what happens to coffee when
            nothing is rushed. Every choice since, the beans, the rooms, the
            pace, has been an answer.
          </p>
        </motion.div>

        <motion.div
          className="aspect-[4/5] overflow-hidden bg-beige md:aspect-[3/4]"
          initial="hidden"
          animate="visible"
          variants={imageReveal}
        >
          <img
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1000&q=80"
            alt="Founder studying a coffee sample in a minimal, warmly lit room"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </Container>
    </section>
  );
}

export default AboutHero;