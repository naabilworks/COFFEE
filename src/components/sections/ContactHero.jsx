import { motion } from 'framer-motion';

import Container from '../ui/Container.jsx';
import { fadeUp } from '../../animations/variants.js';

function ContactHero() {
  return (
    <section className="bg-cream pb-16 pt-40 md:pb-20 md:pt-48">
      <Container>
        <motion.div
          className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center"
          initial="hidden"
          animate="visible"
          variants={fadeUp}
        >
          <span className="text-xs uppercase tracking-ultra text-bronze">
            Contact
          </span>
          <h1 className="text-4xl leading-tight text-espresso md:text-6xl">
            We&apos;d like to hear from you.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-stone md:text-lg">
            Questions about a pour, a reservation, or a wholesale inquiry?
            We&apos;ll respond as soon as we can.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

export default ContactHero;