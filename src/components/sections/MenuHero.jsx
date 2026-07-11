import { motion } from 'framer-motion';

import Container from '../ui/Container.jsx';
import { fadeUp } from '../../animations/variants.js';

function MenuHero() {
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
            The Menu
          </span>
          <h1 className="text-4xl leading-tight text-espresso md:text-6xl">
            Eight pours, one standard.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-stone md:text-lg">
            Sourced in small lots, roasted in small batches, and served the
            way each one deserves.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

export default MenuHero;